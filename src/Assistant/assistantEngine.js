import Fuse from 'fuse.js';
import { listaHoteles } from '../data/hotel-data.js';
import { demoRestaurantes, demoSitios } from './demoData.js';
import { apiUrl } from '../api';

// Motor de reglas del prototipo (respaldo local) + consulta a la API de Pibble.
// La API consulta pivot_db en tiempo real; si falla, se usa el motor local.

const normalizar = (texto) =>
    String(texto || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();

const INTENTS = [
    { id: 'ayuda', palabras: ['ayuda', 'ayudame', 'duda', 'dudas', 'instrucciones', 'opciones', 'que puedes hacer'] },
    { id: 'favoritos', palabras: ['favorito', 'favoritos', 'guardados', 'mi lista'] },
    { id: 'clima', palabras: ['clima', 'tiempo', 'llueve', 'temperatura', 'pronostico'] },
    { id: 'saludo', palabras: ['hola', 'holi', 'buenas', 'hey', 'saludos', 'que tal'] },
    { id: 'despedida', palabras: ['adios', 'nos vemos', 'hasta luego', 'gracias', 'bye'] },
    { id: 'restaurante', palabras: ['restaurante', 'comer', 'comida', 'taco', 'tacos', 'desayuno', 'cena', 'domicilio', 'delivery', 'parrilla'] },
    { id: 'sitio', palabras: ['sitio', 'sitios', 'turismo', 'turistica', 'pasear', 'mirador', 'atractivo', 'gratis', 'entrada libre', 'cascada'] },
    { id: 'hotel', palabras: ['hotel', 'hoteles', 'hospedaje', 'dormir', 'habitacion', 'alojamiento', 'pernoctar'] },
];

const hoteles = listaHoteles.map((hotel) => ({
    ...hotel,
    tipo: 'hotel',
    ruta: 'hotel',
    precioNumero: Number(String(hotel.precio).replace(/[^\d]/g, '')) || 0,
}));

const restaurantes = demoRestaurantes.map((lugar) => ({
    ...lugar,
    tipo: 'restaurante',
    ruta: 'restaurante',
}));

const sitios = demoSitios.map((lugar) => ({
    ...lugar,
    tipo: 'sitio',
    ruta: 'sitio',
}));

const SUGERENCIAS = [
    'Hoteles baratos',
    '¿Dónde comer tacos?',
    'Lugares gratis',
    '¿Qué puedes hacer?',
];

function buscar(lista, texto, keys) {
    if (!texto || texto.length < 2) return lista;
    const fuse = new Fuse(lista, {
        keys,
        threshold: 0.4,
        ignoreLocation: true,
        minMatchCharLength: 2,
    });
    return fuse.search(texto).map((resultado) => resultado.item);
}

function detectarIntent(textoNormalizado) {
    const coincidencias = INTENTS.filter((intent) =>
        intent.palabras.some((palabra) => textoNormalizado.includes(palabra))
    );
    return coincidencias.length ? coincidencias[0].id : 'desconocido';
}

function quitarPalabrasClave(textoNormalizado) {
    let resto = textoNormalizado;
    INTENTS.forEach((intent) => {
        intent.palabras.forEach((palabra) => {
            resto = resto.split(palabra).join(' ');
        });
    });
    return resto.replace(/\s+/g, ' ').trim();
}

function tarjeta(lugar) {
    let detalle = '';
    if (lugar.tipo === 'hotel') {
        detalle = `$${lugar.precioNumero.toLocaleString('es-MX')} MXN por noche`;
    } else if (lugar.tipo === 'restaurante') {
        detalle = `${lugar.tipo_comida}${lugar.domicilio ? ' · A domicilio 🛵' : ''}`;
    } else {
        detalle = `${lugar.costo_acceso > 0 ? `$${lugar.costo_acceso} MXN` : 'Entrada libre ✨'} · Dificultad ${lugar.dificultad}`;
    }

    return {
        id: lugar.id,
        nombre: lugar.nombre,
        imagen: lugar.imagen,
        detalle,
        ruta: `/${lugar.ruta}/${lugar.id}`,
    };
}

function respuesta(contenido) {
    return { expresion: 'instrucciones', cards: [], opciones: SUGERENCIAS, ...contenido };
}

function responderHoteles(texto, resto) {
    const presupuesto = Number((texto.match(/\d{3,5}/) || [])[0]);
    let lista = hoteles;
    let mensaje = 'En Xicotepec encontré estos hoteles para ti:';

    if (/barat|econom|accesib/.test(texto)) {
        lista = [...hoteles].sort((a, b) => a.precioNumero - b.precioNumero);
        mensaje = 'Aquí tienes las opciones más económicas:';
    } else if (/caro|luj|estrell/.test(texto)) {
        lista = [...hoteles].sort((a, b) => b.precioNumero - a.precioNumero);
        mensaje = 'Si buscas algo más cómodo, mira estos:';
    } else if (presupuesto) {
        lista = hoteles.filter((hotel) => hotel.precioNumero <= presupuesto);
        mensaje = `Estos hoteles cuestan menos de $${presupuesto.toLocaleString('es-MX')} MXN por noche:`;
    } else {
        lista = buscar(hoteles, resto, ['nombre', 'descripcion']);
        if (lista.length) mensaje = 'Encontré este hotel que coincide:';
    }

    if (!lista.length) {
        return respuesta({
            expresion: 'dudas',
            texto: 'No encontré hoteles con esos filtros 😅. Prueba con “hoteles baratos” o dime un presupuesto, por ejemplo “hoteles menos de 900”.',
        });
    }

    return respuesta({
        texto: mensaje,
        cards: lista.slice(0, 4).map(tarjeta),
    });
}

function responderRestaurantes(texto, resto) {
    let lista = restaurantes;
    let mensaje = 'Aquí tienes lugares para comer en Xicotepec:';

    if (/domicilio|delivery|entrega/.test(texto)) {
        lista = restaurantes.filter((lugar) => lugar.domicilio === 1);
        mensaje = 'Estos restaurantes ofrecen servicio a domicilio 🛵:';
    } else if (/taco|antonjito/.test(texto)) {
        lista = buscar(restaurantes, 'tacos antojitos', ['nombre', 'descripcion', 'tipo_comida']);
        mensaje = 'Si se te antojaron tacos o antojitos, prueba estos:';
    } else {
        lista = buscar(restaurantes, resto, ['nombre', 'descripcion', 'tipo_comida']);
        if (lista.length) mensaje = 'Encontré este lugar para ti:';
    }

    if (!lista.length) {
        return respuesta({
            expresion: 'dudas',
            texto: 'No encontré un restaurante con ese nombre 🤔. Puedo ayudarte con “tacos”, “parrilladas” o “lugares con domicilio”.',
        });
    }

    return respuesta({
        texto: mensaje,
        cards: lista.slice(0, 4).map(tarjeta),
    });
}

function responderSitios(texto, resto) {
    let lista = sitios;
    let mensaje = 'Estos sitios turísticos te pueden gustar:';

    if (/gratis|libre/.test(texto)) {
        lista = sitios.filter((lugar) => lugar.costo_acceso === 0);
        mensaje = '¡Todos estos lugares tienen entrada libre! ✨';
    } else if (/facil|sencill/.test(texto)) {
        lista = sitios.filter((lugar) => lugar.dificultad === 'Baja');
        mensaje = 'Estos sitios son fáciles de llegar:';
    } else if (/dificil|alta|retador/.test(texto)) {
        lista = sitios.filter((lugar) => lugar.dificultad === 'Alta');
        mensaje = 'Para un reto más intenso, prueba este lugar:';
    } else {
        lista = buscar(sitios, resto, ['nombre', 'descripcion']);
        if (lista.length) mensaje = 'Encontré este sitio para ti:';
    }

    if (!lista.length) {
        return respuesta({
            expresion: 'dudas',
            texto: 'No encontré sitios con esos filtros 🏞️. Prueba con “lugares gratis” o “sitios fáciles de llegar”.',
        });
    }

    return respuesta({
        texto: mensaje,
        cards: lista.slice(0, 4).map(tarjeta),
    });
}

function responderLocal(texto) {
    const textoNormalizado = normalizar(texto);
    const intent = detectarIntent(textoNormalizado);
    const resto = quitarPalabrasClave(textoNormalizado);

    switch (intent) {
        case 'saludo':
            return respuesta({
                expresion: 'saludando',
                texto: '¡Hola! 👋 Soy Pibble, tu asistente de PIVOT. Puedo ayudarte a encontrar hoteles, restaurantes y sitios turísticos en Xicotepec. ¿Qué necesitas?',
            });

        case 'ayuda':
            return respuesta({
                expresion: 'instrucciones',
                texto: 'Puedo ayudarte con:\n• “Hoteles baratos” o un presupuesto\n• “¿Dónde comer tacos?” o “con domicilio”\n• “Lugares gratis” o “sitios fáciles”\n• “Mis favoritos”\n\nEscribe cualquiera de esas frases y te muestro opciones.',
            });

        case 'favoritos':
            return respuesta({
                expresion: 'instrucciones',
                texto: 'Para ver tus lugares guardados, inicia sesión y abre “Mis Favoritos” en el menú ☰. Si quieres, puedo ayudarte a encontrar nuevos lugares para guardar 💚.',
            });

        case 'clima':
            return respuesta({
                expresion: 'instrucciones',
                texto: 'El clima de Xicotepec lo puedes ver arriba a la izquierda, junto al logo ☀️. Si está lloviendo, puedo buscarte restaurantes con servicio a domicilio.',
            });

        case 'despedida':
            return respuesta({
                expresion: 'saludando',
                texto: '¡Con gusto! Si te surge otra duda, aquí estoy 🐾. ¡Disfruta Xicotepec!',
            });

        case 'hotel':
            return responderHoteles(textoNormalizado, resto);

        case 'restaurante':
            return responderRestaurantes(textoNormalizado, resto);

        case 'sitio':
            return responderSitios(textoNormalizado, resto);

        default:
            return respuesta({
                expresion: 'dudas',
                texto: 'Uhm, no te entendí bien 😅. Soy un prototipo y todavía no entiendo todo. Prueba con una de estas opciones:',
            });
    }
}

export async function responder(texto, historial = []) {
    const contenido = String(texto || '').trim();
    if (!contenido) return responderLocal('');

    const controlador = new AbortController();
    const limite = setTimeout(() => controlador.abort(), 40000);

    try {
        const peticion = await fetch(apiUrl('assistant/query'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                mensaje: contenido,
                historial: Array.isArray(historial) ? historial.slice(-8) : [],
            }),
            signal: controlador.signal,
        });

        if (!peticion.ok) {
            throw new Error(`Asistente HTTP ${peticion.status}`);
        }

        const datos = await peticion.json();
        if (!datos?.success) {
            throw new Error(datos?.error || 'Respuesta inválida del asistente');
        }

        return {
            expresion: datos.expresion || 'instrucciones',
            texto: datos.texto || '',
            cards: Array.isArray(datos.cards) ? datos.cards : [],
            opciones: Array.isArray(datos.opciones) && datos.opciones.length
                ? datos.opciones
                : SUGERENCIAS,
            fuente: datos.motor === 'ia' ? 'ia' : 'db',
            motor: datos.motor || 'reglas',
            modelo: datos.modelo || null,
        };
    } catch (error) {
        console.warn('Pibble: no se pudo consultar la API, usando respaldo local.', error);
        return { ...responderLocal(contenido), fuente: 'local' };
    } finally {
        clearTimeout(limite);
    }
}

export { SUGERENCIAS };
