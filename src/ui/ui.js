export function showPokemon(pokemon) {
    if (!pokemon) return;

    // Datos básicos
    const img = document.getElementById("pokemon-img");
    img.src = pokemon.sprite;
    document.getElementById("pokemon-name").textContent = capitalize(pokemon.name);
    document.getElementById("pokemon-id").textContent = "#" + pokemon.id.toString().padStart(3, "0");

    // Tipos
    const typesContainer = document.querySelector(".types");
    typesContainer.innerHTML = "";
    pokemon.types.forEach(t => {
        const span = document.createElement("span");
        span.classList.add("type", t);
        span.textContent = capitalize(t);
        typesContainer.appendChild(span);
    });

    // Al hacer clic en la imagen se abre el modal
    img.onclick = () => showModal(pokemon);
}

export function showModal(pokemon) {
    const modal = document.getElementById("pokemon-modal");
    modal.classList.remove("hidden"); // mostrar modal

    // Datos del modal
    document.getElementById("modal-name").textContent = capitalize(pokemon.name);
    document.getElementById("modal-id").textContent = "#" + pokemon.id.toString().padStart(3, "0");
    document.getElementById("modal-img").src = pokemon.sprite;
    document.getElementById("modal-height").textContent = pokemon.height / 10; // decímetros → metros
    document.getElementById("modal-weight").textContent = pokemon.weight / 10; // hectogramos → kg
    document.getElementById("modal-abilities").textContent = pokemon.abilities.map(capitalize).join(", ");

    // Estadísticas dinámicas
    const statsDiv = document.getElementById("modal-stats");
    statsDiv.innerHTML = "<p><strong>Estadísticas</strong></p>";
    pokemon.stats.forEach(s => {
        const statValue = s.base;
        const statName = capitalize(s.stat);
        const statPercent = Math.min(100, (statValue / 100) * 100); // Ajusta el máximo de stats
        const p = document.createElement("p");
        p.innerHTML = `
      ${statName}
      <span class="stat-bar">
        <span class="stat-bar-fill" style="width:${statPercent}%;"></span>
      </span>
      <span>${statValue}</span>
    `;
        statsDiv.appendChild(p);
    });

    // Cerrar modal al dar clic en la X
    const closeBtn = document.getElementById("close-modal");
    closeBtn.onclick = () => modal.classList.add("hidden");

    // Cerrar modal al hacer clic fuera del contenido
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.classList.add("hidden");
        }
    };
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}