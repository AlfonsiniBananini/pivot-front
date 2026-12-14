import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { apiUrl } from '../api';

const MAX_COMMENT_LENGTH = 400;
const DEFAULT_PROFILE_IMAGE = 'https://cdn-icons-png.flaticon.com/512/149/149071.png';

function readCurrentUser() {
    try {
        const raw = localStorage.getItem('usuarioPivot');
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function formatReviewDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';

    return date.toLocaleDateString('es-MX', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

function getProfileImage(photo) {
    return photo && photo !== 'default.jpg' ? photo : DEFAULT_PROFILE_IMAGE;
}

function handleProfileImageError(event) {
    if (event.currentTarget.src !== DEFAULT_PROFILE_IMAGE) {
        event.currentTarget.src = DEFAULT_PROFILE_IMAGE;
    }
}

// eslint-disable-next-line react/prop-types
function StarIcon({ filled }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill={filled ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    );
}

// eslint-disable-next-line react/prop-types
function BusinessReviews({ businessId, onReviewsChange }) {
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [myReview, setMyReview] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [user] = useState(readCurrentUser);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setLoadError('');
        setReviews([]);
        setMyReview(null);
        setIsEditing(false);
        setRating(0);
        setComment('');
        const userQuery = user?.id_usuario
            ? `?userId=${encodeURIComponent(user.id_usuario)}`
            : '';

        fetch(apiUrl(`businesses/${encodeURIComponent(businessId)}/reviews${userQuery}`), {
            signal: controller.signal,
        })
            .then(async (response) => {
                const result = await response.json();
                if (!response.ok || !result.success) {
                    throw new Error(result.error || 'No se pudieron cargar las reseñas.');
                }
                setReviews(Array.isArray(result.data) ? result.data : []);
                const ownReview = result.myReview || null;
                setMyReview(ownReview);
                if (ownReview) {
                    setRating(Number(ownReview.rating) || 0);
                    setComment(ownReview.comment || '');
                }
            })
            .catch((error) => {
                if (error.name !== 'AbortError') {
                    console.error('Error al cargar reseñas:', error);
                    setLoadError(error.message || 'No se pudieron cargar las reseñas.');
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, [businessId, user?.id_usuario]);

    useEffect(() => {
        onReviewsChange?.(reviews);
    }, [reviews, onReviewsChange]);

    const activeRating = hoverRating || rating;

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!user?.id_usuario) {
            toast.error('Inicia sesión para publicar una reseña.');
            return;
        }

        if (rating === 0) {
            toast.error('Selecciona una calificación de 1 a 5 estrellas.');
            return;
        }

        const cleanComment = comment.trim();
        if (!cleanComment) {
            toast.error('Escribe un comentario sobre tu experiencia.');
            return;
        }

        setSubmitting(true);
        try {
            const reviewPath = `businesses/${encodeURIComponent(businessId)}/reviews`;
            const response = await fetch(
                apiUrl(isEditing ? `${reviewPath}/${encodeURIComponent(myReview.id)}` : reviewPath),
                {
                    method: isEditing ? 'PUT' : 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        id_usuario: user.id_usuario,
                        calificacion: rating,
                        comentario: cleanComment,
                    }),
                }
            );
            const result = await response.json();
            if (!response.ok || !result.success || !result.data) {
                throw new Error(result.error || 'No se pudo publicar la reseña.');
            }

            setReviews((previous) => isEditing
                ? previous.map((review) => (
                    String(review.id) === String(result.data.id) ? result.data : review
                ))
                : [result.data, ...previous]);
            setMyReview(result.data);
            setIsEditing(false);
            setHoverRating(0);
            toast.success(isEditing
                ? 'Tu reseña se actualizó correctamente.'
                : '¡Gracias! Tu reseña ha sido publicada.');
        } catch (error) {
            console.error('Error al publicar reseña:', error);
            toast.error(error.message || (isEditing
                ? 'No se pudo actualizar la reseña.'
                : 'No se pudo publicar la reseña.'));
        } finally {
            setSubmitting(false);
        }
    };

    const handleCancelEdit = () => {
        setRating(Number(myReview?.rating) || 0);
        setComment(myReview?.comment || '');
        setHoverRating(0);
        setIsEditing(false);
    };

    return (
        <section className="detail-card detail-reviews-card" aria-label="Reseñas">
            <h2 className="detail-card-title">Comparte tu experiencia</h2>

            {user?.id_usuario ? (
                myReview && !isEditing ? (
                    <div className="detail-review-notice detail-review-own-notice">
                        <span>Ya publicaste una reseña para este lugar.</span>
                        <button
                            type="button"
                            className="detail-review-edit-btn"
                            onClick={() => setIsEditing(true)}
                        >
                            Editar reseña
                        </button>
                    </div>
                ) : (
                    <form className="detail-review-form" onSubmit={handleSubmit}>
                        <div className="detail-rating-field">
                            <span className="detail-rating-label">Tu calificación</span>
                            <div
                                className="detail-rating-stars"
                                role="group"
                                aria-label="Seleccionar calificación"
                                onMouseLeave={() => setHoverRating(0)}
                            >
                                {[1, 2, 3, 4, 5].map((value) => {
                                    const isActive = value <= activeRating;
                                    return (
                                        <button
                                            key={value}
                                            type="button"
                                            className={`detail-star-btn${isActive ? ' is-active' : ''}`}
                                            aria-label={`Calificar con ${value} ${value === 1 ? 'estrella' : 'estrellas'}`}
                                            aria-pressed={rating === value}
                                            disabled={submitting}
                                            onMouseEnter={() => setHoverRating(value)}
                                            onClick={() => setRating(value)}
                                        >
                                            <StarIcon filled={isActive} />
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <textarea
                            className="detail-review-input"
                            rows={2}
                            maxLength={MAX_COMMENT_LENGTH}
                            value={comment}
                            onChange={(event) => setComment(event.target.value)}
                            placeholder="Escribe un comentario..."
                            aria-label="Escribe un comentario"
                            required
                            disabled={submitting}
                        />

                        <div className="detail-review-actions">
                            <button type="submit" className="detail-primary-btn" disabled={submitting}>
                                {submitting
                                    ? (isEditing ? 'Guardando...' : 'Publicando...')
                                    : (isEditing ? 'Guardar cambios' : 'Publicar reseña')}
                            </button>
                            {isEditing && (
                                <button
                                    type="button"
                                    className="detail-review-cancel-btn"
                                    onClick={handleCancelEdit}
                                    disabled={submitting}
                                >
                                    Cancelar
                                </button>
                            )}
                        </div>
                    </form>
                )
            ) : (
                <p className="detail-review-notice">
                    <Link to="/login" className="detail-review-login-link">Inicia sesión</Link>
                    {' '}para compartir tu experiencia.
                </p>
            )}

            {loading ? (
                <p className="detail-review-notice" role="status">Cargando reseñas...</p>
            ) : loadError ? (
                <p className="detail-review-notice" role="alert">{loadError}</p>
            ) : reviews.length > 0 ? (
                <div className="detail-reviews-list">
                    {reviews.map((review) => (
                        <article className="detail-review-item" key={review.id}>
                            <div className="detail-review-item-header">
                                <div className="detail-review-user">
                                    <img
                                        className="detail-review-avatar"
                                        src={getProfileImage(review.authorPhoto)}
                                        alt=""
                                        aria-hidden="true"
                                        onError={handleProfileImageError}
                                    />
                                    <span className="detail-review-author">{review.author}</span>
                                </div>
                                <span className="detail-review-meta">
                                    <span className="detail-review-item-stars" aria-label={`${review.rating} de 5 estrellas`}>
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <StarIcon key={star} filled={star <= review.rating} />
                                        ))}
                                    </span>
                                    {review.createdAt && (
                                        <time dateTime={review.createdAt}>{formatReviewDate(review.createdAt)}</time>
                                    )}
                                </span>
                            </div>
                            <p className="detail-review-comment">{review.comment}</p>
                        </article>
                    ))}
                </div>
            ) : (
                <p className="detail-review-notice">Todavía no hay reseñas para este lugar.</p>
            )}
        </section>
    );
}

export default BusinessReviews;
