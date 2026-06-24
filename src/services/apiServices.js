import axios from "axios";

const weatherClient = axios.create({ baseURL: "https://api.openweathermap.org/data/2.5" });
const newsClient = axios.create({ baseURL: "https://newsapi.org/v2" });
const movieClient = axios.create({ baseURL: "https://www.omdbapi.com/" });

export async function fetchCurrentWeather(city, apiKey) {
  if (!apiKey) throw new Error("Missing OpenWeatherMap API key");
  const response = await weatherClient.get("/weather", {
    params: { q: city, units: "metric", appid: apiKey }
  });
  return response.data;
}

export async function fetchTopHeadlines(apiKey) {
  if (!apiKey) throw new Error("Missing News API key");
  const response = await newsClient.get("/top-headlines", {
    params: { country: "us", language: "en", apiKey }
  });
  return response.data.articles || [];
}

export async function searchMovieByGenre(query, apiKey) {
  if (!apiKey) throw new Error("Missing OMDB API key");
  const response = await movieClient.get("/", {
    params: { s: query, type: "movie", apikey: apiKey }
  });
  return response.data.Search || [];
}

export async function fetchMovieDetails(imdbID, apiKey) {
  if (!apiKey) throw new Error("Missing OMDB API key");
  const response = await movieClient.get("/", {
    params: { i: imdbID, plot: "full", apikey: apiKey }
  });
  return response.data;
}
