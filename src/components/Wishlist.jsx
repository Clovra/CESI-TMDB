
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "./WishlistContext.jsx";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w185";
const NO_POSTER = "https://via.placeholder.com/185x278?text=No+Poster";

const Wishlist = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return wishlist;
    return wishlist.filter((m) => {
      const title = (m.title || "").toLowerCase();
      const orig = (m.original_title || "").toLowerCase();
      return title.includes(q) || orig.includes(q);
    });
  }, [wishlist, query]);

  return (
    <section className="container" style={{ padding: 16 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Ma wishlist</h1>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            type="text"
            placeholder="Rechercher dans la wishlist…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ padding: 8, minWidth: 260 }}
          />
          <button
            onClick={clearWishlist}
            disabled={wishlist.length === 0}
            style={{ padding: "8px 12px" }}
            title="Vider toute la wishlist"
          >
            Vider
          </button>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div style={{ marginTop: 24 }}>
          {wishlist.length === 0 ? (
            <p>Aucun film dans la wishlist. <Link to="/">Ajouter des films</Link></p>
          ) : (
            <p>Aucun film ne correspond à « {query} ».</p>
          )}
        </div>
      ) : (
        <ul
          className="wishlist-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 16,
            listStyle: "none",
            padding: 0,
            marginTop: 16,
          }}
        >
          {filtered.map((m) => {
            const posterSrc = m.poster_path ? `${IMAGE_BASE}${m.poster_path}` : NO_POSTER;
            return (
              <li key={m.id} className="wishlist-card" style={{ border: "1px solid #eee", borderRadius: 8, overflow: "hidden" }}>
                <Link to={`/movie/${m.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <img src={posterSrc} alt={m.title} style={{ width: "100%", display: "block" }} />
                  <div style={{ padding: 12 }}>
                    <h3 style={{ margin: "0 0 6px" }}>{m.title}</h3>
                    <small style={{ color: "#666" }}>
                      {m.release_date || "Date inconnue"} • ⭐ {m.vote_average ?? "—"}
                    </small>
                  </div>
                </Link>
                <div style={{ padding: "0 12px 12px" }}>
                  <button
                    onClick={() => removeFromWishlist(m.id)}
                    style={{ width: "100%", padding: "8px 12px" }}
                  >
                    Supprimer
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default Wishlist;
