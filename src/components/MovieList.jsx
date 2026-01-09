
import { useEffect, useState } from "react";
import MovieCard from "./MovieCard.jsx";

const API =
  "https://api.themoviedb.org/3/movie/popular?api_key=dc5bde13aefbacaa5d4ab2873b3519d4";

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const fetchMovies = async () => {
    try {
      const res = await fetch(API);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      // data.results est déjà la liste des films
      setMovies(data.results || []);
      setLoading(false);
    } catch (err) {
      setError(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // Filtrer par titre
  const searchData = movies.filter((m) =>
    (m.title || "").toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading">
        <img
          src="https://i.pinimg.com/originals/8a/4a/99db406be655f9e.gif"/>
        <span>Chargement...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h1 className="error-msg">
          <i className="ri-error-warning-line"></i> Erreur ! Impossible de se
          connecter à l’API ({String(error)})
        </h1>
      </div>
    );
  }

  return (
    <section className="container">
      <header className="title"/>
        <h1>Films populaires</h1>
        <img
          src="https://media.tenor.com/BSu_3I1Y4n8AAAAC/movie-popcorn.gif"
          alt="Popcorn"
          />
        <div>
        <input
          type="text"
          placeholder="Rechercher un film..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {searchData.length === 0 && search && (
        <div className="no-results">
          <p>Aucun film ne correspond à votre recherche : {search}</p>
        </div>
      )}

      <ul className="cards">
        {searchData.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </ul>
    </section>
  );
};

export default MovieList;
