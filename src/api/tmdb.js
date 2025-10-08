import axios from "axios";

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: process.env.REACT_APP_TMDB_KEY,
  },
});

// Handle errors gracefully
tmdb.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg =
      err?.response?.data?.status_message ||
      err.message ||
      "Can not load data. Please try again later";
    return Promise.reject(new Error(msg));
  }
);

// Fetch movie genres
export async function getGenres() {
  const res = await tmdb.get("/genre/movie/list");
  return res.data.genres;
}

// Fetch movie details + extras
export async function getMovieDetailsWithExtras(movieId) {
  const res = await tmdb.get(`/movie/${movieId}`, {
    params: {
      append_to_response: "videos,images,credits",
      include_image_language: "en,null",
    },
  });
  return res.data;
}

export default tmdb;