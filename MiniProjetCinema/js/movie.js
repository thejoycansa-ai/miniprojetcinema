import { getMovieDetails } from './api.js';

const movieDetailsContainer = document.getElementById('movie-details');

// Récupérer l'ID du film depuis l'URL
const urlParams = new URLSearchParams(window.location.search);
const imdbID = urlParams.get('imdbID');

async function displayMovie() {
    if (!imdbID) {
        movieDetailsContainer.innerHTML = "<p>Film introuvable.</p>";
        return;
    }

    const movie = await getMovieDetails(imdbID);

    // Vérifier si la date DVD est valable
    const dvdInfo =
        movie.DVD && movie.DVD !== "N/A"
            ? `<p><strong>Date DVD :</strong> ${formatDate(movie.DVD)}</p>`
            : "";

    movieDetailsContainer.innerHTML = `
        <div class="movie-details">
            <div class="movie-poster">
                <img 
                    src="${movie.Poster && movie.Poster !== "N/A" ? movie.Poster : 'images/no-image.jpeg'}" 
                    alt="${movie.Title}" 
                    onerror="this.src='images/no-image.jpeg'"
                />
            </div>
            <div class="movie-info">
                <h2>${movie.Title}</h2>
                <p><strong>Summary :</strong> ${movie.Plot}</p>
                <p><strong>Category :</strong> ${movie.Genre}</p>
                <p><strong>Actors :</strong> ${movie.Actors}</p>
                ${
                    movie.Ratings
                        ? `<p><strong>Notes :</strong> ${movie.Ratings.map(r => r.Source + ': ' + r.Value).join(', ')}</p>`
                        : ""
                }
                ${dvdInfo}
            </div>
        </div>
    `;
}

// Fonction pour formater la date en jj/mm/aaaa
function formatDate(dateStr) {
    if (!dateStr || dateStr === "N/A") return '';
    const date = new Date(dateStr);
    if (isNaN(date)) return '';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

displayMovie();
