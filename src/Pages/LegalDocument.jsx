import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './LegalDocument.css';

function LegalDocument() {
    const location = useLocation();
    const esPrivacidad = location.pathname === '/privacidad';
    const titulo = esPrivacidad ? 'Aviso de Privacidad' : 'Términos y Condiciones';
    const [contenido, setContenido] = useState('');
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const volverA = location.state?.returnTo === '/login' ? '/login' : '/register';
    const draft = location.state?.draft;

    useEffect(() => {
        let activo = true;

        setCargando(true);
        setError('');
        const archivo = esPrivacidad ? 'privacidad.txt' : 'terminos.txt';
        fetch(`${import.meta.env.BASE_URL}legal/${archivo}`)
            .then((respuesta) => {
                if (!respuesta.ok) throw new Error(`No se pudo cargar el documento (${respuesta.status}).`);
                return respuesta.text();
            })
            .then((texto) => {
                if (activo) setContenido(texto);
            })
            .catch((errorCarga) => {
                console.error(`Error al cargar ${titulo}:`, errorCarga);
                if (activo) setError(`No se pudo cargar ${titulo}. Inténtalo de nuevo más tarde.`);
            })
            .finally(() => {
                if (activo) setCargando(false);
            });

        return () => {
            activo = false;
        };
    }, [esPrivacidad, titulo]);

    const textoVolver = volverA === '/login' ? 'Volver a iniciar sesión' : 'Volver al registro';

    return (
        <main className="legal-page">
            <article className="legal-card">
                <Link
                    className="legal-back-link"
                    to={volverA}
                    state={draft ? { draft } : undefined}
                >
                    ← {textoVolver}
                </Link>
                <h1 className="legal-title">{titulo}</h1>
                {cargando ? (
                    <p className="legal-status" role="status">Cargando documento...</p>
                ) : error ? (
                    <p className="legal-status legal-status-error" role="alert">{error}</p>
                ) : (
                    <pre className="legal-content">{contenido}</pre>
                )}
            </article>
        </main>
    );
}

export default LegalDocument;
