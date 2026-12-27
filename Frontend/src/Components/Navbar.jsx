import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";

export default function Navbar() {
  const {logout } = useAuth();

  return (
    <nav className="navbar" data-bs-theme="dark" style={{ backgroundColor: "#0b2a4a" }}>
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
  <img src="/images/logo.png" alt="" height="40" className="bg-white rounded p-1" />
  AROLINE
</Link>
        <div className="d-flex flex-wrap gap-3 align-items-center">
          <NavLink className="nav-link text-white" to="/products">Products</NavLink>
          <NavLink className="nav-link text-white" to="/about">About Us</NavLink>
          <NavLink className="nav-link text-white" to="/contact">Contact Us</NavLink>
          <Link className="btn btn-light btn-sm" to="/order">Order Now</Link>
          <Link className="btn btn-warning btn-sm" to="/admin/login" onClick={logout}>
  Owner Login
</Link>
        </div>
      </div>
    </nav>
  );
}