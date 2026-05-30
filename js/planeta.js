const urlParams = new URLSearchParams(window.location.search);
const planetId = urlParams.get('id');

const planetTarget = document.getElementById('planet-detail-target');
const residentsContainer = document.getElementById('residents-container');

async function loadPlanetDetails() {
    if (!planetId) {
        planetTarget.innerHTML = `<p style="color: var(--text-muted);">No se especificó un ID de planeta válido.</p>`;
        return;
    }

    try {
        const response = await fetch(`https://dragonball-api.com/api/planets/${planetId}`);
        const planet = await response.json();

        // Controlamos si está destruido o activo para pintar el estado según la API
        const statusText = planet.isDestroyed ? "Planeta destruido" : "Planeta activo";
        const statusColor = planet.isDestroyed ? "#ef4444" : "#10b981";

        // Estructura informativa del planeta
        planetTarget.innerHTML = `
            <div class="planet-layout">
                <div class="planet-img-container">
                    <img src="${planet.image}" alt="${planet.name}">
                </div>
                <div class="planet-info">
                    <h2 style="font-size: 2.5rem; margin-bottom: 5px;">${planet.name}</h2>
                    <p style="color: ${statusColor}; font-weight: bold; font-size: 0.9rem; margin-bottom: 15px;">${statusText}</p>
                    <p style="line-height: 1.6; color: #e2e8f0; font-size: 0.95rem;">${planet.description}</p>
                </div>
            </div>
        `;

        // Renderizado de personajes oriundos
        residentsContainer.innerHTML = '';
        if (planet.characters && planet.characters.length > 0) {
            planet.characters.forEach(char => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <img src="${char.image}" alt="${char.name}">
                    <div class="card-body">
                        <h3>${char.name}</h3>
                        <p><span>Raza:</span> ${char.race || 'Desconocida'}</p>
                        <p><span>Ki:</span> ${char.ki}</p>
                        <a href="personaje.html?id=${char.id}" class="btn-yellow">Ver detalle</a>
                    </div>
                `;
                residentsContainer.appendChild(card);
            });
        } else {
            residentsContainer.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center;">No hay personajes registrados oriundos de este planeta.</p>`;
        }

    } catch (error) {
        console.error("Error al resolver los detalles del planeta:", error);
    }
}

loadPlanetDetails();