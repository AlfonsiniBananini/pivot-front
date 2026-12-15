import BusinessDetailLayout from './BusinessDetailLayout';

function formatTime(value) {
    return typeof value === 'string' && value.length >= 5 ? value.substring(0, 5) : '--:--';
}

function getRestaurantRatingInfo(restaurante, reviews) {
    const cuisineLabel = restaurante.tipo_comida ? `${restaurante.tipo_comida} · Selección PIVOT` : 'Selección PIVOT';

    if (reviews.length > 0) {
        const avg = reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length;
        const countLabel = reviews.length === 1 ? '1 reseña' : `${reviews.length} reseñas`;
        return {
            stars: avg,
            score: avg.toFixed(1),
            label: `${countLabel} · ${cuisineLabel}`,
        };
    }

    return {
        stars: 0,
        score: null,
        label: `Aún sin reseñas · ${cuisineLabel}`,
    };
}

function getRestaurantMetadata(restaurante) {
    const is24h = restaurante.abierto_24_horas === 1 || restaurante.abierto_24_horas === true;
    const horario = is24h
        ? 'Abierto 24 horas'
        : `${formatTime(restaurante.horario_apertura)} – ${formatTime(restaurante.horario_cierre)}`;

    return [
        { label: 'Horario', value: horario },
        { label: 'Tipo de comida', value: restaurante.tipo_comida || 'Cocina local' },
        {
            label: 'Servicio a domicilio',
            value: restaurante.servicio_domicilio == 1 ? 'Disponible' : 'Solo en sucursal',
        },
    ];
}

function RestauranteDetails() {
    return (
        <BusinessDetailLayout
            eyebrow="Restaurantes / Xicotepec de Juárez"
            notFoundTitle="No encontramos este restaurante"
            getRatingInfo={getRestaurantRatingInfo}
            getMetadata={getRestaurantMetadata}
        />
    );
}

export default RestauranteDetails;
