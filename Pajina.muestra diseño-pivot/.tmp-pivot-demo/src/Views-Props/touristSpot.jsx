import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import './hotel.css';
import { apiUrl } from '../api';
import ImagenNegocio from './ImagenNegocio';
import { TbHeart, TbLoader2 } from 'react-icons/tb';

function TouristSpot() {
    const [sitios, setSitios] = useState([]);
    const [cargando, setCargando] = useState(true);
    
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

        fetch(apiUrl('businesses/tourist-spots'))
            .then((respuesta) => respuesta.json())
            .then((datos) => {
                setSitios(datos);
                setCargando(false);
            })
            .catch((error) => {
                console.error("Error al traer sitios:", error);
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

    if (cargando) return <h2 style={{ textAlign: 'center', padding: '50px' }}><TbLoader2 aria-hidden="true" /> Cargando maravillas...</h2>;

    return (
        <section className="branches-section">
            <h2 className="section-title">Puntos Turísticos</h2>
            <div className="branches-grid">
                {sitios.map((sitio) => (
                        <article key={sitio.id} className="branch-card">
                                <div className="branch-imagen">
                                    <ImagenNegocio src={sitio.imagen} alt={sitio.nombre} nombre={sitio.nombre} />
                                    <span className="branch-category-badge">
                                        Turismo
                                    </span>

                                    <button 
                                        className="btn-favorito"
                                        onClick={() => toggleFavorito(sitio.id)}
                                        aria-label={misFavoritos.includes(sitio.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                                        aria-pressed={misFavoritos.includes(sitio.id)}
                                    >
                                        <TbHeart size={19} aria-hidden="true" fill={misFavoritos.includes(sitio.id) ? 'currentColor' : 'none'} />
                                    </button>
                                </div>
                                <div className="branch-info">
                                    <h3 className="branch-nombre">{sitio.nombre}</h3>
                                    <Link to={`/sitio/${sitio.id}`} className="map-btn">
                                        Más
                                    </Link>
                                </div>
                            </article>
                        ))}
            </div>
        </section>
    );
}

export default TouristSpot;