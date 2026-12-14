import { useState } from 'react';

// Imagen de tarjeta con respaldo visual: evita el icono de imagen rota
// cuando el negocio no tiene foto o la URL falla.
// eslint-disable-next-line react/prop-types
function ImagenNegocio({ src, alt, nombre }) {
    const [fallo, setFallo] = useState(false);
    const inicial = String(nombre || '?').trim().charAt(0).toUpperCase() || '?';

    if (!src || fallo) {
        return (
            <span className="branch-imagen-placeholder" role="img" aria-label={alt || nombre || 'Sin imagen'}>
                {inicial}
            </span>
        );
    }

    return (
        <img
            src={src}
            alt={alt || nombre || ''}
            loading="lazy"
            onError={() => setFallo(true)}
        />
    );
}

export default ImagenNegocio;
