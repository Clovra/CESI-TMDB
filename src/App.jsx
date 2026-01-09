import { Routes, Route, Link } from "react-router-dom";
import MovieList from "./components/MovieList.jsx";
import MovieDetail from "./components/MovieDetail.jsx";
import Wishlist from "./components/Wishlist.jsx";

export default function App() {
  return (
    <div>
      <nav style={{ display: "flex", gap: 12 }}>
        <Link to="/">Accueil</Link>
        <Link to="/wishlist">Ma wishlist</Link>
      </nav>

      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
    </div>
  );
}
