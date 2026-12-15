import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import './hotel.css';
import { apiUrl } from '../api';
import ImagenNegocio from './ImagenNegocio';
import { TbHeart, TbLoader2, TbStar } from 'react-icons/tb';

function Restaurantes() {
    const [restaurantes, setRestaurantes] = useState([]);
    const [cargando, setCargando] = useState(true);
    
    // Estados para Favoritos
    const [usuario, setUsuario] = useState(null);
    const [misFavoritos, setMisFavoritos] = useState([]);

    useEffect(() => {
        const usuarioGuardado = localStorage.getItem('usuarioPivot');
        let userLocal = null;
        if (usuarioGuardado) {
            try {
                userLocal = JSON.parse(usuarioGuardado);
                setUsuario(userLocal);
            } catch {
                localStorage.removeItem('usuarioPivot');
            }
        }

        fetch(apiUrl('businesses/restaurants'))
            .then((respuesta) => respuesta.json())
            .then((datos) => {
                setRestaurantes(datos);
                setCargando(false);
            })
            .catch((error) => {
                console.error("Error al traer restaurantes:", error);
                setCargando(false);
            });

        if (userLocal) {
            fetch(apiUrl(`users/${encodeURIComponent(userLocal.id_usuario)}/favorites/ids`))
                .then((respuesta) => respuesta.json())
                .then((datos) => {
                    setMisFavoritos(datos);
                })
                .catch((error) => console.error("Error al traer favoritos:", error));
        }
    }, []);

    const toggleFavorito = (id_negocio) => {
        if (!usuario) {
            toast.error('Inicia sesión para guardar lugares en favoritos.');
            return;
        }

        const eraFavorito = misFavoritos.includes(id_negocio);
        if (eraFavorito) {
            setMisFavoritos(misFavoritos.filter(id => id !== id_negocio));
        } else {
            setMisFavoritos([...misFavoritos, id_negocio]);
        }

        fetch(apiUrl(`users/${encodeURIComponent(usuario.id_usuario)}/favorites/${encodeURIComponent(id_negocio)}`), {
            method: misFavoritos.includes(id_negocio) ? 'DELETE' : 'PUT'
        })
        .then(res => res.json())
        .then(data => {
            if (!data.success) {
                throw new Error(data.error || 'No se pudo actualizar el favorito.');
            }
        })
        .catch(err => {
            console.error("Error al guardar favorito:", err);
            toast.error('No se pudo actualizar tu lista de favoritos.');
            setMisFavoritos(favoritos => eraFavorito
                ? [...new Set([...favoritos, id_negocio])]
                : favoritos.filter(id => id !== id_negocio));
        });
    };

    if (cargando) return <h2 style={{ textAlign: 'center', padding: '50px' }}><TbLoader2 aria-hidden="true" /> Cargando restaurantes...</h2>;

    return (
        <section className="branches-section">
            <h2 className="section-title">Restaurantes</h2>
            <div className="branches-grid">
                {restaurantes.map((restaurante) => {
                    const reviewCount = Number(restaurante.numero_resenas) || 0;
                    const average = Number(restaurante.calificacion_promedio) || 0;
                    const roundedStars = reviewCount > 0 ? Math.round(average) : 0;
                    const ratingLabel = reviewCount > 0
                        ? `${average.toFixed(1)} estrellas · ${reviewCount} ${reviewCount === 1 ? 'reseña' : 'reseñas'}`
                        : '0 estrellas · Sin reseñas';

                    return (
                        <article key={restaurante.id} className="branch-card">
                                <div className="branch-imagen">
                                    <ImagenNegocio src={restaurante.imagen} alt={restaurante.nombre} nombre={restaurante.nombre} />
                                    <span className="branch-category-badge">
                                        Restaurante
                                    </span>

                                    <button 
                                        className="btn-favorito"
                                        onClick={() => toggleFavorito(restaurante.id)}
                                        aria-label={misFavoritos.includes(restaurante.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                                        aria-pressed={misFavoritos.includes(restaurante.id)}
                                    >
                                        <TbHeart size={19} aria-hidden="true" fill={misFavoritos.includes(restaurante.id) ? 'currentColor' : 'none'} />
                                    </button>
                                </div>
                                <div className="branch-info">
                                    <h3 className="branch-nombre">{restaurante.nombre}</h3>
                                    <div className="branch-rating" aria-label={ratingLabel}>
                                        <span className="branch-rating-stars" aria-hidden="true">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <TbStar
                                                    key={star}
                                                    size={16}
                                                    fill={star <= roundedStars ? 'currentColor' : 'none'}
                                                />
                                            ))}
                                        </span>
                                        <span className="branch-rating-label">{ratingLabel}</span>
                                    </div>
                                    <Link to={`/restaurante/${restaurante.id}`} className="map-btn">
                                        Más
                                    </Link>
                                </div>
                            </article>
                    );
                })}
            </div>
        </section>
    );
}

export default Restaurantes;