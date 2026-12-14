import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import './hotel.css';
import { Link } from 'react-router-dom';
import { apiUrl } from '../api';
import ImagenNegocio from './ImagenNegocio';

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

    if (cargando) return <h2 style={{ textAlign: 'center', padding: '50px' }}>Cargando hoteles de Xicotepec... ☕</h2>;

    return (
        <section className="branches-section">
            <h2 className="section-title">Hoteles</h2>
            
            <div className="branches-grid">
                {hoteles.map((hotel) => (
                        <article key={hotel.id} className="branch-card">
                                <div className="branch-imagen">
                                    <ImagenNegocio src={hotel.imagen} alt={hotel.nombre} nombre={hotel.nombre} />
                                    <span className="branch-category-badge">Hotel</span>
                                    
                                    <button 
                                        className="btn-favorito"
                                        onClick={() => toggleFavorito(hotel.id)}
                                    >
                                        {misFavoritos.includes(hotel.id) ? '❤️' : '🤍'}
                                    </button>
                                </div>
                                
                                <div className="branch-info">
                                    <h3 className="branch-nombre">{hotel.nombre}</h3>
                                    
                                    <Link to={`/hotel/${hotel.id}`} className="map-btn">
                                        Más
                                    </Link>
                                </div>
                            </article>
                        ))}
            </div>
        </section>
    );
}

export default Hotel;