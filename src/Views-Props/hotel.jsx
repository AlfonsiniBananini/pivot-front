import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import './hotel.css';
import { Link } from 'react-router-dom';
import { apiUrl } from '../api';
import ImagenNegocio from './ImagenNegocio';
import { TbHeart, TbLoader2, TbStar } from 'react-icons/tb';

function Hotel() {
    const [hoteles, setHoteles] = useState([]);
    const [cargando, setCargando] = useState(true);
    
    // Estados nuevos para los favoritos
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

        fetch(apiUrl('businesses/hotels'))
            .then((respuesta) => respuesta.json())
            .then((datos) => {
                setHoteles(datos);
                setCargando(false);
            })
            .catch((error) => console.error("Error al traer los hoteles:", error));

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

    if (cargando) return <h2 style={{ textAlign: 'center', padding: '50px' }}><TbLoader2 aria-hidden="true" /> Cargando hoteles de Xicotepec...</h2>;

    return (
        <section className="branches-section">
            <h2 className="section-title">Hoteles</h2>
            
            <div className="branches-grid">
                {hoteles.map((hotel) => {
                    const reviewCount = Number(hotel.numero_resenas) || 0;
                    const average = Number(hotel.calificacion_promedio) || 0;
                    const roundedStars = reviewCount > 0 ? Math.round(average) : 0;
                    const ratingLabel = reviewCount > 0
                        ? `${average.toFixed(1)} estrellas · ${reviewCount} ${reviewCount === 1 ? 'reseña' : 'reseñas'}`
                        : '0 estrellas · Sin reseñas';

                    return (
                        <article key={hotel.id} className="branch-card">
                                <div className="branch-imagen">
                                    <ImagenNegocio src={hotel.imagen} alt={hotel.nombre} nombre={hotel.nombre} />
                                    <span className="branch-category-badge">Hotel</span>
                                    
                                    <button 
                                        className="btn-favorito"
                                        onClick={() => toggleFavorito(hotel.id)}
                                        aria-label={misFavoritos.includes(hotel.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                                        aria-pressed={misFavoritos.includes(hotel.id)}
                                    >
                                        <TbHeart size={19} aria-hidden="true" fill={misFavoritos.includes(hotel.id) ? 'currentColor' : 'none'} />
                                    </button>
                                </div>
                                
                                <div className="branch-info">
                                    <h3 className="branch-nombre">{hotel.nombre}</h3>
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
                                    
                                    <Link to={`/hotel/${hotel.id}`} className="map-btn">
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

export default Hotel;