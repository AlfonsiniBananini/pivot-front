import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './forms.css';
import { apiUrl } from '../api';
import { TbArrowLeft } from 'react-icons/tb';

function Register() {
    // 1. Estados para guardar lo que el usuario escribe
    const [password, setPassword] = useState('');
    const [mostrarPassword, setMostrarPassword] = useState(false);
    
    const [cargando, setCargando] = useState(false);
    
    // Navegación posterior al registro
    const location = useLocation();
    const navigate = useNavigate();
    const draft = location.state?.draft;
    const [nombre, setNombre] = useState(draft?.nombre || '');
    const [correo, setCorreo] = useState(draft?.correo || '');
    const [fotoPerfil, setFotoPerfil] = useState('');
    // 2. Función que se dispara al enviar el formulario
    const manejarRegistro = async (e) => {
        e.preventDefault();
        setCargando(true);

        const datosUsuario = { nombre, correo, password, foto_perfil: fotoPerfil };
        let registroCreado = false;

        try {
            const respuesta = await fetch(apiUrl('auth/register'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datosUsuario)
            });
            const datos = await respuesta.json();

            if (!datos.success) {
                toast.error(datos.error || 'No se pudo crear la cuenta. Inténtalo de nuevo.');
                return;
            }

            registroCreado = true;
            let usuario = datos.usuario;

            if (!usuario) {
                const respuestaLogin = await fetch(apiUrl('auth/login'), {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ correo, password })
                });
                const datosLogin = await respuestaLogin.json();

                if (!datosLogin.success || !datosLogin.usuario) {
                    toast.error(datosLogin.error || 'La cuenta se creó, pero no se pudo iniciar tu sesión. Intenta iniciar sesión.');
                    navigate('/login');
                    return;
                }

                usuario = datosLogin.usuario;
            }

            localStorage.setItem('usuarioPivot', JSON.stringify(usuario));
            toast.success(datos.mensaje || '¡Cuenta creada! Ya iniciaste sesión.');
            navigate('/');
        } catch (error) {
            console.error('Error al registrar o iniciar sesión:', error);
            if (registroCreado) {
                toast.error('La cuenta se creó, pero no se pudo iniciar tu sesión. Intenta iniciar sesión.');
                navigate('/login');
            } else {
                toast.error('Hubo un problema de conexión con el servidor.');
            }
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="auth-container">

            <Link to="/" className="back-button">
                <TbArrowLeft aria-hidden="true" /> Regresar
            </Link>

            <div className="auth-card">
                <h2 className="auth-title">Registrarse</h2>
                <form className="auth-form" onSubmit={manejarRegistro}>
                    <div className="form-group">
                        <label htmlFor="name">Nombre:</label>
                        <input 
                            className="form-input" 
                            type="text" 
                            id="name" 
                            name="name" 
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            required 
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="email">Correo Electrónico:</label>
                        <input 
                            className="form-input" 
                            type="email" 
                            id="email" 
                            name="email" 
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                            required 
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="password">Contraseña:</label>
                        <div className="password-input-wrapper">
                            <input 
                                className="form-input" 
                                type={mostrarPassword ? 'text' : 'password'}
                                id="password" 
                                name="password" 
                                autoComplete="new-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required 
                            />
                            <button
                                className="password-toggle"
                                type="button"
                                aria-label={mostrarPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                aria-pressed={mostrarPassword}
                                onClick={() => setMostrarPassword((visible) => !visible)}
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                                    <circle cx="12" cy="12" r="3" />
                                    {mostrarPassword && <path d="m3 3 18 18" />}
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="foto-perfil-url">Foto de perfil (URL opcional)</label>
                        <input className="form-input" id="foto-perfil-url" type="text" value={fotoPerfil} onChange={e => setFotoPerfil(e.target.value)} placeholder="Pega una URL o elige una imagen" />
                        <input className="form-input" type="file" accept="image/*" aria-label="Subir foto de perfil" onChange={e => { const file = e.target.files?.[0]; if (file) { const reader = new FileReader(); reader.onload = () => setFotoPerfil(String(reader.result)); reader.readAsDataURL(file); } }} />
                    </div>

                    <div className="form-checkbox-group">
                        <input type="checkbox" id="terms" name="terms" required />
                        <label htmlFor="terms">
                            He leído y acepto los{' '}
                            <Link to="/terminos" state={{ returnTo: '/register', draft: { nombre, correo } }}>
                                Términos y Condiciones
                            </Link>{' '}
                            y el{' '}
                            <Link to="/privacidad" state={{ returnTo: '/register', draft: { nombre, correo } }}>
                                Aviso de Privacidad
                            </Link>.
                        </label>
                    </div>
                    
                    <button className="auth-button" type="submit" disabled={cargando}>
                        {cargando ? 'Creando cuenta...' : 'Registrarse'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Register;