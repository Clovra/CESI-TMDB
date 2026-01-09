
import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

// Clé de stockage
const STORAGE_KEY = "tmdb_wishlist";

// On ne garde que les champs utiles pour économiser l'espace localStorage
function pickMovieFields(movie) {
  if (!movie) return null;
  return {
    id: movie.id,
    title: movie.title || movie.original_title || "Sans titre",
    original_title: movie.original_title,
    poster_path: movie.poster_path || null,
    vote_average: movie.vote_average ?? null,
    release_date: movie.release_date || null,
  };
}

const WishlistContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case "INIT":
      return Array.isArray(action.payload) ? action.payload : [];
    case "ADD": {
      const m = pickMovieFields(action.payload);
      if (!m) return state;
      // pas de doublon
      if (state.some((x) => x.id === m.id)) return state;
      return [m, ...state];
    }
    case "REMOVE":
      return state.filter((x) => x.id !== action.payload);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function WishlistProvider({ children }) {
  const [wishlist, dispatch] = useReducer(reducer, []);

  // Init depuis localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        dispatch({ type: "INIT", payload: parsed });
      }
    } catch (e) {
      console.warn("Wishlist localStorage parse error:", e);
    }
  }, []);

  // Persistance
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
    } catch (e) {
      console.warn("Wishlist localStorage write error:", e);
    }
  }, [wishlist]);

  const api = useMemo(() => {
    return {
      wishlist,
      count: wishlist.length,
      addToWishlist: (movie) => dispatch({ type: "ADD", payload: movie }),
      removeFromWishlist: (id) => dispatch({ type: "REMOVE", payload: id }),
      clearWishlist: () => dispatch({ type: "CLEAR" }),
      isInWishlist: (id) => wishlist.some((x) => x.id === id),
    };
  }, [wishlist]);

  return (
    <WishlistContext.Provider value={api}>{children}</WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist doit être utilisé dans <WishlistProvider>");
  }
  return ctx;
}
