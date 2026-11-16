import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import './forms.css';
import { apiUrl } from '../api';

function Register() {
    // 1. Estados para guardar lo que el usuario escribe
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');
    
    const [cargando, setCargando] = useState(false);
    
    // Herramienta para mandar al usuario al login cuando termine
    const navigate = useNavigate();

    // 2. Función que se dispara al enviar el formulario
    const manejarRegistro = (e) => {
        e.preventDefault(); // Evita que la página recargue de golpe
        setCargando(true);

        const datosUsuario = { nombre, correo, password };

        fetch(apiUrl('auth/register'), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datosUsuario)
        })
        .then(respuesta => respuesta.json())
        .then(datos => {
            setCargando(false);
            if (datos.error) {
                toast.error(datos.error);
            } else if (datos.success) {
                toast.success('¡Registro exitoso! Ya puedes iniciar sesión.');
                navigate('/login'); // Lo mandamos directito a loguearse
            }
        })
        .catch(error => {
            console.error("Error al conectar:", error);
            toast.error('Hubo un problema de conexión con el servidor.');
            setCargando(false);
        });
    };

    return (
        <div className="auth-container">

            <Link to="/" className="back-button">
                ⬅ Regresar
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
                            He leído y acepto los <Link to="/terminos">Términos y Condiciones</Link> y el <Link to="/privacidad">Aviso de Privacidad</Link>.
                        </label>
                    </div>
                    
                    <button className="auth-button" type="submit" disabled={cargando}>
                        {cargando ? 'Registrando...' : 'Registrarse'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Register;