
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_KEY ="dc5bde13aefbacaa5d4ab2873b3519d4";

const IMAGE_BASE = "https://image.tmdb.org/t/p";
const NO_POSTER = "https://via.placeholder.com/500x750?text=No+Poster";
const NO_PROFILE = "https://via.placeholder.com/185x278?text=No+Photo";

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [similar, setSimilar] = useState([]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        setError(null);

        // Deux appels : détails + casting (jusqu’à 10)
        const [detailRes, creditsRes, similarRes] = await Promise.all([
          fetch(
            `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=fr-FR`
          ),
          fetch(
            `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=fr-FR`
          ), 
          fetch(`https://api.themoviedb.org/3/movie/${id}/similar?api_key=${API_KEY}&language=fr-FR&page=1`),
        ]);

            

        if (!detailRes.ok) throw new Error(`HTTP ${detailRes.status}`);
        if (!creditsRes.ok) throw new Error(`HTTP ${creditsRes.status}`);

        const detail = await detailRes.json();
        const credits = await creditsRes.json();
        const similarData = await similarRes.json()

        setMovie(detail);
        setCast((credits.cast || []).slice(0, 10)); 
        setSimilar(similarData.results ?? []);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchAll();
  }, [id]);

  if (loading) {
    return (
      <div className="loading">
        <img
          src = "mg.com/originals/8a/4a/72/8a4a7213b43f4ec4f99db406be655f9e.gif" />
        <span>Chargement…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h1 className="error-msg">
          <i className="ri-error-warning-line"></i> Erreur ! Impossible de
          charger le film ({String(error)})
        </h1>
        <Link to="/" className="btn">← Retour</Link>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="error">
        <h2>Film introuvable</h2>
        <Link to="/" className="btn">← Retour à la liste</Link>
      </div>
    );
  }

  const posterSrc = movie.poster_path
    ? `${IMAGE_BASE}/w500${movie.poster_path}`
    : NO_POSTER;

  const releaseDate =
    movie.release_date
      ? new Date(movie.release_date).toLocaleDateString("fr-FR", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "Date inconnue";

  return (
    <section className="movie-detail container">
      <header className="detail-header">
        <Link to="/" className="btn">← Retour</Link>
      </header>

      <div className="detail-main">
        <div className="poster">
          <img
            src={posterSrc}
            alt={movie.title}
            style={{ width: 300, borderRadius: 8 }}
          />
        </div>

        <div className="meta">
          <h1>{movie.title}</h1>
          {movie.tagline && <h3 style={{ fontWeight: 400 }}>{movie.tagline}</h3>}

          <p style={{ marginTop: 8 }}>
            <strong>Date de sortie :</strong> {releaseDate}
          </p>
          <p>
            <strong>Note moyenne :</strong> {movie.vote_average} / 10
            <span style={{ color: "#777" }}>
              {" "}
              ({movie.vote_count} votes)
            </span>
          </p>

          {movie.runtime ? (
            <p>
              <strong>Durée :</strong> {movie.runtime} min
            </p>
          ) : null}

          {movie.genres?.length ? (
            <p>
              <strong>Genres :</strong>{" "}
              {movie.genres.map((g) => g.name).join(", ")}
            </p>
          ) : null}

          <div className="overview" style={{ marginTop: 12 }}>
            <h2>Résumé</h2>
            <p>{movie.overview || "Aucun résumé disponible."}</p>
          </div>
        </div>
      </div>

      <div className="cast" style={{ marginTop: 24 }}>
        <h2>Acteurs principaux</h2>
        {cast.length === 0 ? (
          <p>Aucun acteur affiché.</p>
        ) : (
          <ul className="cast-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: 16,
            listStyle: "none",
            padding: 0
          }}>
            {cast.map((person) => {
              const profileSrc = person.profile_path
                ? `${IMAGE_BASE}/w185${person.profile_path}`
                : NO_PROFILE;

              return (
                <li key={person.cast_id || person.credit_id} className="cast-card">
                  
                  <div style={{ marginTop: 8 }}>
                    <strong>{person.name}</strong>
                    <div style={{ color: "#666" }}>
                      {person.character || "—"}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      
        <ul>
        {similar.map((movie) => (
        <li key={movie.id}>
        {movie.title ?? movie.original_title ?? "Sans titre"}
        </li>
        ))}
        </ul>

    </section>
  );
};

export default MovieDetail;
