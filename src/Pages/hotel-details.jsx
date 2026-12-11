import BusinessDetailLayout from './BusinessDetailLayout';

function formatTime(value) {
    return typeof value === 'string' && value.length >= 5 ? value.substring(0, 5) : value;
}

function getHotelRatingInfo(hotel, reviews) {
    if (reviews.length > 0) {
        const avg = reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length;
        const countLabel = reviews.length === 1 ? '1 reseña' : `${reviews.length} reseñas`;
        return {
            stars: avg,
            score: avg.toFixed(1),
            label: `${countLabel} · Selección PIVOT`,
        };
    }

    const stars = Number(hotel.estrellas) || 0;
    return {
        stars,
        score: stars > 0 ? stars.toFixed(1) : null,
        label: 'Selección PIVOT',
    };
}

function getHotelMetadata(hotel) {
    const is24h = hotel.hotel_24_horas === 1 || hotel.hotel_24_horas === true;
    const price = hotel.precio_por_noche != null && hotel.precio_por_noche !== ''
        ? `$${hotel.precio_por_noche} MXN / noche`
        : 'Consultar tarifa';

    const items = [
        { label: 'Precios', value: price },
        {
            label: 'Check-in',
            value: is24h
                ? 'Recepción 24 horas'
                : (formatTime(hotel.hora_check_in) || 'Por confirmar'),
        },
    ];

    if (!is24h && hotel.hora_check_out) {
        items.push({ label: 'Check-out', value: formatTime(hotel.hora_check_out) });
    }

    return items;
}

function HotelDetails() {
    return (
        <BusinessDetailLayout
            eyebrow="Hoteles / Xicotepec de Juárez"
            notFoundTitle="No encontramos este hotel"
            getRatingInfo={getHotelRatingInfo}
            getMetadata={getHotelMetadata}
        />
    );
}

export default HotelDetails;
