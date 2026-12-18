import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar bg-dark navbar-dark">
      <div className="container d-flex flex-wrap gap-3">
        <Link to="/" className="navbar-brand fw-bold">
          Drive<span className="text-info">Desk</span>
        </Link>

        <div className="d-flex flex-wrap align-items-center gap-3">
          <Link to="/" className="link-light text-decoration-none">
            Home
          </Link>

          <Link to="/cars" className="link-light text-decoration-none">
            Our cars
          </Link>

          <Link to="/rentals" className="link-light text-decoration-none">
            My rentals
          </Link>

          <Link to="/login" className="btn btn-outline-info btn-sm">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}