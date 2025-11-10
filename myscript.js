const listContainer = document.getElementById('pokemon-list');
const detailsContainer = document.getElementById('pokemon-details');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let offset = 0;
const limit = 20;

async function fetchPokemonList() {
  const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
  const res = await fetch(url);
  const data = await res.json();
  displayPokemonList(data.results);
}

function displayPokemonList(pokemonArray) {
  listContainer.innerHTML = '';
  detailsContainer.innerHTML = '';

  pokemonArray.forEach(pokemon => {
    const col = document.createElement('div');
    col.className = 'col-md-3 col-sm-6';
    col.innerHTML = `
      <div class="card pokemon-card p-3">
        <h5 class="text-capitalize">${pokemon.name}</h5>
        <button class="btn btn-outline-primary btn-sm" onclick="fetchPokemonDetails('${pokemon.name}')">
          View Details
        </button>
      </div>
    `;
    listContainer.appendChild(col);
  });
}

async function fetchPokemonDetails(name) {
  const url = `https://pokeapi.co/api/v2/pokemon/${name}`;
  const res = await fetch(url);
  const data = await res.json();

  detailsContainer.innerHTML = `
    <div class="card p-4 mx-auto" style="max-width:400px;">
      <h3 class="text-capitalize">${data.name}</h3>
      <img src="${data.sprites.front_default}" alt="${data.name}" class="img-fluid mx-auto mb-3">
      <p><strong>ID:</strong> ${data.id}</p>
      <p><strong>Weight:</strong> ${data.weight}</p>
      <button class="btn btn-danger" onclick="detailsContainer.innerHTML=''">Close</button>
    </div>
  `;
}

prevBtn.addEventListener('click', () => {
  if (offset >= limit) {
    offset -= limit;
    fetchPokemonList();
  }
});

nextBtn.addEventListener('click', () => {
  offset += limit;
  fetchPokemonList();
});

// Load first page
fetchPokemonList();
