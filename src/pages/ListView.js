import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import tmdb, { getGenres } from "../api/tmdb";

export default function ListView() {
  const [movies, setMovies] = useState([]);
  const [q, setQ] = useState("");
  const [sortKey, setSortKey] = useState("vote_average");
  const [asc, setAsc] = useState(false);
  const [err, setErr] = useState(null);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);

  // Fetch movies (search / genre / default)
  async function fetchMovies() {
    try {
      setErr(null);
      let endpoint = "/trending/movie/week";
      if (q.trim()) endpoint = `/search/movie?query=${q}`;
      else if (selectedGenre)
        endpoint = `/discover/movie?with_genres=${selectedGenre}`;

      const res = await tmdb.get(endpoint);
      let results = res.data.results || [];

      // sort by chosen key and order
      results.sort((a, b) =>
        asc
          ? a[sortKey] > b[sortKey]
            ? 1
            : -1
          : a[sortKey] < b[sortKey]
          ? 1
          : -1
      );

      setMovies(results);
    } catch (e) {
      setErr(e.message);
    }
  }

  // Fetch genres
  async function fetchGenres() {
    const g = await getGenres();
    setGenres(g);
  }

  useEffect(() => {
    fetchGenres();
    fetchMovies();
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [sortKey, asc, selectedGenre]);

  return (
    <main
    style={{
        maxWidth: 900,
        margin: "2rem auto",
        fontFamily: "Inter, Roboto, sans-serif",
        background: "#ebeff3ff",
        padding: "1rem 2rem",
        borderRadius: 12,
        boxShadow: "0 0 12px rgba(0,0,0,0.05)"
    }}
    >
      <h1>🎬 TMDB Movie Browser</h1>

      {/* Search bar */}
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search movies..."
          style={{ flex: 1, padding: 8 }}
        />
        <button onClick={fetchMovies}>Search</button>
      </div>

      {/* Genre filter */}
      <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 6 }}>
        {genres.map((g) => (
          <button
            key={g.id}
            onClick={() =>
              setSelectedGenre(selectedGenre === g.id ? null : g.id)
            }
            style={{
              padding: "6px 10px",
              borderRadius: 6,
              border:
                selectedGenre === g.id ? "2px solid #1976d2" : "1px solid #ccc",
              background:
                selectedGenre === g.id ? "#e3f2fd" : "transparent",
              cursor: "pointer",
            }}
          >
            {g.name}
          </button>
        ))}
      </div>

      {/* Sort controls */}
      <div style={{ marginTop: 10 }}>
        <label>Sort by: </label>
        <select
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value)}
        >
          <option value="vote_average">Rating</option>
          <option value="release_date">Release Date</option>
        </select>
        <button onClick={() => setAsc(!asc)}>
          {asc ? "Ascending ↑" : "Descending ↓"}
        </button>
      </div>

      {/* Error message */}
      {err && <p style={{ color: "red" }}>Error: {err}</p>}

      {/* Movies grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: 10,
          marginTop: 20,
        }}
      >
        {movies.map((m) => (
          <Link to={`/details/${m.id}`} key={m.id}>
            <div
            style={{
                border: "1px solid #ddd",
                borderRadius: 8,
                overflow: "hidden",
                background: "#fafafa",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.15)";
                e.currentTarget.style.transform = "translateY(-5px)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
            }}
            >
              {m.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w342${m.poster_path}`}
                  alt={m.title}
                  style={{ width: "100%", display: "block" }}
                />
              ) : (
                <div style={{ height: 220, background: "#eee" }}>No Image</div>
              )}
              <div style={{ padding: 8 }}>
                <h3 style={{ fontSize: 14, margin: 0 }}>{m.title}</h3>
                <p style={{ fontSize: 12, margin: "4px 0 0" }}>
                  {m.release_date?.slice(0, 4)} | ⭐ {m.vote_average}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}