import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import './configuration.css';
import { apiUrl } from '../api';
import { confirmToast } from '../utils/toastDialogs';
import { TbArrowLeft, TbBell, TbCircleCheck, TbCrown, TbLock, TbMoon, TbRocket, TbWorld } from 'react-icons/tb';

function Configuration() {
    const [usuario, setUsuario] = useState(null);
    const [modoOscuro, setModoOscuro] = useState(
        () => localStorage.getItem('pivotTheme') === 'dark'
    );

    useEffect(() => {
        const usuarioGuardado = localStorage.getItem('usuarioPivot');
        if (usuarioGuardado) {
            setUsuario(JSON.parse(usuarioGuardado));
        }
    }, []);

    const cambiarModoOscuro = (event) => {
        const activado = event.target.checked;
        setModoOscuro(activado);
        localStorage.setItem('pivotTheme', activado ? 'dark' : 'light');
        document.documentElement.dataset.theme = activado ? 'dark' : 'light';
    };

    // Función para solicitar ser proveedor
    const solicitarProveedor = async () => {
        const confirmar = await confirmToast({
            title: 'Convertir cuenta en Proveedor',
            message: 'Podrás subir hoteles, restaurantes y sitios turísticos. ¿Quieres continuar?',
            confirmText: 'Convertirme',
        });
        if (!confirmar) return;

        fetch(apiUrl(`users/${usuario.id_usuario}/provider`), {
            method: 'POST',
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
            const usuarioActualizado = data.usuario
                ? data.usuario
                : { ...usuario, rol: 'proveedor', roles: [...new Set([...(usuario.roles || []), 'proveedor'])] };
                localStorage.setItem('usuarioPivot', JSON.stringify(usuarioActualizado));
                setUsuario(usuarioActualizado);
                
                toast.success('¡Felicidades! Ahora eres Proveedor en PIVOT.');
                setTimeout(() => window.location.reload(), 1200);
            } else {
                toast.error(data.error || 'No se pudo actualizar tu cuenta.');
            }
        })
        .catch(err => {
            console.error(err);
            toast.error('No se pudo conectar con el servidor.');
        });
    };

    return (
        <div className="settings-container">
            <div className="settings-header">
                <Link to="/" className="btn-regresar-fav" style={{ color: '#555', textDecoration: 'none', fontWeight: 'bold' }}>
                    <TbArrowLeft aria-hidden="true" /> Regresar
                </Link>
                <h1 className="settings-title">Ajustes Generales</h1>
            </div>

            <div className="settings-card">
                <h3>Preferencias de la App</h3>
                <ul className="settings-list">
                    <li className="settings-item">
                        <span className="settings-label"><TbBell aria-hidden="true" /> Notificaciones (Push)</span>
                        <input type="checkbox" defaultChecked />
                    </li>
                    <li className="settings-item">
                        <span className="settings-label"><TbWorld aria-hidden="true" /> Idioma preferido</span>
                        <select style={{ padding: '6px', borderRadius: '5px', border: '1px solid #ccc' }}>
                            <option>Español (MX)</option>
                            <option>Inglés (US)</option>
                        </select>
                    </li>
                    <li className="settings-item">
                        <span className="settings-label"><TbMoon aria-hidden="true" /> Modo Oscuro</span>
                        <label className="theme-toggle">
                            <input
                                type="checkbox"
                                role="switch"
                                aria-label="Activar modo oscuro"
                                checked={modoOscuro}
                                onChange={cambiarModoOscuro}
                            />
                            <span className="theme-toggle-track" aria-hidden="true" />
                        </label>
                    </li>
                </ul>
            </div>

            <div className="settings-card">
                <h3>Estado de la Cuenta</h3>
                
                {!usuario ? (
                    /* SI NO HAY USUARIO LOGUEADO: Banner de invitación a desbloquear funciones */
                    <div className="provider-banner provider-locked-banner">
                        <h2><TbLock aria-hidden="true" /> Desbloquea más opciones</h2>
                        <p>
                            Inicia sesión o regístrate para guardar tus lugares favoritos, 
                            dejar reseñas y, si tienes un negocio, ¡convertirte en Proveedor para publicarlo gratis!
                        </p>
                        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '15px' }}>
                            <Link to="/login" className="btn-upgrade" style={{ textDecoration: 'none' }}>
                                Iniciar Sesión
                            </Link>
                            <Link to="/register" className="btn-upgrade btn-secondary" style={{ textDecoration: 'none' }}>
                                Registrarse
                            </Link>
                        </div>
                    </div>
                ) : (
                    <>
                        {usuario.rol === 'admin' && (
                            <div className="provider-active-banner provider-admin-banner">
                                <div className="provider-active-icon"><TbCrown aria-hidden="true" /></div>
                                <div className="provider-active-text">
                                    <h4>Eres el Administrador del Sistema</h4>
                                    <p>Tienes control total sobre la plataforma, los usuarios y los negocios.</p>
                                </div>
                            </div>
                        )}

                        {usuario.rol === 'proveedor' && (
                            <div className="provider-active-banner">
                                <div className="provider-active-icon"><TbCircleCheck aria-hidden="true" /></div>
                                <div className="provider-active-text">
                                    <h4>Tu cuenta es de Proveedor</h4>
                                    <p>Ya tienes acceso a las herramientas para administrar tus negocios. Búscalas en tu menú principal.</p>
                                </div>
                            </div>
                        )}

                        {usuario.rol === 'turista' && (
                            <div className="provider-banner">
                                <h2><TbRocket aria-hidden="true" /> ¡Haz crecer tu negocio con PIVOT!</h2>
                                <p>
                                    ¿Eres dueño de un hotel, restaurante o sitio turístico en Xicotepec? 
                                    Convierte tu cuenta a <strong>Proveedor</strong> totalmente gratis y empieza a 
                                    publicar tus lugares para que miles de turistas te encuentren.
                                </p>
                                <button onClick={solicitarProveedor} className="btn-upgrade">
                                    Convertirme en Proveedor
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
            
        </div>
    );
}

export default Configuration;