const urlParams = new URLSearchParams(window.location.search);
const characterId = urlParams.get('id');

const detailTarget = document.getElementById('character-detail-target');
const transformationsContainer = document.getElementById('transformations-container');

async function loadCharacterDetails() {
    if (!characterId) {
        detailTarget.innerHTML = `<p style="color: var(--text-muted);">No se especificó un ID de personaje válido.</p>`;
        return;
    }

    try {
        const response = await fetch(`https://dragonball-api.com/api/characters/${characterId}`);
        const char = await response.json();

        // Estructura de presentación detallada
        detailTarget.innerHTML = `
            <div class="detail-layout">
                <div class="detail-img-container">
                    <img src="${char.image}" alt="${char.name}">
                </div>
                <div class="detail-info">
                    <h2 style="font-size: 2.5rem;">${char.name}</h2>
                    <p style="color: var(--text-muted); margin-bottom: 15px;">${char.race} - ${char.gender} - ${char.affiliation}</p>
                    
                    <div class="ki-badges">
                        <div class="badge"><span>Base Ki</span><strong>${char.ki}</strong></div>
                        <div class="badge"><span>Max Ki</span><strong>${char.maxKi}</strong></div>
                        <div class="badge"><span>ID</span><strong style="color: var(--accent-yellow)">${char.id}</strong></div>
                    </div>

                    <p style="line-height: 1.6; font-size: 0.95rem; color: #e2e8f0; margin-bottom: 10px;">${char.description}</p>
                    
                    <a href="planeta.html?id=${char.originPlanet.id}" class="btn-blue">Ver planeta: ${char.originPlanet.name}</a>
                </div>
            </div>
        `;

        // Renderizado dinámico de las transformaciones
        transformationsContainer.innerHTML = '';
        if (char.transformations && char.transformations.length > 0) {
            char.transformations.forEach(trans => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <img src="${trans.image}" alt="${trans.name}">
                    <div class="card-body">
                        <h3>${trans.name}</h3>
                        <p><span>Ki:</span> ${trans.ki}</p>
                    </div>
                `;
                transformationsContainer.appendChild(card);
            });
        } else {
            transformationsContainer.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1;">Este personaje no posee transformaciones registradas en la base de datos.</p>`;
        }

    } catch (error) {
        console.error("Error al resolver los detalles específicos:", error);
    }
}

loadCharacterDetails();