import { useState } from "react";
import { getRecommendations } from "../api";

export default function Recommendations() {
  const [email, setEmail] = useState("");
  const [movies, setMovies] = useState([]);

  const handleFetch = async () => {
    const res = await getRecommendations(email);
    const recs = res.data.recommendations || res.data;
    setMovies(recs);
  };

  return (
    <div className="page">
      <h2>Movie Recommendations</h2>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleFetch}>Get Recommendations</button>

      <div className="movies-grid">
        {movies.map((m, idx) => (
          <div key={m.id || m.title || idx} className="movie-card">
            {m.poster_path ? (
              <img src={`https://image.tmdb.org/t/p/w200${m.poster_path}`} alt={m.title} />
            ) : (
              <img src={m.poster} alt={m.title} />
            )}
            <h4>{m.title}</h4>
            <p>{m.release_date || m.year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
