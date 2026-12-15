import { useState } from 'react';
import toast from 'react-hot-toast';
import './forms.css';
import { Link, useNavigate } from 'react-router-dom';
import { apiUrl } from '../api';
import { TbArrowLeft } from 'react-icons/tb';

function Login() {
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [cargando, setCargando] = useState(false);
    
    const navigate = useNavigate();

    const manejarLogin = (e) => {
        e.preventDefault();
        setCargando(true);

        const credenciales = { correo, password };

        fetch(apiUrl('auth/login'), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(credenciales)
        })
        .then(respuesta => respuesta.json())
        .then(datos => {
            setCargando(false);
            if (datos.success) {
                if (!datos.sessionToken) {
                    throw new Error('El servidor no inició una sesión segura. Inténtalo de nuevo.');
                }
                localStorage.setItem('usuarioPivot', JSON.stringify(datos.usuario));
                localStorage.setItem('pivotSessionToken', datos.sessionToken);
                toast.success(datos.mensaje || 'Bienvenido de vuelta.');
                setTimeout(() => {
                    navigate('/');
                }, 1200);
            } else {
                toast.error(datos.error || 'No se pudo iniciar sesión.');
            }
        })
        .catch(error => {
            console.error("Error al conectar:", error);
            toast.error(error.message || 'No pudimos conectar con el servidor. Inténtalo de nuevo.');
            setCargando(false);
        });
    };

    return (
        <div className="auth-container">
            <Link to="/" className="back-button">
                <TbArrowLeft aria-hidden="true" /> Regresar
            </Link>
            
            <div className="auth-card">
                <h2 className="auth-title">Iniciar Sesión</h2>
                
                <form className="auth-form" onSubmit={manejarLogin}>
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
                                autoComplete="current-password"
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

                    <p className="login-legal-links">
                        Consulta nuestros{' '}
                        <Link to="/terminos" state={{ returnTo: '/login' }}>Términos y Condiciones</Link>
                        {' '}y{' '}
                        <Link to="/privacidad" state={{ returnTo: '/login' }}>Aviso de Privacidad</Link>.
                    </p>
                    
                    <button className="auth-button" type="submit" disabled={cargando}>
                        {cargando ? 'Cargando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;