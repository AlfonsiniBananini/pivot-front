import { apiUrl } from '../api';

// Pibble consulta siempre el backend y la base pivot_db.
// Si el servidor no responde, NO se inventan lugares ni precios:
// se muestra un mensaje de error honesto.

export const SUGERENCIAS = [
    'Hoteles baratos',
    '¿Dónde comer?',
    'Lugares gratis',
    '¿Qué puedes hacer?',
];

const TIMEOUT_MS = 40000;

const MENSAJE_OFFLINE =
    'No pude conectar con el servidor de PIVOT. No voy a inventar lugares: ' +
    'revisa que el backend esté encendido e inténtalo de nuevo 🐾.';

const respuestaBase = (contenido) => ({
    expresion: 'instrucciones',
    texto: '',
    cards: [],
    opciones: SUGERENCIAS,
    fuente: 'offline',
    motor: 'offline',
    modelo: null,
    meta: null,
    aviso: null,
    ...contenido,
});

const normalizarHistorial = (historial) => {
    if (!Array.isArray(historial)) return [];

    return historial
        .slice(-8)
        .map((entrada) => {
            const de = entrada?.de === 'usuario' || entrada?.role === 'user'
                ? 'usuario'
                : 'bot';
            const normalizada = {
                de,
                texto: String(entrada?.texto ?? entrada?.content ?? '').slice(0, 800),
            };

            if (de === 'bot' && Array.isArray(entrada?.cards)) {
                normalizada.cards = entrada.cards
                    .map((card) => (card && typeof card === 'object' ? card.id : card))
                    .filter(Boolean)
                    .slice(0, 4);
            }

            return normalizada;
        })
        .filter((entrada) => entrada.texto.trim());
};

export async function responder(texto, historial = []) {
    const contenido = String(texto || '').trim();
    if (!contenido) {
        return respuestaBase({
            expresion: 'dudas',
            texto: 'Escribe una pregunta para poder ayudarte 🐾.',
        });
    }

    const controlador = new AbortController();
    const limite = setTimeout(() => controlador.abort(), TIMEOUT_MS);

    try {
        const peticion = await fetch(apiUrl('assistant/query'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                mensaje: contenido,
                historial: normalizarHistorial(historial),
            }),
            signal: controlador.signal,
        });

        const datos = await peticion.json().catch(() => null);

        if (peticion.status === 429) {
            return respuestaBase({
                expresion: 'esperando',
                texto: datos?.error
                    || 'Estás enviando muchas consultas. Espera un momento e inténtalo de nuevo.',
                fuente: 'rate-limit',
                motor: 'rate-limit',
            });
        }

        if (!peticion.ok || !datos?.success) {
            throw new Error(datos?.error || `Asistente HTTP ${peticion.status}`);
        }

        return respuestaBase({
            expresion: datos.expresion || 'instrucciones',
            texto: datos.texto || '',
            cards: Array.isArray(datos.cards) ? datos.cards : [],
            opciones: Array.isArray(datos.opciones) && datos.opciones.length
                ? datos.opciones
                : SUGERENCIAS,
            fuente: datos.motor === 'ia' ? 'ia' : 'db',
            motor: datos.motor || 'reglas',
            modelo: datos.modelo || null,
            meta: datos.meta || null,
            aviso: datos.avisoIA || null,
        });
    } catch (error) {
        console.warn('Pibble: no se pudo consultar la API.', error?.message || error);
        return respuestaBase({
            expresion: 'dudas',
            texto: error?.name === 'AbortError'
                ? 'La consulta tardó demasiado y la cancelé. Inténtalo de nuevo en un momento 🐾.'
                : MENSAJE_OFFLINE,
        });
    } finally {
        clearTimeout(limite);
    }
}
