import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// Las props se proveen desde las páginas de detalle; el proyecto no usa prop-types.
// eslint-disable-next-line react/prop-types
function DetailImage({ src, alt }) {
    const [ampliada, setAmpliada] = useState(false);
    const [fallo, setFallo] = useState(false);
    const [zoom, setZoom] = useState(false);
    const [posicion, setPosicion] = useState({ x: 0, y: 0 });
    const [arrastrando, setArrastrando] = useState(false);
    const imagenTrigger = useRef(null);
    const botonCerrar = useRef(null);
    const botonZoom = useRef(null);
    const imagenAmpliada = useRef(null);
    const arrastre = useRef(null);

    const cerrarAmpliacion = useCallback(() => {
        setAmpliada(false);
        setZoom(false);
        setPosicion({ x: 0, y: 0 });
        setArrastrando(false);
        arrastre.current = null;
    }, []);

    useEffect(() => {
        if (!ampliada) return undefined;

        const trigger = imagenTrigger.current;
        const overflowAnterior = document.body.style.overflow;
        const manejarTecla = (event) => {
            if (event.key === 'Escape') {
                cerrarAmpliacion();
            } else if (event.key === 'Tab') {
                const controles = [botonCerrar.current, botonZoom.current].filter(Boolean);
                const indice = controles.indexOf(document.activeElement);
                if (event.shiftKey && indice === 0) {
                    event.preventDefault();
                    controles[controles.length - 1].focus();
                } else if (!event.shiftKey && (indice === controles.length - 1 || indice === -1)) {
                    event.preventDefault();
                    controles[0].focus();
                }
            }
        };

        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', manejarTecla);
        botonCerrar.current?.focus();

        return () => {
            document.body.style.overflow = overflowAnterior;
            document.removeEventListener('keydown', manejarTecla);
            trigger?.focus();
        };
    }, [ampliada, cerrarAmpliacion]);

    const iniciarArrastre = (event) => {
        if (!zoom || event.button !== 0) return;
        event.preventDefault();
        arrastre.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            offsetX: posicion.x,
            offsetY: posicion.y,
            moved: false,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
        setArrastrando(true);
    };

    const moverImagen = (event) => {
        const inicio = arrastre.current;
        if (!inicio || inicio.pointerId !== event.pointerId) return;

        if (Math.abs(event.clientX - inicio.startX) > 4 || Math.abs(event.clientY - inicio.startY) > 4) {
            inicio.moved = true;
        }

        const ancho = imagenAmpliada.current?.offsetWidth || window.innerWidth;
        const alto = imagenAmpliada.current?.offsetHeight || window.innerHeight;
        const limiteX = Math.max(0, (ancho * 2 - window.innerWidth) / 2);
        const limiteY = Math.max(0, (alto * 2 - window.innerHeight) / 2);
        const x = inicio.offsetX + event.clientX - inicio.startX;
        const y = inicio.offsetY + event.clientY - inicio.startY;

        setPosicion({
            x: Math.min(limiteX, Math.max(-limiteX, x)),
            y: Math.min(limiteY, Math.max(-limiteY, y)),
        });
    };

    const terminarArrastre = (event) => {
        if (arrastre.current?.pointerId !== event.pointerId) return;
        if (event.type === 'pointercancel') arrastre.current = null;
        setArrastrando(false);
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
    };

    return (
        <>
            <div className="detalle-imagen-wrapper">
                <button
                    ref={imagenTrigger}
                    className="detalle-imagen-trigger"
                    type="button"
                    aria-label={`Ampliar imagen: ${alt}`}
                    onClick={() => {
                        setZoom(false);
                        setPosicion({ x: 0, y: 0 });
                        setAmpliada(true);
                    }}
                >
                    {fallo ? <span className="branch-imagen-placeholder" role="img" aria-label={alt}>{String(alt || 'PIVOT').trim().charAt(0)}</span> : <img src={src} alt={alt} className="detalle-imagen" onError={() => setFallo(true)} />}
                    <span className="detalle-imagen-hint" aria-hidden="true">Ampliar imagen</span>
                </button>
            </div>
            {ampliada && createPortal(
                <div
                    className="detalle-lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Imagen ampliada: ${alt}`}
                    onClick={cerrarAmpliacion}
                >
                    <button
                        ref={botonCerrar}
                        className="detalle-lightbox-cerrar"
                        type="button"
                        aria-label="Cerrar imagen ampliada"
                        onClick={(event) => {
                            event.stopPropagation();
                            cerrarAmpliacion();
                        }}
                    >
                        ×
                    </button>
                    <img
                        ref={imagenAmpliada}
                        className={`detalle-lightbox-imagen${zoom ? ' is-zoomed' : ''}${arrastrando ? ' is-dragging' : ''}`}
                        style={{
                            transform: `translate3d(${posicion.x}px, ${posicion.y}px, 0) scale(${zoom ? 2 : 1})`,
                        }}
                        src={src}
                        alt={alt}
                        onClick={(event) => {
                            event.stopPropagation();
                            if (arrastre.current?.moved) {
                                arrastre.current = null;
                                return;
                            }
                            arrastre.current = null;
                            setZoom((actual) => !actual);
                            setPosicion({ x: 0, y: 0 });
                        }}
                        onPointerDown={iniciarArrastre}
                        onPointerMove={moverImagen}
                        onPointerUp={terminarArrastre}
                        onPointerCancel={terminarArrastre}
                    />
                    <div className="detalle-lightbox-controles" onClick={(event) => event.stopPropagation()}>
                        <button
                            ref={botonZoom}
                            className="detalle-lightbox-zoom"
                            type="button"
                            aria-label={zoom ? 'Restablecer zoom' : 'Ampliar al 200 por ciento'}
                            onClick={() => {
                                setZoom((actual) => !actual);
                                setPosicion({ x: 0, y: 0 });
                            }}
                        >
                            {zoom ? 'Restablecer' : 'Zoom 2×'}
                        </button>
                        <span>{zoom ? 'Arrastra para mover · clic para quitar zoom' : 'Clic en la imagen para zoom 2×'}</span>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}

export default DetailImage;
