import { fetchPokemon } from "./services/api.js";
import { showPokemon } from "./ui/ui.js";

let current = 1; // Pokémon inicial

async function loadPokemon(id) {
    const pokemon = await fetchPokemon(id);
    showPokemon(pokemon);
}

// inicial
loadPokemon(current);

//navegacion
document.querySelector(".next").addEventListener("click", () => {
    current++;
    loadPokemon(current);
});

document.querySelector(".prev").addEventListener("click", () => {
    if (current > 1) current--;
    loadPokemon(current);

});