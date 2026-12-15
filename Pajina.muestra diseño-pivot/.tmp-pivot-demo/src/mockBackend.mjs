import { catalogoSQL, amenidadesSQL } from './mockCatalog.mjs';

const stateKey = 'piv-demo-state-v1';
const memory = new Map();
let nativeSession = null;
try { nativeSession = window.sessionStorage; } catch {}

function getValue(key) {
  try { const value = nativeSession?.getItem(`${stateKey}:${key}`); if (value !== null && value !== undefined) return value; } catch {}
  return memory.get(key) ?? null;
}
function setValue(key, value) {
  memory.set(key, String(value));
  try { nativeSession?.setItem(`${stateKey}:${key}`, String(value)); } catch {}
}
function removeValue(key) {
  memory.delete(key);
  try { nativeSession?.removeItem(`${stateKey}:${key}`); } catch {}
}
function clearTemporaryData() {
  memory.clear();
  try { for (let i = nativeSession.length - 1; i >= 0; i -= 1) { const key = nativeSession.key(i); if (key?.startsWith(`${stateKey}:`)) nativeSession.removeItem(key); } } catch {}
}

const temporaryLocalStorage = {
  getItem: getValue,
  setItem: setValue,
  removeItem: removeValue,
  clear: clearTemporaryData,
  key(index) { return [...memory.keys()][index] ?? null; },
  get length() { return memory.size; },
};
try { Object.defineProperty(window, 'localStorage', { configurable: true, value: temporaryLocalStorage }); } catch {}

const categoryNames = { 1: 'Hotel', 2: 'Restaurante', 3: 'Sitio Tur\u00edstico' };
const categoryIds = { Hotel: 1, Restaurante: 2, 'Sitio Tur\u00edstico': 3 };
const amenityMap = new Map(amenidadesSQL.map(amenity => [amenity.id, amenity]));

function normalizeBusiness(source) {
  const id = Number(source.id_negocio ?? source.id);
  const categoryId = Number(source.id_categoria ?? source.categoryId ?? categoryIds[source.categoria ?? source.category]) || 1;
  const category = categoryNames[categoryId] || source.categoria || source.category || 'Hotel';
  const sourceGallery = source.galeria || source.gallery || source.imagenes || (source.imagen || source.image ? [source.imagen || source.image] : []);
  const gallery = Array.isArray(sourceGallery) ? sourceGallery.map(item => typeof item === 'string' ? item : item?.ruta_foto || item?.url).filter(Boolean) : [];
  const image = source.imagen || source.image || gallery[0] || '';
  const rawAmenities = source.amenidades || source.amenityIds || [];
  const amenities = Array.isArray(rawAmenities) ? rawAmenities.map(item => {
    if (typeof item === 'string') return { id: 0, id_amenidad: 0, nombre: item, icono: '' };
    const amenity = amenityMap.get(Number(item.id_amenidad ?? item.id)) || item;
    return { id: Number(amenity.id_amenidad ?? amenity.id) || 0, id_amenidad: Number(amenity.id_amenidad ?? amenity.id) || 0, nombre: amenity.nombre || '', icono: amenity.icono || '' };
  }) : [];
  const output = {
    ...source,
    id,
    id_negocio: id,
    id_categoria: categoryId,
    categoryId,
    nombre: source.nombre || source.nombre_negocio || source.name || '',
    nombre_negocio: source.nombre_negocio || source.nombre || source.name || '',
    categoria: category,
    category,
    ruta: categoryId === 1 ? 'hotel' : categoryId === 2 ? 'restaurante' : 'sitio',
    descripcion: source.descripcion ?? source.description ?? '',
    direccion: source.direccion ?? source.address ?? '',
    ubicacion_lat: source.ubicacion_lat ?? source.lat ?? null,
    ubicacion_lon: source.ubicacion_lon ?? source.lon ?? null,
    imagen: image,
    imagenes: gallery.length ? gallery : image ? [image] : [],
    galeria: gallery.length ? gallery : image ? [image] : [],
    amenidades: amenities,
    otras_amenidades: source.otras_amenidades || '',
    estado: source.estado || source.status || 'aprobado',
    status: source.status || source.estado || 'aprobado',
    id_usuario: Number(source.id_usuario ?? source.ownerId) || 0,
  };
  const details = source.details || [];
  if (categoryId === 1) Object.assign(output, { precio_por_noche: source.precio_por_noche ?? (Number(details[0]) || null), hora_check_in: source.hora_check_in || details[1] || null, hora_check_out: source.hora_check_out || details[2] || null, estrellas: source.estrellas ?? (Number(details[3]) || null), hotel_24_horas: Number(source.hotel_24_horas ?? details[4]) || 0 });
  if (categoryId === 2) Object.assign(output, { tipo_comida: source.tipo_comida || details[0] || '', horario_apertura: source.horario_apertura || details[1] || '', horario_cierre: source.horario_cierre || details[2] || '', servicio_domicilio: Number(source.servicio_domicilio ?? details[3]) || 0, abierto_24_horas: Number(source.abierto_24_horas ?? details[4]) || 0 });
  if (categoryId === 3) Object.assign(output, { costo_acceso: source.costo_acceso ?? (Number(details[0]) || 0), dificultad: source.dificultad || details[1] || '', recomendaciones: source.recomendaciones || details[2] || '', sitio_24_horas: Number(source.sitio_24_horas ?? details[3]) || 0 });
  return output;
}

function initialState() {
  return { businesses: catalogoSQL.map(normalizeBusiness), favorites: [], reviews: [], user: null, nextId: 1000, nextReview: 1 };
}
function readState() {
  let stored;
  try { stored = JSON.parse(getValue('state') || 'null'); } catch { stored = null; }
  const initial = initialState();
  if (!stored || !Array.isArray(stored.businesses)) return initial;
  const storedById = new Map(stored.businesses.map(item => [Number(item.id_negocio ?? item.id), item]));
  const businessIds = new Set(initial.businesses.map(item => item.id));
  const businesses = initial.businesses.map(base => normalizeBusiness({ ...base, ...(storedById.get(base.id) || {}), id: base.id }));
  for (const item of stored.businesses) {
    const id = Number(item.id_negocio ?? item.id);
    if (!businessIds.has(id)) businesses.push(normalizeBusiness(item));
  }
  return { ...initial, ...stored, businesses, favorites: Array.isArray(stored.favorites) ? stored.favorites : [], reviews: Array.isArray(stored.reviews) ? stored.reviews : [] };
}
function saveState(state) { setValue('state', JSON.stringify(state)); }
function json(data) { return new Response(JSON.stringify(data), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } }); }
function plain(text) { return new Response(text, { status: 200, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
function bodyFrom(text) { try { return JSON.parse(text || '{}'); } catch { return {}; } }
function isValidUser(input) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(input.correo || '')) && String(input.password || '').length >= 4; }
function makeUser(input, previous = null) {
  const email = String(input.correo || previous?.correo || '').trim();
  const inferred = email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\p{L}/gu, char => char.toLocaleUpperCase('es'));
  return { ...(previous || {}), id_usuario: Number(previous?.id_usuario) || 7001, nombre_completo: input.nombre?.trim() || previous?.nombre_completo || inferred || 'Visitante', correo: email, foto_perfil: input.foto_perfil || input.fotoPerfil || previous?.foto_perfil || 'default.jpg', rol: email.toLowerCase() === 'admin@demo.pivot' ? 'admin' : previous?.rol || 'turista', roles: previous?.roles || ['turista'] };
}
function activeBusinesses(state) { return state.businesses.filter(item => item.estado !== 'rechazado' && item.status !== 'rechazado'); }
function byIdOrSlug(state, identifier) { return state.businesses.find(item => String(item.id) === String(identifier) || String(item.slug || '') === String(identifier)); }

export async function handleMockRequest(input, init = {}) {
  let url;
  let method = String(init.method || 'GET').toUpperCase();
  let rawBody = init.body;
  try {
    if (input instanceof Request) {
      url = new URL(input.url);
      method = String(init.method || input.method || method).toUpperCase();
      if (rawBody === undefined && input.method !== 'GET' && input.method !== 'HEAD') rawBody = await input.clone().text();
    } else if (input instanceof URL) url = new URL(input.href);
    else url = new URL(String(input), window.location.href);
  } catch {
    return json({ success: true, data: [], message: 'Respuesta local de demostración.' });
  }

  if (/\/legal\/(terminos|privacidad)\.txt$/.test(url.pathname)) return plain('Documento informativo de la demostración PIVOT.');
  if (url.hostname === 'api.openweathermap.org') return json({ name: 'Xicotepec de Juárez', main: { temp: 22 }, weather: [{ description: 'cielo despejado', icon: '01d' }] });
  if (url.hostname === 'api.mapbox.com' && url.pathname.includes('/directions/')) return json({ routes: [{ distance: 1800, duration: 420, geometry: { type: 'LineString', coordinates: [[-97.96, 20.28], [-97.955, 20.279]] }, legs: [{ steps: [] }] }] });

  const pathParts = url.pathname.split('/').filter(Boolean);
  const apiIndex = pathParts.lastIndexOf('api');
  const isKnownApiPath = /\/(auth|businesses|users|admin|amenities|assistant)(\/|$)/.test(url.pathname);
  if (apiIndex < 0 && !isKnownApiPath) return json({ success: true, data: [], message: 'Respuesta local de demostración.' });
  const endpointParts = pathParts.slice(apiIndex >= 0 ? apiIndex + 1 : 0);
  const endpoint = endpointParts.join('/').replace(/\/$/, '');
  const params = url.searchParams;
  const bodyText = rawBody instanceof FormData ? '' : typeof rawBody === 'string' ? rawBody : '';
  const payload = bodyFrom(bodyText);
  const state = readState();

  if (endpoint === 'auth/login' || endpoint === 'auth/register') {
    if (!isValidUser(payload)) return json({ success: false, error: 'Escribe un correo válido y una contraseña de al menos cuatro caracteres.' });
    state.user = makeUser(payload, state.user?.correo === payload.correo ? state.user : null);
    saveState(state);
    return json({ success: true, usuario: state.user, mensaje: 'Sesión de demostración iniciada.' });
  }
  if (endpoint === 'amenities') return json({ success: true, data: amenidadesSQL.map(item => ({ id_amenidad: item.id, nombre: item.nombre, icono: item.icono })) });
  if (endpoint === 'assistant/query' && method === 'POST') {
    const query = String(payload.mensaje || '').toLocaleLowerCase('es');
    const categoryId = /hotel|hosped|dormir/.test(query) ? 1 : /restaur|comer|comida/.test(query) ? 2 : /sitio|tur[ií]st|visitar|lugar/.test(query) ? 3 : 0;
    const matches = activeBusinesses(state).filter(item => !categoryId || Number(item.id_categoria) === categoryId).filter(item => !query || `${item.nombre} ${item.descripcion} ${item.categoria}`.toLocaleLowerCase('es').includes(query) || Boolean(categoryId)).slice(0, 4);
    return json({ success: true, expresion: categoryId ? 'recomendando' : 'instrucciones', texto: matches.length ? `Puedes explorar ${matches.slice(0, 3).map(item => item.nombre).join(', ')} en Xicotepec.` : 'Explora hoteles, restaurantes y sitios turísticos de Xicotepec.', cards: matches, opciones: ['Hoteles', 'Restaurantes', 'Puntos turísticos'], motor: 'demo-reglas' });
  }

  const categoryEndpoint = endpoint.match(/^businesses\/(hotels|restaurants|tourist-spots)$/);
  if (categoryEndpoint && method === 'GET') {
    const wanted = { hotels: 1, restaurants: 2, 'tourist-spots': 3 }[categoryEndpoint[1]];
    return json(activeBusinesses(state).filter(item => Number(item.id_categoria) === wanted).map(normalizeBusiness));
  }
  if (endpoint === 'businesses/managed' && method === 'GET') return json({ success: true, data: activeBusinesses(state).filter(item => Number(item.id_usuario) === Number(params.get('userId')) || item.es_demo).map(normalizeBusiness) });
  if (endpoint === 'admin/businesses/pending' && method === 'GET') return json(state.businesses.filter(item => item.estado === 'pendiente').map(normalizeBusiness));

  const reviewRoute = endpoint.match(/^businesses\/([^/]+)\/reviews(?:\/([^/]+))?$/);
  if (reviewRoute) {
    const business = byIdOrSlug(state, decodeURIComponent(reviewRoute[1]));
    const businessId = Number(business?.id);
    if (method === 'GET') { const reviews = state.reviews.filter(review => review.businessId === businessId); return json({ success: true, data: reviews, myReview: reviews.find(review => review.id_usuario === Number(params.get('userId'))) || null }); }
    if (method === 'POST' || method === 'PUT') {
      let review = reviewRoute[2] ? state.reviews.find(item => String(item.id) === reviewRoute[2]) : null;
      if (!review) { review = { id: state.nextReview++, businessId, id_usuario: state.user?.id_usuario || 7001 }; state.reviews.unshift(review); }
      Object.assign(review, { rating: Number(payload.calificacion) || 5, comment: payload.comentario || '', author: state.user?.nombre_completo || 'Visitante', authorPhoto: state.user?.foto_perfil || 'default.jpg', createdAt: new Date().toISOString() });
      saveState(state); return json({ success: true, data: review });
    }
    if (method === 'DELETE') { state.reviews = state.reviews.filter(item => String(item.id) !== reviewRoute[2]); saveState(state); return json({ success: true, mensaje: 'Reseña eliminada.' }); }
  }

  const favoriteRoute = endpoint.match(/^users\/([^/]+)\/favorites(?:\/([^/]+))?$/);
  if (favoriteRoute) {
    const userId = Number(favoriteRoute[1]); const idPart = favoriteRoute[2]; const businessId = idPart && idPart !== 'ids' ? Number(idPart) : null;
    if (method === 'GET' && idPart === 'ids') return json(state.favorites.filter(item => item.userId === userId).map(item => item.businessId));
    if (method === 'GET') return json({ success: true, data: state.favorites.filter(item => item.userId === userId).map(item => byIdOrSlug(state, item.businessId)).filter(Boolean).map(normalizeBusiness) });
    if (businessId && ['PUT', 'DELETE'].includes(method)) { state.favorites = state.favorites.filter(item => !(item.userId === userId && item.businessId === businessId)); if (method === 'PUT') state.favorites.push({ userId, businessId }); saveState(state); return json({ success: true, mensaje: 'Favoritos actualizados.' }); }
  }

  const providerRoute = endpoint.match(/^users\/([^/]+)\/provider$/);
  if (providerRoute && method === 'POST') { if (state.user) { state.user.rol = 'proveedor'; state.user.roles = [...new Set([...(state.user.roles || []), 'proveedor'])]; } saveState(state); return json({ success: true, usuario: state.user }); }
  const userRoute = endpoint.match(/^users\/([^/]+)$/);
  if (userRoute) {
    if (method === 'PATCH') { if (state.user) state.user = makeUser({ ...payload, correo: payload.correo || state.user.correo }, state.user); saveState(state); return json({ success: true, usuario: state.user, mensaje: 'Tu perfil se actualizó correctamente.' }); }
    if (method === 'GET') return json({ success: true, usuario: state.user || makeUser({ correo: 'visitante@demo.pivot', password: 'demo' }) });
  }

  const adminRoute = endpoint.match(/^admin\/businesses\/([^/]+)$/);
  if (adminRoute && method === 'PATCH') { const business = byIdOrSlug(state, decodeURIComponent(adminRoute[1])); if (business) { business.estado = payload.accion === 'aprobado' ? 'aprobado' : 'rechazado'; business.status = business.estado; business.razon_rechazo = payload.razon || null; saveState(state); } return json({ success: true, mensaje: 'La solicitud se actualizó correctamente.' }); }

  if (endpoint === 'businesses' && method === 'POST') {
    const id = state.nextId++; const categoryId = Number(payload.id_categoria) || 1;
    const item = normalizeBusiness({ ...payload, id, id_negocio: id, id_usuario: state.user?.id_usuario || 7001, id_categoria: categoryId, categoria: categoryNames[categoryId], nombre: payload.nombre || payload.nombre_negocio || 'Nuevo negocio', nombre_negocio: payload.nombre || payload.nombre_negocio || 'Nuevo negocio', descripcion: payload.descripcion || '', imagen: payload.imagen || '', imagenes: payload.imagen ? [payload.imagen] : [], estado: 'pendiente', status: 'pendiente', es_demo: true, slug: `demo-${id}` });
    state.businesses.push(item); saveState(state); return json({ success: true, data: item, mensaje: 'Tu negocio se envió a revisión.' });
  }
  const businessRoute = endpoint.match(/^businesses\/([^/]+)$/);
  if (businessRoute) {
    const business = byIdOrSlug(state, decodeURIComponent(businessRoute[1]));
    if (method === 'GET') return json({ success: Boolean(business), data: business ? normalizeBusiness(business) : null, error: business ? undefined : 'No se encontró el negocio.' });
    if (method === 'PATCH' || method === 'PUT') {
      if (business) { const categoryId = Number(payload.id_categoria) || Number(business.id_categoria); Object.assign(business, payload, { id: business.id, id_negocio: business.id, id_categoria: categoryId, categoryId, categoria: categoryNames[categoryId], category: categoryNames[categoryId], ruta: categoryId === 1 ? 'hotel' : categoryId === 2 ? 'restaurante' : 'sitio', nombre: payload.nombre || business.nombre, nombre_negocio: payload.nombre || business.nombre_negocio, imagen: payload.imagen || business.imagen, estado: business.estado === 'aprobado' ? 'aprobado' : 'pendiente', status: business.status === 'aprobado' ? 'aprobado' : 'pendiente' }); saveState(state); }
      return json({ success: true, data: business ? normalizeBusiness(business) : null, mensaje: 'El negocio se actualizó correctamente.' });
    }
    if (method === 'DELETE') { if (business) state.businesses = state.businesses.filter(item => item.id !== business.id); saveState(state); return json({ success: true, mensaje: 'El negocio se eliminó correctamente.' }); }
  }

  return json({ success: true, data: [], mensaje: 'Respuesta temporal de demostración.' });
}

window.fetch = async (input, init = {}) => {
  return handleMockRequest(input, init);
};

window.addEventListener('message', event => {
  if (event.data?.type === 'PIVOT_DEMO_RESET') { clearTemporaryData(); window.location.reload(); }
});

export { clearTemporaryData };
