import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieDetailsWithExtras } from "../api/tmdb";

export default function DetailsView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [err, setErr] = useState(null);

  async function fetchDetails() {
    try {
      setErr(null);
      const data = await getMovieDetailsWithExtras(Number(id));
      setMovie(data);
    } catch (e) {
      setErr(e.message);
    }
  }

  useEffect(() => {
    fetchDetails();
  }, [id]);

  if (err) return <p style={{ color: "red" }}>Error: {err}</p>;
  if (!movie) return <p>Loading...</p>;

  return (
    <main style={{ maxWidth: 800, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>{movie.title}</h1>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        style={{ width: "300px", borderRadius: 8 }}
      />
      <p>Release date: {movie.release_date}</p>
      <p>Rating: {movie.vote_average}</p>
      <p>{movie.overview}</p>

      {/* Trailers */}
      {movie.videos && movie.videos.results.length > 0 && (
        <section>
          <h2>Trailers</h2>
          {movie.videos.results.map((v) => (
            <div key={v.id}>
              <p>{v.name}</p>
              {v.site === "YouTube" && (
                <iframe
                  width="560"
                  height="315"
                  src={`https://www.youtube.com/embed/${v.key}`}
                  title={v.name}
                  allowFullScreen
                />
              )}
            </div>
          ))}
        </section>
      )}

      {/* Backdrops */}
      {movie.images && movie.images.backdrops.length > 0 && (
        <section>
          <h2>Backdrops</h2>
          <div style={{ display: "flex", overflowX: "auto", gap: 8 }}>
            {movie.images.backdrops.map((img, idx) => (
              <img
                key={idx}
                src={`https://image.tmdb.org/t/p/w300${img.file_path}`}
                alt={`backdrop-${idx}`}
                style={{ height: 150, borderRadius: 4 }}
              />
            ))}
          </div>
        </section>
      )}

      {/* Cast */}
      {movie.credits && movie.credits.cast.length > 0 && (
        <section style={{ marginTop: 20 }}>
          <h2>Cast</h2>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {movie.credits.cast.slice(0, 10).map((c) => (
              <div key={c.cast_id} style={{ width: 100, textAlign: "center" }}>
                {c.profile_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w185${c.profile_path}`}
                    alt={c.name}
                    style={{ width: "100%", borderRadius: 6 }}
                  />
                ) : (
                  <div style={{ height: 140, background: "#eee" }}>No Pic</div>
                )}
                <p style={{ fontSize: 12, margin: "4px 0 0" }}>{c.name}</p>
                <p style={{ fontSize: 10, color: "#555" }}>
                  as {c.character}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Navigation */}
      <div style={{ marginTop: 30 }}>
        <button onClick={() => navigate(-1)}>← Back</button>
        <button onClick={() => navigate(`/details/${Number(id) - 1}`)}>
          Previous
        </button>
        <button onClick={() => navigate(`/details/${Number(id) + 1}`)}>
          Next
        </button>
      </div>
    </main>
  );
}