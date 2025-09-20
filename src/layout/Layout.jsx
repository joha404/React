import { Link, Outlet } from "react-router-dom";
import Navbar from "../shared/Navbar";

export default function Layout() {
  return (
    <div>
      {/* <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "10px" }}>
          Home
        </Link>
        <Link to="/about" style={{ marginRight: "10px" }}>
          About
        </Link>
        <Link to="/contact">Contact</Link>
      </nav> */}
      <Navbar />
      <Outlet />
    </div>
  );
}
