import { useRef, useEffect } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css';
import './App.css'
import { Link } from 'react-router-dom';
import { catalogoSQL } from './mockCatalog.mjs';


function App() {
  const mapRef = useRef()
  const mapContainerRef = useRef()
  const token = import.meta.env.VITE_MAPBOX_TOKEN;
  const latitudes = catalogoSQL.map(place => Number(place.lat)).filter(Number.isFinite);
  const longitudes = catalogoSQL.map(place => Number(place.lon)).filter(Number.isFinite);
  const minLat = Math.min(...latitudes), maxLat = Math.max(...latitudes);
  const minLon = Math.min(...longitudes), maxLon = Math.max(...longitudes);

  useEffect(() => {
    if (!token || !mapContainerRef.current) return undefined;
    mapboxgl.accessToken = token;

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      center: [-97.96117, 20.2761],
      zoom: 13.6
    });

    return () => {
      mapRef.current.remove()
    }
  }, [token])

  return (
    <>
      <section className="map-section-wrapper">
        {token ? <div id='map-container' ref={mapContainerRef} /> : (
          <div id="map-container" className="pivot-demo-map">
            <div className="pivot-demo-map-heading">Lugares aprobados en Xicotepec · selecciona un marcador</div>
            {catalogoSQL.map(place => <Link key={place.id} to={`/${place.categoryId === 1 ? 'hotel' : place.categoryId === 2 ? 'restaurante' : 'sitio'}/${place.id}`} className="pivot-demo-map-pin" style={{ left: `${8 + ((place.lon - minLon) / (maxLon - minLon || 1)) * 84}%`, top: `${14 + (1 - (place.lat - minLat) / (maxLat - minLat || 1)) * 70}%` }} title={place.name}>●<span>{place.name}</span></Link>)}
          </div>
        )}
      </section>

    </>
  )
}

export default App
