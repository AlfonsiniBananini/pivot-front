import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import mapboxgl from 'mapbox-gl';
import toast from 'react-hot-toast';
import 'mapbox-gl/dist/mapbox-gl.css';
import './hotel-details.css';
import { apiUrl } from '../api';
import Amenidades from './Amenidades';
import DetailImage from './DetailImage';
import BusinessReviews from './BusinessReviews';
import { TbArrowUpRight } from 'react-icons/tb';

const MAPBOX_TOKEN =
    import.meta.env.VITE_MAPBOX_TOKEN ||
    'pk.eyJ1IjoiYWxmb25zaW5pYmFuYW5pbmkiLCJhIjoiY21tOGV3NWhuMGg1bTJycTViMXZrenNhMSJ9.oSlfP2c3fB3UfgAidAr1aQ';

const ROUTE_SOURCE_ID = 'pivot-route-source';
const ROUTE_CASING_LAYER_ID = 'pivot-route-casing';
const ROUTE_LINE_LAYER_ID = 'pivot-route-line';

function getStoredUser() {
    try {
        const raw = localStorage.getItem('usuarioPivot');
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function isDarkThemeActive() {
    return document.documentElement.dataset.theme === 'dark';
}

function formatCoordinates(lat, lon) {
    const latDir = lat >= 0 ? 'N' : 'S';
    const lonDir = lon >= 0 ? 'E' : 'O';
    return `${Math.abs(lat).toFixed(4)}° ${latDir}  /  ${Math.abs(lon).toFixed(4)}° ${lonDir}`;
}

function formatDistance(meters) {
    if (!Number.isFinite(meters)) return '';
    if (meters < 1000) return `${Math.round(meters)} m`;
    return `${(meters / 1000).toFixed(1)} km`;
}

function formatDuration(seconds) {
    if (!Number.isFinite(seconds)) return '';
    const totalMinutes = Math.max(1, Math.round(seconds / 60));
    if (totalMinutes < 60) return `${totalMinutes} min`;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return minutes > 0 ? `${hours} h ${minutes} min` : `${hours} h`;
}

function extractImages(business) {
    if (!business) return [];
    const candidates = [];

    if (Array.isArray(business.imagenes)) {
        candidates.push(...business.imagenes);
    }
    if (business.imagen) {
        candidates.push(business.imagen);
    }
    if (business.imagen_secundaria) {
        candidates.push(business.imagen_secundaria);
    }

    return [...new Set(candidates.filter((src) => typeof src === 'string' && src.trim().length > 0))];
}

function createUserLocationElement() {
    const dot = document.createElement('div');
    dot.className = 'detail-user-location-pin';
    dot.title = 'Tu ubicación actual';
    return dot;
}

function removeRouteLayers(map) {
    if (!map) return;
    if (map.getLayer(ROUTE_LINE_LAYER_ID)) map.removeLayer(ROUTE_LINE_LAYER_ID);
    if (map.getLayer(ROUTE_CASING_LAYER_ID)) map.removeLayer(ROUTE_CASING_LAYER_ID);
    if (map.getSource(ROUTE_SOURCE_ID)) map.removeSource(ROUTE_SOURCE_ID);
}

// eslint-disable-next-line react/prop-types
function HeroStar({ filled }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill={filled ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
        >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    );
}

// eslint-disable-next-line react/prop-types
function HeartIcon({ filled }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill={filled ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
    );
}

/* eslint-disable react/prop-types */
function BusinessDetailLayout({
    eyebrow,
    notFoundTitle,
    getRatingInfo,
    getMetadata,
    getExtraNote,
}) {
    const { id } = useParams();
    const navigate = useNavigate();

    const [business, setBusiness] = useState(null);
    const [loading, setLoading] = useState(true);
    const [reviews, setReviews] = useState([]);
    const [isFavorite, setIsFavorite] = useState(false);
    const [isDark, setIsDark] = useState(isDarkThemeActive);
    const [usuario] = useState(getStoredUser);

    const [travelMode, setTravelMode] = useState('driving');
    const [userCoords, setUserCoords] = useState(null);
    const [routeInfo, setRouteInfo] = useState(null);
    const [routeLoading, setRouteLoading] = useState(false);
    const [showSteps, setShowSteps] = useState(false);

    const mapContainer = useRef(null);
    const mapInstance = useRef(null);
    const userMarkerRef = useRef(null);
    const routeAbortRef = useRef(null);
    const activeRouteRef = useRef(null);
    const activeUserCoordsRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        setRouteInfo(null);
        setUserCoords(null);
        setShowSteps(false);
    }, [id]);

    useEffect(() => {
        activeRouteRef.current = routeInfo;
    }, [routeInfo]);

    useEffect(() => {
        activeUserCoordsRef.current = userCoords;
    }, [userCoords]);

    useEffect(() => {
        const observer = new MutationObserver(() => {
            setIsDark(isDarkThemeActive());
        });
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-theme'],
        });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);

        fetch(apiUrl(`businesses/${encodeURIComponent(id)}`), { signal: controller.signal })
            .then((response) => response.json())
            .then((result) => {
                setBusiness(result.success ? result.data : null);
                setLoading(false);
            })
            .catch((error) => {
                if (error.name !== 'AbortError') {
                    console.error('Error al cargar detalle del negocio:', error);
                    setBusiness(null);
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, [id]);

    useEffect(() => {
        if (!usuario?.id_usuario || !id) {
            setIsFavorite(false);
            return undefined;
        }

        const controller = new AbortController();
        fetch(apiUrl(`users/${encodeURIComponent(usuario.id_usuario)}/favorites/ids`), {
            signal: controller.signal,
        })
            .then((response) => response.json())
            .then((ids) => {
                if (Array.isArray(ids)) {
                    setIsFavorite(ids.some((favId) => String(favId) === String(id)));
                }
            })
            .catch((error) => {
                if (error.name !== 'AbortError') {
                    console.error('Error al verificar favoritos:', error);
                }
            });

        return () => controller.abort();
    }, [usuario, id]);

    const lat = parseFloat(business?.ubicacion_lat);
    const lon = parseFloat(business?.ubicacion_lon);
    // 0,0 es el valor que guarda la base cuando no hay ubicación real
    const coordenadasVacias = lat === 0 && lon === 0;
    const hasCoords = Number.isFinite(lat) && Number.isFinite(lon) && !coordenadasVacias;

    const renderRouteOnMap = useCallback((map, routeGeometry, originCoords, darkTheme) => {
        if (!map || !routeGeometry?.coordinates?.length || !hasCoords) return;

        const feature = {
            type: 'Feature',
            properties: {},
            geometry: routeGeometry,
        };

        const applyLayers = () => {
            const existingSource = map.getSource(ROUTE_SOURCE_ID);
            if (existingSource) {
                existingSource.setData(feature);
            } else {
                map.addSource(ROUTE_SOURCE_ID, {
                    type: 'geojson',
                    data: feature,
                });

                map.addLayer({
                    id: ROUTE_CASING_LAYER_ID,
                    type: 'line',
                    source: ROUTE_SOURCE_ID,
                    layout: {
                        'line-join': 'round',
                        'line-cap': 'round',
                    },
                    paint: {
                        'line-color': darkTheme ? '#0d1110' : '#ffffff',
                        'line-width': 8,
                        'line-opacity': 0.85,
                    },
                });

                map.addLayer({
                    id: ROUTE_LINE_LAYER_ID,
                    type: 'line',
                    source: ROUTE_SOURCE_ID,
                    layout: {
                        'line-join': 'round',
                        'line-cap': 'round',
                    },
                    paint: {
                        'line-color': darkTheme ? '#97c5b4' : '#2d6a4f',
                        'line-width': 4.5,
                        'line-opacity': 0.95,
                    },
                });
            }

            if (originCoords) {
                if (userMarkerRef.current) {
                    userMarkerRef.current.setLngLat([originCoords.lon, originCoords.lat]);
                } else {
                    userMarkerRef.current = new mapboxgl.Marker({
                        element: createUserLocationElement(),
                    })
                        .setLngLat([originCoords.lon, originCoords.lat])
                        .setPopup(new mapboxgl.Popup({ offset: 16 }).setText('Tu ubicación'))
                        .addTo(map);
                }
            }

            const bounds = new mapboxgl.LngLatBounds();
            routeGeometry.coordinates.forEach((coord) => bounds.extend(coord));
            if (originCoords) bounds.extend([originCoords.lon, originCoords.lat]);
            bounds.extend([lon, lat]);

            map.fitBounds(bounds, {
                padding: 46,
                maxZoom: 15.5,
                duration: 650,
            });
        };

        if (map.isStyleLoaded()) {
            applyLayers();
        } else {
            map.once('load', applyLayers);
        }
    }, [hasCoords, lat, lon]);

    useEffect(() => {
        if (!hasCoords || !mapContainer.current) return undefined;

        mapboxgl.accessToken = MAPBOX_TOKEN;
        const mapStyle = isDark
            ? 'mapbox://styles/mapbox/dark-v11'
            : 'mapbox://styles/mapbox/streets-v12';

        const instance = new mapboxgl.Map({
            container: mapContainer.current,
            style: mapStyle,
            center: [lon, lat],
            zoom: 15,
        });

        new mapboxgl.Marker({ color: isDark ? '#f2b880' : '#d90429' })
            .setLngLat([lon, lat])
            .addTo(instance);

        mapInstance.current = instance;

        if (activeRouteRef.current?.geometry && activeUserCoordsRef.current) {
            renderRouteOnMap(
                instance,
                activeRouteRef.current.geometry,
                activeUserCoordsRef.current,
                isDark
            );
        }

        return () => {
            if (userMarkerRef.current) {
                userMarkerRef.current.remove();
                userMarkerRef.current = null;
            }
            instance.remove();
            mapInstance.current = null;
        };
    }, [hasCoords, lat, lon, isDark, renderRouteOnMap]);

    useEffect(() => () => {
        routeAbortRef.current?.abort();
    }, []);

    const fetchRoute = useCallback(async (origin, mode) => {
        if (!hasCoords) return;

        routeAbortRef.current?.abort();
        const controller = new AbortController();
        routeAbortRef.current = controller;

        setRouteLoading(true);
        try {
            const url =
                `https://api.mapbox.com/directions/v5/mapbox/${mode}/` +
                `${origin.lon},${origin.lat};${lon},${lat}` +
                `?geometries=geojson&overview=full&steps=true&language=es&access_token=${encodeURIComponent(MAPBOX_TOKEN)}`;

            const response = await fetch(url, { signal: controller.signal });
            if (!response.ok) {
                throw new Error(`Error ${response.status} al calcular la ruta.`);
            }

            const data = await response.json();
            const route = data.routes?.[0];
            if (!route?.geometry) {
                throw new Error('No se encontró una ruta disponible hacia este lugar.');
            }

            const steps = (route.legs?.[0]?.steps || [])
                .map((step) => ({
                    instruction: step.maneuver?.instruction || '',
                    distance: step.distance,
                }))
                .filter((step) => step.instruction);

            const nextRoute = {
                mode,
                distance: route.distance,
                duration: route.duration,
                geometry: route.geometry,
                steps,
            };

            setRouteInfo(nextRoute);
            renderRouteOnMap(mapInstance.current, nextRoute.geometry, origin, isDark);
        } catch (error) {
            if (error.name !== 'AbortError') {
                console.error('Error al trazar ruta:', error);
                toast.error(error.message || 'No se pudo calcular la ruta al lugar.');
            }
        } finally {
            if (!controller.signal.aborted) {
                setRouteLoading(false);
            }
        }
    }, [hasCoords, isDark, lat, lon, renderRouteOnMap]);

    const requestRouteFromCurrentLocation = (modeToUse = travelMode) => {
        if (!hasCoords) return;

        if (!('geolocation' in navigator)) {
            toast.error('Tu navegador no soporta geolocalización.');
            return;
        }

        setRouteLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const origin = {
                    lat: position.coords.latitude,
                    lon: position.coords.longitude,
                };
                setUserCoords(origin);
                fetchRoute(origin, modeToUse);
            },
            (geoError) => {
                setRouteLoading(false);
                if (geoError.code === geoError.PERMISSION_DENIED) {
                    toast.error('Activa el permiso de ubicación para trazar la ruta desde tu posición.');
                } else if (geoError.code === geoError.TIMEOUT) {
                    toast.error('Se agotó el tiempo al obtener tu ubicación. Intenta de nuevo.');
                } else {
                    toast.error('No se pudo obtener tu ubicación actual.');
                }
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
        );
    };

    const handleModeChange = (nextMode) => {
        if (nextMode === travelMode) return;
        setTravelMode(nextMode);
        if (userCoords) {
            fetchRoute(userCoords, nextMode);
        }
    };

    const handleClearRoute = () => {
        routeAbortRef.current?.abort();
        setRouteLoading(false);
        setRouteInfo(null);
        setShowSteps(false);

        if (userMarkerRef.current) {
            userMarkerRef.current.remove();
            userMarkerRef.current = null;
        }

        const map = mapInstance.current;
        if (map) {
            removeRouteLayers(map);
            map.flyTo({ center: [lon, lat], zoom: 15, duration: 500 });
        }
    };

    const handleGoBack = () => {
        if (window.history.state?.idx > 0) {
            navigate(-1);
        } else {
            navigate('/');
        }
    };

    const handleToggleFavorite = () => {
        if (!usuario?.id_usuario) {
            toast.error('Inicia sesión para guardar lugares en favoritos.');
            return;
        }

        const previous = isFavorite;
        setIsFavorite(!previous);

        fetch(
            apiUrl(`users/${encodeURIComponent(usuario.id_usuario)}/favorites/${encodeURIComponent(id)}`),
            { method: previous ? 'DELETE' : 'PUT' }
        )
            .then((res) => res.json())
            .then((data) => {
                if (!data.success) {
                    throw new Error(data.error || 'No se pudo actualizar el favorito.');
                }
                toast.success(
                    previous
                        ? 'Lugar eliminado de tus favoritos.'
                        : 'Lugar guardado en tus favoritos.'
                );
            })
            .catch((error) => {
                console.error('Error al actualizar favorito:', error);
                setIsFavorite(previous);
                toast.error('No se pudo actualizar tu lista de favoritos.');
            });
    };

    const handleReviewsChange = useCallback((updatedReviews) => {
        setReviews(updatedReviews);
    }, []);

    const images = useMemo(() => extractImages(business), [business]);

    if (loading) {
        return (
            <div className="detalle-container" aria-busy="true" aria-label="Cargando detalle">
                <div className="detail-skeleton detail-skeleton-back" />
                <div className="detail-skeleton detail-skeleton-title" />
                <div className="detail-skeleton detail-skeleton-hero" />
                <div className="detail-bento-grid">
                    <div className="detail-bento-left">
                        <div className="detail-skeleton detail-skeleton-card" />
                        <div className="detail-skeleton detail-skeleton-card" />
                    </div>
                    <div className="detail-bento-right">
                        <div className="detail-skeleton detail-skeleton-map" />
                    </div>
                </div>
            </div>
        );
    }

    if (!business) {
        return (
            <div className="detalle-container">
                <div className="detail-card detail-empty-state">
                    <h2>{notFoundTitle}</h2>
                    <p>Es posible que este establecimiento ya no esté disponible o el enlace sea incorrecto.</p>
                    <Link to="/" className="detail-primary-btn">
                        Regresar al inicio
                    </Link>
                </div>
            </div>
        );
    }

    const displayName = business.nombre || business.nombre_negocio || 'Lugar en PIVOT';
    const metadataItems = getMetadata ? getMetadata(business).filter((item) => item && item.value) : [];
    const extraNote = getExtraNote ? getExtraNote(business) : null;
    const ratingInfo = getRatingInfo ? getRatingInfo(business, reviews) : null;
    const starCount = Math.max(0, Math.min(5, Math.round(ratingInfo?.stars || 0)));

    const googleMapsRouteUrl = hasCoords
        ? `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}${
            userCoords ? `&origin=${userCoords.lat},${userCoords.lon}` : ''
        }&travelmode=${travelMode === 'walking' ? 'walking' : 'driving'}`
        : '#';

    return (
        <div className="detalle-container">
            <button type="button" className="btn-regresar" onClick={handleGoBack}>
                <span aria-hidden="true">←</span>
                <span>Regresar</span>
            </button>

            <header className="detail-hero-header">
                <div className="detail-hero-heading">
                    <p className="detail-eyebrow">{eyebrow}</p>
                    <h1 className="detalle-titulo">{displayName}</h1>

                    {ratingInfo && (
                        <div className="detail-rating-summary">
                            {starCount > 0 && (
                                <span
                                    className="detail-hero-stars"
                                    aria-label={`${starCount} de 5 estrellas`}
                                >
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <HeroStar key={star} filled={star <= starCount} />
                                    ))}
                                </span>
                            )}
                            {ratingInfo.score && (
                                <span className="detail-rating-score">{ratingInfo.score}</span>
                            )}
                            {ratingInfo.label && (
                                <span className="detail-rating-tag">
                                    {(starCount > 0 || ratingInfo.score) ? '· ' : ''}
                                    {ratingInfo.label}
                                </span>
                            )}
                        </div>
                    )}
                </div>

                <button
                    type="button"
                    className={`detail-fav-btn${isFavorite ? ' is-favorite' : ''}`}
                    onClick={handleToggleFavorite}
                    aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                    aria-pressed={isFavorite}
                    title={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                >
                    <HeartIcon filled={isFavorite} />
                </button>
            </header>

            {images.length > 0 && (
                <section
                    className={`detail-gallery ${images.length > 1 ? 'is-multi' : 'is-single'}`}
                    aria-label="Galería de imágenes"
                >
                    {images.slice(0, 2).map((src, index) => (
                        <DetailImage
                            key={`${src}-${index}`}
                            src={src}
                            alt={index === 0 ? displayName : `${displayName} vista ${index + 1}`}
                        />
                    ))}
                </section>
            )}

            <div className="detail-bento-grid">
                <div className="detail-bento-left">
                    <section className="detail-card detail-about-card" aria-label="Sobre el lugar">
                        <h2 className="detail-card-title">Sobre el lugar</h2>
                        <p className="detail-description">
                            {business.descripcion || 'Sin descripción disponible por el momento.'}
                        </p>

                        {extraNote && (
                            <div className="detail-extra-note">
                                <span className="detail-extra-note-label">{extraNote.label}</span>
                                <p>{extraNote.text}</p>
                            </div>
                        )}

                        {metadataItems.length > 0 && (
                            <dl className="detail-meta-grid">
                                {metadataItems.map((item) => (
                                    <div className="detail-meta-item" key={item.label}>
                                        <dt>{item.label}</dt>
                                        <dd>{item.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                    </section>

                    <Amenidades
                        amenidades={business.amenidades}
                        otrasAmenidades={business.otras_amenidades}
                    />

                    <BusinessReviews businessId={id} onReviewsChange={handleReviewsChange} />
                </div>

                <aside className="detail-bento-right">
                    <section className="detail-card detail-map-card" aria-label="Dónde está">
                        <div className="detail-map-header">
                            <div>
                                <h2 className="detail-card-title">Dónde está</h2>
                                {hasCoords && (
                                    <p className="detail-coords">{formatCoordinates(lat, lon)}</p>
                                )}
                            </div>

                            {hasCoords && (
                                <div className="detail-mode-switch" role="group" aria-label="Modo de transporte">
                                    <button
                                        type="button"
                                        className={`detail-mode-btn${travelMode === 'driving' ? ' is-active' : ''}`}
                                        onClick={() => handleModeChange('driving')}
                                        disabled={routeLoading}
                                    >
                                        Auto
                                    </button>
                                    <button
                                        type="button"
                                        className={`detail-mode-btn${travelMode === 'walking' ? ' is-active' : ''}`}
                                        onClick={() => handleModeChange('walking')}
                                        disabled={routeLoading}
                                    >
                                        A pie
                                    </button>
                                </div>
                            )}
                        </div>

                        {hasCoords ? (
                            <>
                                <div className={`detalle-map-wrapper${routeInfo ? ' has-route' : ''}`}>
                                    <div ref={mapContainer} className="detail-mapbox-canvas" />
                                </div>

                                {routeInfo ? (
                                    <div className="detail-route-summary">
                                        <div className="detail-route-metrics">
                                            <span className="detail-route-duration">
                                                {formatDuration(routeInfo.duration)}
                                            </span>
                                            <span className="detail-route-distance">
                                                {formatDistance(routeInfo.distance)} ·{' '}
                                                {routeInfo.mode === 'walking' ? 'A pie' : 'En auto'}
                                            </span>
                                        </div>

                                        <div className="detail-route-summary-actions">
                                            {routeInfo.steps.length > 0 && (
                                                <button
                                                    type="button"
                                                    className="detail-route-steps-toggle"
                                                    onClick={() => setShowSteps((prev) => !prev)}
                                                    aria-expanded={showSteps}
                                                >
                                                    {showSteps ? 'Ocultar pasos' : `Indicaciones (${routeInfo.steps.length})`}
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                className="detail-route-clear-btn"
                                                onClick={handleClearRoute}
                                                aria-label="Limpiar ruta"
                                            >
                                                Limpiar
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="detail-map-caption">
                                        Ubicación de referencia · Xicotepec de Juárez
                                    </p>
                                )}

                                {routeInfo && showSteps && routeInfo.steps.length > 0 && (
                                    <ol className="detail-route-steps">
                                        {routeInfo.steps.map((step, index) => (
                                            <li key={`${index}-${step.instruction}`}>
                                                <span className="detail-step-text">{step.instruction}</span>
                                                <span className="detail-step-dist">
                                                    {formatDistance(step.distance)}
                                                </span>
                                            </li>
                                        ))}
                                    </ol>
                                )}

                                <div className="detail-map-actions">
                                    <button
                                        type="button"
                                        className="detail-primary-btn detail-route-btn"
                                        onClick={() => requestRouteFromCurrentLocation(travelMode)}
                                        disabled={routeLoading}
                                    >
                                        {routeLoading
                                            ? 'Calculando ruta...'
                                            : routeInfo
                                                ? 'Actualizar ruta'
                                                : 'Cómo llegar'}
                                    </button>

                                    <a
                                        href={googleMapsRouteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="detail-secondary-btn"
                                    >
                                        <span>Google Maps</span>
                                        <TbArrowUpRight aria-hidden="true" />
                                    </a>
                                </div>
                            </>
                        ) : (
                            <div className="detalle-map-placeholder">
                                Ubicación no disponible por el momento.
                            </div>
                        )}
                    </section>
                </aside>
            </div>

            <footer className="detail-bottom-strip">
                <span>PIVOT / GUÍA LOCAL</span>
                <span>Xicotepec de Juárez, Puebla</span>
            </footer>
        </div>
    );
}

export default BusinessDetailLayout;
