const container = document.getElementById('characters-container');
const searchInput = document.getElementById('search-input');
const raceSelect = document.getElementById('race-select');

let allCharacters = [];

async function fetchCharacters() {
    try {
        // Pedimos un límite alto (50) para traer la lista y poder usar bien los filtros instalados
        const response = await fetch('https://dragonball-api.com/api/characters?limit=50');
        const data = await response.json();
        allCharacters = data.items || data;
        renderCharacters(allCharacters);
    } catch (error) {
        console.error("Error al conectar con la API de personajes:", error);
    }
}

function renderCharacters(characters) {
    container.innerHTML = '';
    
    if(characters.length === 0) {
        container.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center;">No se encontraron personajes coincidentes.</p>`;
        return;
    }

    characters.forEach(char => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${char.image}" alt="${char.name}">
            <div class="card-body">
                <h3>${char.name}</h3>
                <p><span>Raza:</span> ${char.race}</p>
                <p><span>Género:</span> ${char.gender}</p>
                <p><span>Base KI:</span> ${char.ki}</p>
                <p><span>Total KI:</span> ${char.maxKi}</p>
                <a href="html/personaje.html?id=${char.id}" class="btn-yellow">Ver detalle</a>
            </div>
        `;
        container.appendChild(card);
    });
}

function filterCharacters() {
    const query = searchInput.value.toLowerCase();
    const selectedRace = raceSelect.value;

    const filtered = allCharacters.filter(char => {
        const matchesName = char.name.toLowerCase().includes(query);
        const matchesRace = selectedRace === 'Todos' || char.race === selectedRace;
        return matchesName && matchesRace;
    });

    renderCharacters(filtered);
}

searchInput.addEventListener('input', filterCharacters);
raceSelect.addEventListener('change', filterCharacters);

fetchCharacters();