import React, { useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);

  const API_KEY = "269f94f9";

  const fetchMovies = async () => {
    const res = await fetch(
      `https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`
    );
    const data = await res.json();
    console.log(data);
    
    
    setMovies(data.Search || []);
    
    
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🎬 Movie Explorer</h1>

      <input
        type="text"
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={fetchMovies}>Search</button>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            style={{
              border: "1px solid gray",
              margin: "10px",
              padding: "10px",
              width: "200px",
            }}
          >
            <img src={movie.Poster} alt={movie.Title} width="100%" />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;