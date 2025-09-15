import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "10px" }}>
          Home
        </Link>
        <Link to="/about" style={{ marginRight: "10px" }}>
          About
        </Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Outlet />

      <footer style={{ marginTop: "20px" }}>
        <p> 2025 My Website</p>
      </footer>
    </div>
  );
}
