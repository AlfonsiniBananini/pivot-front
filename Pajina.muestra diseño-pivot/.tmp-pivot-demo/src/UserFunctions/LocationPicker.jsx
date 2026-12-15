import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// eslint-disable-next-line react/prop-types
function LocationPicker({ latitud, longitud, onChange }) {
    const mapContainer = useRef(null);
    const map = useRef(null);
    const marker = useRef(null);
    const [abierto, setAbierto] = useState(false);

    useEffect(() => {
        if (!abierto || !mapContainer.current) return;

        mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

        const lng = longitud !== '' ? Number(longitud) : -97.9548;
        const lat = latitud !== '' ? Number(latitud) : 20.2796;
        const tieneCoordenadas = Number.isFinite(lng) && Number.isFinite(lat);
        const centro = tieneCoordenadas ? [lng, lat] : [-97.9548, 20.2796];

        map.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/streets-v12',
            center: centro,
            zoom: tieneCoordenadas ? 15 : 13
        });

        marker.current = new mapboxgl.Marker({ color: '#2d6a4f', draggable: true })
            .setLngLat(centro)
            .addTo(map.current);

        const guardarUbicacion = (lngLat) => {
            onChange({
                latitud: Number(lngLat.lat.toFixed(7)).toString(),
                longitud: Number(lngLat.lng.toFixed(7)).toString()
            });
        };

        map.current.on('click', ({ lngLat }) => {
            marker.current.setLngLat(lngLat);
            guardarUbicacion(lngLat);
        });

        marker.current.on('dragend', () => guardarUbicacion(marker.current.getLngLat()));

        return () => {
            map.current?.remove();
            map.current = null;
            marker.current = null;
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [abierto]);

    return (
        <div className="location-picker">
            <button
                type="button"
                className="location-picker-toggle"
                onClick={() => setAbierto(actual => !actual)}
            >
                {abierto ? 'Ocultar mapa' : latitud && longitud ? 'Cambiar ubicación en el mapa' : 'Elegir ubicación en el mapa'}
            </button>

            {abierto && (
                <div className="location-picker-map-wrap">
                    <div ref={mapContainer} className="location-picker-map" />
                    <small>Toca el mapa o arrastra el marcador para elegir la ubicación.</small>
                </div>
            )}
        </div>
    );
}

export default LocationPicker;
