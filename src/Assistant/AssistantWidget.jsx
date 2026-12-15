import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { responder } from './assistantEngine';
import saludando from '../assets/pibble/saludando.png';
import esperando from '../assets/pibble/esperando.png';
import instrucciones from '../assets/pibble/instrucciones.png';
import dudas from '../assets/pibble/dudas.png';
import { TbPaw, TbSend, TbX } from 'react-icons/tb';
import './AssistantWidget.css';

const EXPRESIONES = {
    saludando,
    esperando,
    instrucciones,
    dudas,
};

const SALUDO = {
    id: 'bienvenida',
    de: 'bot',
    expresion: 'saludando',
    texto: '¡Hola! Soy Pibble, tu asistente de PIVOT. Pregúntame por hoteles, restaurantes o sitios turísticos de Xicotepec.',
};

function AssistantWidget() {
    const [abierto, setAbierto] = useState(false);
    const [mensajes, setMensajes] = useState([]);
    const [entrada, setEntrada] = useState('');
    const [pensando, setPensando] = useState(false);
    const [sinLeer, setSinLeer] = useState(true);
    const finMensajes = useRef(null);
    const solicitudActual = useRef(0);

    useEffect(() => () => { solicitudActual.current += 1; }, []);

    useEffect(() => {
        finMensajes.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, [mensajes, pensando]);

    const abrir = () => {
        setAbierto(true);
        setSinLeer(false);
        if (mensajes.length === 0) setMensajes([SALUDO]);
    };

    const cerrar = () => {
        setAbierto(false);
        solicitudActual.current += 1;
        setPensando(false);
    };

    const enviar = async (texto) => {
        const contenido = String(texto || '').trim();
        if (!contenido) return;

        const solicitud = solicitudActual.current + 1;
        solicitudActual.current = solicitud;

        setMensajes((actuales) => [
            ...actuales,
            { id: `u-${Date.now()}`, de: 'usuario', texto: contenido },
        ]);
        setEntrada('');
        setPensando(true);

        const historial = mensajes
            .filter((mensaje) => mensaje.texto && (mensaje.de === 'usuario' || mensaje.de === 'bot'))
            .slice(-8)
            .map((mensaje) => {
                const entrada = { de: mensaje.de, texto: mensaje.texto };
                if (mensaje.de === 'bot' && mensaje.cards?.length) {
                    entrada.cards = mensaje.cards.map((card) => card.id);
                }
                return entrada;
            });

        const [respuesta] = await Promise.all([
            responder(contenido, historial),
            new Promise((resolver) => setTimeout(resolver, 450)),
        ]);

        // Si se cerró el chat o llegó otra consulta después, ignora esta respuesta.
        if (solicitud !== solicitudActual.current) return;

        setMensajes((actuales) => [
            ...actuales,
            {
                id: `b-${Date.now()}`,
                de: 'bot',
                expresion: respuesta.expresion,
                texto: respuesta.texto,
                cards: respuesta.cards,
                opciones: respuesta.opciones,
                fuente: respuesta.fuente,
                motor: respuesta.motor,
                modelo: respuesta.modelo,
            },
        ]);
        setPensando(false);
    };

    const ultimoBot = [...mensajes]
        .reverse()
        .find((mensaje) => mensaje.de === 'bot');

    const ultimaExpresion = ultimoBot?.expresion || 'saludando';
    const fuente = ultimoBot?.fuente;
    const modeloIA = ultimoBot?.modelo;
    const aviso = ultimoBot?.aviso;

    return (
        <div className="pibble-widget">
            {!abierto && (
                <button
                    type="button"
                    className="pibble-flotante"
                    onClick={abrir}
                    aria-label="Abrir asistente virtual Pibble"
                    title="¿Dudas? ¡Pregúntame!"
                >
                    <img src={EXPRESIONES.saludando} alt="Pibble asistente virtual" />
                    {sinLeer && <span className="pibble-badge" aria-hidden="true">!</span>}
                    <span className="pibble-tooltip" aria-hidden="true">¿Dudas? ¡Pregúntame!</span>
                </button>
            )}

            {abierto && (
                <section className="pibble-panel" role="dialog" aria-label="Asistente virtual Pibble">
                    <header className="pibble-cabecera">
                        <div className="pibble-avatar">
                            <img
                                src={EXPRESIONES[pensando ? 'esperando' : ultimaExpresion]}
                                alt={`Pibble ${pensando ? 'esperando' : 'asistente'}`}
                            />
                        </div>
                        <div className="pibble-identidad">
                            <strong>Pibble</strong>
                            <span><i className="pibble-punto" /> Asistente IA · en línea</span>
                        </div>
                        <button
                            type="button"
                            className="pibble-cerrar"
                            onClick={cerrar}
                            aria-label="Cerrar asistente"
                        >
                            <TbX aria-hidden="true" />
                        </button>
                    </header>

                    <div className="pibble-mensajes" aria-live="polite">
                        {mensajes.map((mensaje) => (
                            <div
                                key={mensaje.id}
                                className={`pibble-fila ${mensaje.de === 'usuario' ? 'es-usuario' : 'es-bot'}`}
                            >
                                {mensaje.de === 'bot' && (
                                    <div className="pibble-mini-avatar">
                                        <img
                                            src={EXPRESIONES[mensaje.expresion || 'saludando']}
                                            alt=""
                                        />
                                    </div>
                                )}
                                <div className="pibble-burbuja">
                                    <p>{mensaje.texto}</p>

                                    {mensaje.cards?.length > 0 && (
                                        <div className="pibble-tarjetas">
                                            {mensaje.cards.map((card) => (
                                                <Link
                                                    to={card.ruta}
                                                    key={card.id}
                                                    className="pibble-tarjeta"
                                                    onClick={cerrar}
                                                >
                                                    {card.imagen
                                                        ? <img src={card.imagen} alt="" loading="lazy" />
                                                        : <span className="pibble-tarjeta-sin-foto" aria-hidden="true"><TbPaw /></span>}
                                                    <span className="pibble-tarjeta-info">
                                                        <strong>{card.nombre}</strong>
                                                        <small>{card.detalle}</small>
                                                        <em>Ver detalles →</em>
                                                    </span>
                                                </Link>
                                            ))}
                                        </div>
                                    )}

                                    {mensaje.opciones?.length > 0 && (
                                        <div className="pibble-opciones">
                                            {mensaje.opciones.map((opcion) => (
                                                <button
                                                    type="button"
                                                    key={opcion}
                                                    onClick={() => enviar(opcion)}
                                                    disabled={pensando}
                                                >
                                                    {opcion}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        {pensando && (
                            <div className="pibble-fila es-bot">
                                <div className="pibble-mini-avatar">
                                    <img src={EXPRESIONES.esperando} alt="" />
                                </div>
                                <div className="pibble-burbuja pibble-pensando">
                                    <span /><span /><span />
                                </div>
                            </div>
                        )}
                        <div ref={finMensajes} />
                    </div>

                    <form
                        className="pibble-barra"
                        onSubmit={(evento) => {
                            evento.preventDefault();
                            enviar(entrada);
                        }}
                    >
                        <input
                            type="text"
                            value={entrada}
                            onChange={(evento) => setEntrada(evento.target.value)}
                            placeholder="Escribe tu duda..."
                            aria-label="Escribe tu duda para Pibble"
                            autoComplete="off"
                            autoFocus
                        />
                        <button type="submit" disabled={!entrada.trim() || pensando} aria-label="Enviar mensaje">
                            <TbSend aria-hidden="true" />
                        </button>
                    </form>
                    <p
                        className="pibble-aviso"
                        title={[modeloIA ? `Modelo: ${modeloIA}` : null, aviso].filter(Boolean).join(' · ') || undefined}
                    >
                        {fuente === 'ia'
                            ? 'IA conectada · datos de pivot_db'
                            : fuente === 'db'
                                ? 'Respaldo seguro · datos de pivot_db'
                                : fuente === 'rate-limit'
                                    ? 'Demasiadas consultas · espera un momento'
                                    : fuente === 'offline'
                                        ? 'Sin conexión al servidor · sin datos inventados'
                                        : 'Consultando hoteles, restaurantes y sitios de PIVOT'}
                    </p>
                </section>
            )}
        </div>
    );
}

export default AssistantWidget;
