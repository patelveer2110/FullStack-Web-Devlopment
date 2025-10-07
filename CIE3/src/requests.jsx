// src/requests.js
// const API_KEY = process.env.REACT_APP_OMDB_API_KEY; // put your OMDB key in .env
const API_KEY = "6c6c0a96"; // demo key
const BASE_URL = "https://www.omdbapi.com/";

const requests = {
  // Search examples
  fetchTrending: `${BASE_URL}?s=Avengers&type=movie&apikey=${API_KEY}`,
  fetchNetflixOriginals: `${BASE_URL}?s=Stranger+Things&type=series&apikey=${API_KEY}`,
  fetchTopRated: `${BASE_URL}?s=Inception&type=movie&apikey=${API_KEY}`,
  fetchActionMovies: `${BASE_URL}?s=Action&type=movie&apikey=${API_KEY}`,
  fetchComedyMovies: `${BASE_URL}?s=Comedy&type=movie&apikey=${API_KEY}`,
  fetchHorrorMovies: `${BASE_URL}?s=Horror&type=movie&apikey=${API_KEY}`,
  fetchRomanceMovies: `${BASE_URL}?s=Romance&type=movie&apikey=${API_KEY}`,
  fetchDocumentaries: `${BASE_URL}?s=Documentary&type=movie&apikey=${API_KEY}`,
};

console.log(requests);

export default requests;
