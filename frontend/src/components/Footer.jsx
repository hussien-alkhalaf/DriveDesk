import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-auto border-top border-primary border-3">
      <div className="container pt-5 pb-3">
        <div className="row g-4 pb-4">
          <div className="col-12 col-md-6">
            <Link
              to="/"
              className="fs-3 fw-bold text-white text-decoration-none"
            >
              Drive<span className="text-info">Desk</span>
            </Link>

            <p className="text-white-50 mt-3 mb-0">
              Your next journey starts here.
              <br />
              Find your car. Choose your day. Drive away.
            </p>
          </div>

          <div className="col-6 col-md-3">
            <h2 className="fs-6 fw-semibold mb-3">Quick links</h2>

            <nav aria-label="Footer navigation">
              <ul className="list-unstyled d-grid gap-2 mb-0">
                <li>
                  <Link to="/" className="link-light text-decoration-none">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/cars" className="link-light text-decoration-none">
                    Our cars
                  </Link>
                </li>
                <li>
                  <Link to="/rentals" className="link-light text-decoration-none">
                    My rentals
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="col-6 col-md-3">
            <h2 className="fs-6 fw-semibold mb-3">Get started</h2>

            <p className="small text-white-50">
              Ready for your next trip?
            </p>

            <Link to="/cars" className="btn btn-outline-info btn-sm">
              Explore cars →
            </Link>
          </div>
        </div>

        <div className="border-top border-secondary pt-3 text-center">
          <small className="text-white-50">
            © {new Date().getFullYear()} DriveDesk. All rights reserved.
          </small>
        </div>
      </div>
    </footer>
  );
}