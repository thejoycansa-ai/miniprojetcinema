const API_KEY = '4d612b90'; // clé OMDb
const BASE_URL = 'https://www.omdbapi.com/';

export async function searchMovies(title, page = 1) {
    const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(title)}&page=${page}`);
    const data = await res.json();
    return data.Search || [];
}

export async function getMovieDetails(imdbID) {
    const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`);
    const data = await res.json();
    return data;
}



