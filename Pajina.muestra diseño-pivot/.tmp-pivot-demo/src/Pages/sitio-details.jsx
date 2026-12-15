import BusinessDetailLayout from './BusinessDetailLayout';

function getSitioRatingInfo(sitio, reviews) {
    const difficultyLabel = sitio.dificultad ? `Dificultad ${sitio.dificultad} · Selección PIVOT` : 'Selección PIVOT';

    if (reviews.length > 0) {
        const avg = reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length;
        const countLabel = reviews.length === 1 ? '1 reseña' : `${reviews.length} reseñas`;
        return {
            stars: avg,
            score: avg.toFixed(1),
            label: `${countLabel} · ${difficultyLabel}`,
        };
    }

    return {
        stars: 0,
        score: null,
        label: `Aún sin reseñas · ${difficultyLabel}`,
    };
}

function getSitioMetadata(sitio) {
    const is24h = sitio.sitio_24_horas === 1 || sitio.sitio_24_horas === true;
    const costo = Number(sitio.costo_acceso) > 0
        ? `$${sitio.costo_acceso} MXN`
        : 'Entrada libre';

    const items = [
        { label: 'Costo de acceso', value: costo },
        { label: 'Dificultad', value: sitio.dificultad || 'General' },
    ];

    if (is24h) {
        items.push({ label: 'Horario', value: 'Abierto 24 horas' });
    }

    return items;
}

function getSitioExtraNote(sitio) {
    if (!sitio.recomendaciones) return null;
    return {
        label: 'Recomendaciones',
        text: sitio.recomendaciones,
    };
}

function SitioDetails() {
    return (
        <BusinessDetailLayout
            eyebrow="Puntos turísticos / Xicotepec de Juárez"
            notFoundTitle="No encontramos este sitio turístico"
            getRatingInfo={getSitioRatingInfo}
            getMetadata={getSitioMetadata}
            getExtraNote={getSitioExtraNote}
        />
    );
}

export default SitioDetails;
