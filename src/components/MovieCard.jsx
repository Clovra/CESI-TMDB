
import { Link } from "react-router-dom";
import { useWishlist } from "./WishlistContext.jsx";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w300";
const NO_POSTER = "https://via.placeholder.com/300x450?text=No+Poster";

const MovieCard = ({ movie }) => {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const inList = isInWishlist(movie.id);

  const posterSrc = movie.poster_path ? `${IMAGE_BASE}${movie.poster_path}` : NO_POSTER;

  return (
    <li className="movie-card" style={{ border: "1px solid #eee", borderRadius: 8, overflow: "hidden" }}>
      <Link to={`/movie/${movie.id}`} style={{ textDecoration: "none", color: "inherit" }}>
        <img src={posterSrc} alt={movie.title} style={{ width: 200, borderRadius: 0, display: "block" }} />
        <div className="movie-info" style={{ padding: 8, width: 200 }}>
          <h3 style={{ margin: "0 0 6px" }}>{movie.title}</h3>
          <p style={{ margin: 0 }}>Note: {movie.vote_average} / 10</p>
          <small>Sortie: {movie.release_date}</small>
        </div>
      </Link>

      <div style={{ padding: "0 8px 8px" }}>
        {inList ? (
          <button
            onClick={() => removeFromWishlist(movie.id)}
            style={{ width: "100%", padding: "8px 12px" }}
          >
            Retirer de la wishlist
          </button>
        ) : (
          <button
            onClick={() => addToWishlist(movie)}
            style={{ width: "100%", padding: "8px 12px" }}
          >
            Ajouter à la wishlist
          </button>
        )}
      </div>
    </li>
  );
};

export default MovieCard;
