import './amenidades.css';
import { TbPaw, TbParking, TbSparkles, TbSwimming, TbWifi } from 'react-icons/tb';

const iconosAmenidades = {
    wifi: TbWifi,
    waves: TbSwimming,
    paw: TbPaw,
    car: TbParking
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
                {amenidades.map(amenidad => {
                    const Icon = iconosAmenidades[amenidad.icono] || TbSparkles;
                    return (
                        <span className="business-amenity" key={amenidad.id}>
                            <Icon size={16} aria-hidden="true" />
                            {amenidad.nombre}
                        </span>
                    );
                })}
                {amenidadesExtra.map((nombre, index) => (
                    <span className="business-amenity business-amenity-custom" key={`${nombre}-${index}`}>
                        <TbSparkles size={16} aria-hidden="true" />
                        {nombre}
                    </span>
                ))}
            </div>
        </section>
    );
}

export default Amenidades;
