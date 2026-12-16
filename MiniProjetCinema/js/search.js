import { searchMovies } from './api.js';

const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const loadMoreBtn = document.getElementById('load-more');

let page = 1;
let currentQuery = "";

// Fonction pour afficher les films
async function displayMovies(query, page = 1) {
    if (!query) return;

    const movies = await searchMovies(query, page);

    // Si aucun film trouvé
    if (!movies || movies.length === 0) {
        if (page === 1) searchResults.innerHTML = "<p style='text-align:center; margin-top:20px;'>Aucun film trouvé </p>";
        loadMoreBtn.style.display = "none";
        return;
    }

    // Si page 1, reset résultats
    if (page === 1) searchResults.innerHTML = "";

    for (let movie of movies) {
        const movieEl = document.createElement('div');
        movieEl.classList.add('movie');

        // Gestion image manquante ou cassée
        const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "images/no-image.jpeg";

        movieEl.innerHTML = `
            <img src="${poster}" alt="${movie.Title}" onerror="this.src='images/no-image.jpeg'" />
            <h3>${movie.Title}</h3>
            <a href="movie.html?imdbID=${movie.imdbID}">En savoir plus</a>
        `;
        searchResults.appendChild(movieEl);
    }

    // Affiche bouton charger plus si il y a 10 résultats (OMDb page max 10)
    loadMoreBtn.style.display = movies.length === 10 ? "block" : "none";
}

// Détecte quand l’utilisateur tape
searchInput.addEventListener('input', () => {
    currentQuery = searchInput.value.trim();
    page = 1;

    if (currentQuery) {
        displayMovies(currentQuery, page);
    } else {
        searchResults.innerHTML = "";
        loadMoreBtn.style.display = "none";
    }
});

// Bouton charger plus
loadMoreBtn.addEventListener('click', () => {
    page++;
    displayMovies(currentQuery, page);
});
    