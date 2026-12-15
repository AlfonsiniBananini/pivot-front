import { useRef, useEffect } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css';
import './App.css'


function App() {
  const mapRef = useRef()
  const mapContainerRef = useRef()
  const mapboxToken = import.meta.env.VITE_MAPBOX_TOKEN

  useEffect(() => {
    if (!mapboxToken) return

    mapboxgl.accessToken = mapboxToken;

    const getMapStyle = () => document.documentElement.dataset.theme === 'dark'
      ? 'mapbox://styles/mapbox/dark-v11'
      : 'mapbox://styles/mapbox/streets-v12';

    let currentStyle = getMapStyle();
    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: currentStyle,
      center: [-97.96117, 20.2761],
      zoom: 13.6
    });
    mapRef.current = map;

    const themeObserver = new MutationObserver(() => {
      const style = getMapStyle();
      if (style !== currentStyle) {
        currentStyle = style;
        map.setStyle(style);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    return () => {
      themeObserver.disconnect();
      map.remove();
      mapRef.current = null;
    }
  }, [mapboxToken])

  return (
    <>
      <section className="map-section-wrapper">
        {mapboxToken
          ? <div id='map-container' ref={mapContainerRef} />
          : <p className="map-unavailable" role="status">El mapa interactivo estará disponible cuando se configure el token de Mapbox.</p>}
      </section>

    </>
  )
}

export default App