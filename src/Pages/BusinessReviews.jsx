import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const MAX_COMMENT_LENGTH = 400;

function readStoredReviews(storageKey) {
    try {
        const raw = localStorage.getItem(storageKey);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function readCurrentUser() {
    try {
        const raw = localStorage.getItem('usuarioPivot');
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function formatReviewDate(isoString) {
    try {
        return new Date(isoString).toLocaleDateString('es-MX', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    } catch {
        return '';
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
    const storageKey = `pivot_reviews_${businessId}`;
    const [reviews, setReviews] = useState(() => readStoredReviews(storageKey));
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState('');

    useEffect(() => {
        const stored = readStoredReviews(storageKey);
        setReviews(stored);
        setRating(0);
        setHoverRating(0);
        setComment('');
    }, [storageKey]);

    useEffect(() => {
        onReviewsChange?.(reviews);
    }, [reviews, onReviewsChange]);

    const activeRating = hoverRating || rating;

    const handleSubmit = (event) => {
        event.preventDefault();

        if (rating === 0) {
            toast.error('Selecciona una calificación de 1 a 5 estrellas.');
            return;
        }

        const cleanComment = comment.trim();
        if (!cleanComment) {
            toast.error('Escribe un comentario sobre tu experiencia.');
            return;
        }

        const user = readCurrentUser();
        const authorName = user?.nombre_completo?.trim() || 'Turista PIVOT';

        const newReview = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            author: authorName,
            rating,
            comment: cleanComment,
            createdAt: new Date().toISOString(),
        };

        const updated = [newReview, ...reviews];
        setReviews(updated);

        try {
            localStorage.setItem(storageKey, JSON.stringify(updated));
        } catch {
            // Si el almacenamiento local falla, mantenemos el estado en memoria.
        }

        setRating(0);
        setHoverRating(0);
        setComment('');
        toast.success('¡Gracias! Tu reseña ha sido publicada.');
    };

    return (
        <section className="detail-card detail-reviews-card" aria-label="Comparte tu experiencia">
            <h2 className="detail-card-title">Comparte tu experiencia</h2>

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
                />

                <div className="detail-review-actions">
                    <button type="submit" className="detail-primary-btn">
                        Publicar reseña
                    </button>
                </div>
            </form>

            {reviews.length > 0 && (
                <div className="detail-reviews-list">
                    {reviews.map((review) => (
                        <article className="detail-review-item" key={review.id}>
                            <div className="detail-review-item-header">
                                <span className="detail-review-author">{review.author}</span>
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
            )}
        </section>
    );
}

export default BusinessReviews;
