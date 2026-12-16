import { searchMovies } from './api.js';

const moviesContainer = document.getElementById("movies-container");

// Liste des films tendances
const trendingMovies = [
    "Guardians of the Galaxy",
    "Avengers",
    "Inception",
    "Spider-Man",
    "Matrix",
    "The Dark Knight",
    "Creed"
];

let movies = [];
let page = 1;

// Fonction pour afficher les films tendances
async function displayMovies() {
    for (let title of trendingMovies) {
        const results = await searchMovies(title, page);
        if (results && results.length > 0) {
            const movie = results[0];
            
            // Vérifie si le film est déjà dans la liste pour éviter les doublons
            if (!movies.some(m => m.imdbID === movie.imdbID)) {
                // Forcer un poster par défaut si absent
                const poster = (movie.Poster && movie.Poster !== "N/A") ? movie.Poster : "images/no-image.jpeg";
                movies.push({ ...movie, Poster: poster });
            }
        }
    }
    displayMoviesGrid();
}

// Fonction pour afficher la grille des films
function displayMoviesGrid() {
    moviesContainer.innerHTML = ""; // reset

    movies.forEach(movie => {
        const div = document.createElement("div");
        div.classList.add("movie");

        const img = document.createElement("img");
        img.src = movie.Poster;
        img.alt = movie.Title;

        // Si l'image ne charge pas (URL cassée), on met le fallback
        img.onerror = () => { img.src = "images/no-image.jpeg"; };

        const h3 = document.createElement("h3");
        h3.textContent = movie.Title;

        const link = document.createElement("a");
        link.href = `movie.html?imdbID=${movie.imdbID}`;
        link.textContent = "Voir plus";

        div.appendChild(img);
        div.appendChild(h3);
        div.appendChild(link);

        moviesContainer.appendChild(div);
    });
}

// Bouton "Charger plus"
document.getElementById("load-more").addEventListener("click", async () => {
    page++;
    await displayMovies();
    
});

// Lancer l'affichage au chargement de la page
displayMovies();
