import { Link } from "react-router-dom";
import bmwImage from "../assets/bmw.png";

export default function Home() {
  return (
    <>
      <section className="bg-dark text-white rounded-4 overflow-hidden my-4 shadow">
        <div className="row g-0 align-items-center">
          <div className="col-lg-6 p-4 p-md-5">
            <span className="badge rounded-pill bg-info text-dark px-3 py-2 mb-4">
              WELCOME TO DRIVEDESK
            </span>

            <h1 className="display-4 fw-bold mb-4">
              Great journeys.
              <br />
              <span className="text-info">Start with us.</span>
            </h1>

            <p className="lead text-white-50 mb-4">
              The freedom to go further. The comfort to enjoy
              every mile. Find your next ride with DriveDesk.
            </p>

            <Link
              to="/cars"
              className="btn btn-info btn-lg fw-semibold px-4 py-3"
            >
              Explore our cars →
            </Link>

            <div className="border-top border-secondary mt-5 pt-4">
              <div className="row g-3">
                <div className="col-4">
                  <p className="fw-bold mb-1">City trips</p>
                  <small className="text-white-50">
                    Move your way
                  </small>
                </div>

                <div className="col-4">
                  <p className="fw-bold mb-1">Family time</p>
                  <small className="text-white-50">
                    Share the journey
                  </small>
                </div>

                <div className="col-4">
                  <p className="fw-bold mb-1">New places</p>
                  <small className="text-white-50">
                    Explore more
                  </small>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 bg-light p-4 p-md-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="small text-secondary fw-semibold">
                FIND YOUR NEXT RIDE
              </span>

              <span className="badge bg-dark rounded-pill px-3 py-2">
                DriveDesk
              </span>
            </div>

            <img
              src={bmwImage}
              alt="BMW car at DriveDesk"
              className="img-fluid w-100"
            />

            <div className="border-top mt-4 pt-4">
              <p className="h4 text-dark fw-bold mb-2">
                A better way to get there.
              </p>

              <p className="text-secondary mb-0">
                From everyday plans to unforgettable weekends.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="text-center mb-5">
          <span className="text-primary small fw-bold">
            MORE THAN A DESTINATION
          </span>

          <h2 className="display-6 fw-bold mt-2">
            Make the journey yours.
          </h2>

          <p className="text-secondary">
            A car for your plans. A journey at your pace.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="bg-white border rounded-4 p-4 h-100">
              <span className="text-primary display-6 fw-bold">
                01
              </span>

              <h3 className="h5 fw-bold mt-4">
                Everyday freedom
              </h3>

              <p className="text-secondary mb-0">
                Turn busy days into comfortable drives,
                from city streets to your daily plans.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="bg-white border rounded-4 p-4 h-100">
              <span className="text-primary display-6 fw-bold">
                02
              </span>

              <h3 className="h5 fw-bold mt-4">
                Room for memories
              </h3>

              <p className="text-secondary mb-0">
                Bring your favourite people along
                and enjoy the moments between destinations.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="bg-white border rounded-4 p-4 h-100">
              <span className="text-primary display-6 fw-bold">
                03
              </span>

              <h3 className="h5 fw-bold mt-4">
                A fresh perspective
              </h3>

              <p className="text-secondary mb-0">
                Take a different road, discover somewhere new,
                and make more of your next getaway.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary text-white rounded-4 p-4 p-md-5 mb-5">
        <div className="row align-items-center g-4">
          <div className="col-md-8">
            <h2 className="fw-bold mb-2">
              Where will you go next?
            </h2>

            <p className="mb-0">
              Your next chapter starts behind the wheel.
            </p>
          </div>

          <div className="col-md-4 text-md-end">
            <Link
              to="/cars"
              className="btn btn-light btn-lg text-primary fw-semibold px-4"
            >
              Find your car →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}