import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import './addBusiness.css';
import { apiUrl } from '../api';
import LocationPicker from './LocationPicker';
import { TbArrowLeft, TbPhoto, TbRocket } from 'react-icons/tb';

function AddBusiness() {
    const navigate = useNavigate();
    const [usuario, setUsuario] = useState(null);
    
    // Estados Coordenadas
    const [latitud, setLatitud] = useState('');
    const [longitud, setLongitud] = useState('');

    // Estados Generales 
    const [nombre, setNombre] = useState('');
    const [categoria, setCategoria] = useState('1'); // 1: Hotel, 2: Restaurante, 3: Sitio
    const [descripcion, setDescripcion] = useState('');
    const [imagen, setImagen] = useState('');

    // Estados Específicos para HOTELES 
    const [precioPorNoche, setPrecioPorNoche] = useState('');
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [hotel24Horas, setHotel24Horas] = useState(false);
    const [estrellas, setEstrellas] = useState('3');

    // Estados Específicos para RESTAURANTES
    const [tipoComida, setTipoComida] = useState('');
    const [horarioApertura, setHorarioApertura] = useState('');
    const [horarioCierre, setHorarioCierre] = useState('');
    const [abierto24Horas, setAbierto24Horas] = useState(false);
    const [servicioDomicilio, setServicioDomicilio] = useState('0'); // 0 = No, 1 = Sí

    // Estados Específicos para SITIOS TURÍSTICOS
    const [costoAcceso, setCostoAcceso] = useState('0');
    const [dificultad, setDificultad] = useState('Baja');
    const [recomendaciones, setRecomendaciones] = useState('');
    const [sitio24Horas, setSitio24Horas] = useState(false);

    const [amenidades, setAmenidades] = useState([]);
    const [amenidadesSeleccionadas, setAmenidadesSeleccionadas] = useState([]);
    const [otrasAmenidades, setOtrasAmenidades] = useState('');

    useEffect(() => {
        fetch(apiUrl('amenities'))
            .then(res => res.json())
            .then(data => {
                if (data.success) setAmenidades(data.data);
            })
            .catch(error => console.error('Error al cargar amenidades:', error));

        const usuarioGuardado = localStorage.getItem('usuarioPivot');
        if (usuarioGuardado) {
            const user = JSON.parse(usuarioGuardado);
            if (user.rol === 'turista') {
                toast.error('Solo los Proveedores pueden publicar negocios.');
                navigate('/');
            } else {
                setUsuario(user);
            }
        } else {
            navigate('/login');
        }
    }, [navigate]);

    const alternarAmenidad = (idAmenidad) => {
        const id = Number(idAmenidad);
        setAmenidadesSeleccionadas(actuales =>
            actuales.includes(id)
                ? actuales.filter(idActual => idActual !== id)
                : [...actuales, id]
        );
    };

    const manejarEnvio = (e) => {
        e.preventDefault();

        // Validacion
        if (categoria === '2' && !tipoComida) {
            toast.error('Indica el tipo de comida del restaurante.');
            return;
        }

        const datosNegocio = {
            id_usuario: usuario.id_usuario,
            nombre: nombre,
            id_categoria: categoria,
            descripcion: descripcion,
            imagen: imagen,
            latitud: latitud,
            longitud: longitud,

            precio_noche: precioPorNoche,
            check_in: checkIn,
            check_out: checkOut,
            hotel_24_horas: hotel24Horas,
            estrellas: estrellas,

            tipo_comida: tipoComida,
            apertura: horarioApertura,
            cierre: horarioCierre,
            abierto_24_horas: abierto24Horas,
            domicilio: servicioDomicilio,

            costo_acceso: costoAcceso,
            sitio_24_horas: sitio24Horas,
            dificultad: dificultad,
            recomendaciones: recomendaciones,
            amenidades: amenidadesSeleccionadas,
            otras_amenidades: otrasAmenidades
        };

        fetch(apiUrl('businesses'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datosNegocio)
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                toast.success(data.mensaje || 'Tu negocio se envió a revisión.');
                navigate('/misNegocios');
            } else {
                toast.error(data.error || 'No se pudo publicar el negocio.');
            }
        })
        .catch(err => {
            console.error(err);
            toast.error('No se pudo conectar con el servidor. Inténtalo de nuevo.');
        });
    };

    if (!usuario) return null;

    return (
        <div className="add-business-container">
            <div className="add-business-header">
                <Link to="/" className="btn-regresar-fav" style={{ textDecoration: 'none', color: '#555', fontWeight: 'bold' }}><TbArrowLeft aria-hidden="true" /> Regresar</Link>
                <h1 className="add-business-title">Publicar Nuevo Negocio</h1>
            </div>

            <form className="business-form-card" onSubmit={manejarEnvio}>
                
                {/*Textos y Categoría */}
                <div className="form-section">
                    <div className="form-group">
                        <label>Nombre del Lugar</label>
                        <input type="text" className="form-input" placeholder="Ej. Hotel Posada..." value={nombre} onChange={(e) => setNombre(e.target.value)} required />
                    </div>

                    <div className="form-group">
                        <label>Categoría</label>
                        <select className="form-select" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                            <option value="1">Hotel</option>
                            <option value="2">Restaurante</option>
                            <option value="3">Punto Turístico</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Descripción Corta</label>
                        <textarea className="form-textarea" placeholder="¿Por qué deberían visitarlo?" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} required></textarea>
                    </div>

                    <div className="location-fields">
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>Latitud (MapBox)</label>
                            <input 
                                type="number" 
                                step="any" 
                                className="form-input" 
                                placeholder="Ej. 20.2796" 
                                value={latitud} 
                                onChange={(e) => setLatitud(e.target.value)} 
                            />
                        </div>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>Longitud (MapBox)</label>
                            <input 
                                type="number" 
                                step="any" 
                                className="form-input" 
                                placeholder="Ej. -97.9548" 
                                value={longitud} 
                                onChange={(e) => setLongitud(e.target.value)} 
                            />
                        </div>
                    </div>
                    <LocationPicker
                        latitud={latitud}
                        longitud={longitud}
                        onChange={({ latitud: nuevaLatitud, longitud: nuevaLongitud }) => {
                            setLatitud(nuevaLatitud);
                            setLongitud(nuevaLongitud);
                        }}
                    />

                    <div className="amenities-section">
                        <h4>Amenidades</h4>
                        <p>Selecciona las que ofrece tu negocio. Puedes marcar varias.</p>
                        <div className="amenities-grid">
                            {amenidades.map(amenidad => (
                                <label
                                    key={amenidad.id_amenidad}
                                    className={`amenity-option ${amenidadesSeleccionadas.includes(Number(amenidad.id_amenidad)) ? 'selected' : ''}`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={amenidadesSeleccionadas.includes(Number(amenidad.id_amenidad))}
                                        onChange={() => alternarAmenidad(amenidad.id_amenidad)}
                                    />
                                    <span>{amenidad.nombre}</span>
                                </label>
                            ))}
                        </div>
                        <div className="form-group">
                            <label>Otra amenidad (opcional)</label>
                            <input
                                type="text"
                                className="form-input"
                                maxLength={500}
                                placeholder="Ej. Terraza, área para niños, carga eléctrica..."
                                value={otrasAmenidades}
                                onChange={(e) => setOtrasAmenidades(e.target.value)}
                            />
                            <small>Escribe separadas por comas. No crearán una opción permanente en el catálogo.</small>
                        </div>
                    </div>

                    {/*CAMPOS PARA HOTELES */}
                    {categoria === '1' && (
                        <div style={{ backgroundColor: '#f0fdf4', padding: '15px', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
                            <h4 style={{ margin: '0 0 10px 0', color: '#166534' }}>Datos del Hotel</h4>
                            
                            <div className="form-group">
                                <label>Precio por Noche (Promedio en MXN)</label>
                                <input type="number" className="form-input" value={precioPorNoche} onChange={(e) => setPrecioPorNoche(e.target.value)} required />
                            </div>
                            
                            <div className="time-grid">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Check-in</label>
                                    <input type="time" className="form-input time-input" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} disabled={hotel24Horas} />
                                    <div className="time-presets">
                                        {[['12:00 AM','00:00'], ['02:00 PM','14:00'], ['03:00 PM','15:00']].map(([label, hora]) => (
                                            <button type="button" key={hora} onClick={() => setCheckIn(hora)}>{label}</button>
                                        ))}
                                    </div>
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Check-out</label>
                                    <input type="time" className="form-input time-input" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} disabled={hotel24Horas} />
                                    <div className="time-presets">
                                        {[['11:00 AM','11:00'], ['12:00 PM','12:00'], ['01:00 PM','13:00']].map(([label, hora]) => (
                                            <button type="button" key={hora} onClick={() => setCheckOut(hora)}>{label}</button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <label className="open-24-option open-24-inline">
                                <input type="checkbox" checked={hotel24Horas} onChange={(e) => setHotel24Horas(e.target.checked)} />
                                <span><strong>Recepción abierta 24 horas</strong></span>
                            </label>

                            <div className="form-group">
                                <label>Estrellas</label>
                                <select className="form-select" value={estrellas} onChange={(e) => setEstrellas(e.target.value)}>
                                    <option value="1">1 Estrella</option>
                                    <option value="2">2 Estrellas</option>
                                    <option value="3">3 Estrellas</option>
                                    <option value="4">4 Estrellas</option>
                                    <option value="5">5 Estrellas</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* CAMPOS PARA RESTAURANTES */}
                    {categoria === '2' && (
                        <div style={{ backgroundColor: '#fff7ed', padding: '15px', borderRadius: '8px', border: '1px solid #fed7aa' }}>
                            <h4 style={{ margin: '0 0 10px 0', color: '#9a3412' }}>Datos del Restaurante</h4>
                            
                            <div className="form-group">
                                <label>Tipo de Comida</label>
                                <input type="text" className="form-input" placeholder="Ej. Tacos, Mariscos..." value={tipoComida} onChange={(e) => setTipoComida(e.target.value)} required />
                            </div>

                            <div className="time-grid">
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Apertura</label>
                                    <input type="time" className="form-input time-input" value={horarioApertura} onChange={(e) => setHorarioApertura(e.target.value)} disabled={abierto24Horas} />
                                    <div className="time-presets">
                                        {['07:00', '09:00', '12:00'].map(hora => (
                                            <button type="button" key={hora} onClick={() => setHorarioApertura(hora)}>{hora}</button>
                                        ))}
                                    </div>
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Cierre</label>
                                    <input type="time" className="form-input time-input" value={horarioCierre} onChange={(e) => setHorarioCierre(e.target.value)} disabled={abierto24Horas} />
                                    <div className="time-presets">
                                        {['18:00', '21:00', '23:00'].map(hora => (
                                            <button type="button" key={hora} onClick={() => setHorarioCierre(hora)}>{hora}</button>
                                        ))}
                                    </div>
                                </div>

                                <label className="open-24-option open-24-inline">
                                    <input
                                        type="checkbox"
                                        checked={abierto24Horas}
                                        onChange={(e) => setAbierto24Horas(e.target.checked)}
                                    />
                                    <span>
                                        <strong>Abierto las 24 horas</strong>
                                    </span>
                                </label>
                            </div>

                            <div className="form-group">
                                <label>¿Tiene Servicio a Domicilio?</label>
                                <select className="form-select" value={servicioDomicilio} onChange={(e) => setServicioDomicilio(e.target.value)}>
                                    <option value="0">No</option>
                                    <option value="1">Sí</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* CAMPOS PARA SITIOS TURÍSTICOS */}
                    {categoria === '3' && (
                        <div style={{ backgroundColor: '#eff6ff', padding: '15px', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
                            <h4 style={{ margin: '0 0 10px 0', color: '#1e40af' }}>Datos del Sitio Turístico</h4>
                            
                            <div className="form-group">
                                <label>Costo de Acceso (Pon 0 si es gratis)</label>
                                <input type="number" className="form-input" value={costoAcceso} onChange={(e) => setCostoAcceso(e.target.value)} required />
                            </div>

                            <div className="form-group">
                                <label>Dificultad de Acceso</label>
                                <select className="form-select" value={dificultad} onChange={(e) => setDificultad(e.target.value)}>
                                    <option value="Baja">Baja (Fácil de llegar, apto para todos)</option>
                                    <option value="Media">Media (Requiere caminata moderada)</option>
                                    <option value="Alta">Alta (Requiere condición física/equipo)</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Recomendaciones para el turista</label>
                                <textarea className="form-textarea" placeholder="Ej. Llevar repelente, zapatos cómodos..." value={recomendaciones} onChange={(e) => setRecomendaciones(e.target.value)}></textarea>
                            </div>
                            <label className="open-24-option open-24-inline">
                                <input type="checkbox" checked={sitio24Horas} onChange={(e) => setSitio24Horas(e.target.checked)} />
                                <span><strong>Acceso disponible 24 horas</strong></span>
                            </label>
                        </div>
                    )}
                </div>

                {/* Imagen */}
                <div className="form-section">
                    <div className="form-group">
                        <label>URL de la Foto de Portada</label>
                        <input type="file" className="form-input" accept="image/*" aria-label="Subir foto de portada" onChange={e => { const file = e.target.files?.[0]; if (file) { const reader = new FileReader(); reader.onload = () => setImagen(String(reader.result)); reader.readAsDataURL(file); } }} />
                        <input type="text" maxLength={2048} className="form-input" placeholder="Pega el link de la foto" value={imagen} onChange={(e) => setImagen(e.target.value)} required />
                    </div>

                    <div className="form-group">
                        <label>Vista Previa</label>
                        <div className="image-preview-box">
                            {imagen ? <img src={imagen} alt="Vista previa" /> : <span>Pega la URL arriba <TbPhoto aria-hidden="true" /></span>}
                        </div>
                    </div>
                </div>

                <button type="submit" className="btn-submit-business">Enviar a Revisión <TbRocket aria-hidden="true" /></button>
            </form>
        </div>
    );
}

export default AddBusiness;