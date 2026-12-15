import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import './Suscription.css';
import { TbArrowLeft, TbAward, TbBuildingStore, TbChartBar, TbCheck, TbCreditCard, TbCrown, TbHeadphones, TbPhoto, TbRocket, TbX } from 'react-icons/tb';

function Suscription() {
    
    const manejarPago = () => {
        toast(
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <TbCreditCard aria-hidden="true" />
                El módulo de pagos estará disponible próximamente.
            </span>
        );
    };

    return (
        <div className="suscription-wrapper">
            <div className="top-bar-left">
                <Link to="/" className="btn-regresar-suscripcion"><TbArrowLeft aria-hidden="true" /> Regresar al inicio</Link>
            </div>

            <div className="suscription-header">
                <h1 className="suscription-title">Impulsa tu Negocio en Pivot</h1>
                <p className="suscription-subtitle">
                    Llega a miles de turistas y destaca sobre la competencia. Elige el plan que mejor se adapte al crecimiento de tu lugar.
                </p>
            </div>

            <div className="planes-grid">
                
                <div className="plan-card">
                    <h2 className="plan-name">Estándar</h2>
                    <div className="plan-price">$0 <span>/ mes</span></div>
                    
                    <ul className="plan-features">
                        <li><TbCheck aria-hidden="true" /> Perfil básico de tu negocio</li>
                        <li><TbCheck aria-hidden="true" /> Aparecer en el catálogo general</li>
                        <li><TbCheck aria-hidden="true" /> Recibir reseñas de turistas</li>
                        <li><TbX aria-hidden="true" /> Sin destacar en búsquedas</li>
                        <li><TbX aria-hidden="true" /> Límite de 3 fotos por lugar</li>
                        <li><TbX aria-hidden="true" /> Límite de 1 lugar para publicar</li>
                    </ul>
                    
                    <button className="btn-plan btn-basico" disabled>
                        Plan Actual
                    </button>
                </div>

                <div className="plan-card premium">
                    <div className="premium-badge"><TbCrown aria-hidden="true" /> Más Popular</div>
                    <h2 className="plan-name">Premium</h2>
                    <div className="plan-price">$299 <span>/ mes</span></div>
                    
                    <ul className="plan-features">
                        <li><TbAward aria-hidden="true" /> <strong>Insignia de Negocio Verificado</strong></li>
                        <li><TbRocket aria-hidden="true" /> Posicionamiento #1 en búsquedas locales</li>
                        <li><TbPhoto aria-hidden="true" /> Galería de fotos ilimitada</li>
                        <li><TbChartBar aria-hidden="true" /> Estadísticas de visitas a tu perfil</li>
                        <li><TbHeadphones aria-hidden="true" /> Soporte prioritario 24/7</li>
                        <li><TbBuildingStore aria-hidden="true" /> Sin límite de lugares publicados</li>
                    </ul>
                    
                    <button className="btn-plan btn-premium" onClick={manejarPago}>
                        Adquirir Premium
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Suscription;