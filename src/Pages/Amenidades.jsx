import './amenidades.css';

const iconosAmenidades = {
    wifi: '📶',
    waves: '🏊',
    paw: '🐾',
    car: '🅿️'
};

// eslint-disable-next-line react/prop-types
function Amenidades({ amenidades = [], otrasAmenidades = '' }) {
    const amenidadesExtra = typeof otrasAmenidades === 'string'
        ? otrasAmenidades.split(',').map(nombre => nombre.trim()).filter(Boolean)
        : [];
    const tieneAmenidades = amenidades.length > 0 || amenidadesExtra.length > 0;

    if (!tieneAmenidades) return null;

    return (
        <section className="business-amenities" aria-label="Amenidades">
            <h2>Amenidades</h2>
            <div className="business-amenities-list">
                {amenidades.map(amenidad => (
                    <span className="business-amenity" key={amenidad.id}>
                        <span aria-hidden="true">{iconosAmenidades[amenidad.icono] || '✨'}</span>
                        {amenidad.nombre}
                    </span>
                ))}
                {amenidadesExtra.map((nombre, index) => (
                    <span className="business-amenity business-amenity-custom" key={`${nombre}-${index}`}>
                        <span aria-hidden="true">✨</span>
                        {nombre}
                    </span>
                ))}
            </div>
        </section>
    );
}

export default Amenidades;
