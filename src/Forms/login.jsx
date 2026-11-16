import { useState } from 'react';
import toast from 'react-hot-toast';
import './forms.css';
import { Link, useNavigate } from 'react-router-dom';
import { apiUrl } from '../api';

function Login() {
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');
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
                localStorage.setItem('usuarioPivot', JSON.stringify(datos.usuario));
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
            toast.error('No pudimos conectar con el servidor. Inténtalo de nuevo.');
            setCargando(false);
        });
    };

    return (
        <div className="auth-container">
            <Link to="/" className="back-button">
                ⬅ Regresar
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
                        <input 
                            className="form-input" 
                            type="password" 
                            id="password" 
                            name="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                        />
                    </div>

                    <div className="form-checkbox-group">
                        <input type="checkbox" id="terms" name="terms" required />
                        <label htmlFor="terms">
                            He leído y acepto los <a href="/terminos">Términos y Condiciones</a> y el <a href="/privacidad">Aviso de Privacidad</a>.
                        </label>
                    </div>
                    
                    <button className="auth-button" type="submit" disabled={cargando}>
                        {cargando ? 'Cargando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;