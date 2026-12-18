import { Link } from "react-router-dom";

export default function Rentals() {
  return (
    <>
      <section className="bg-dark text-white rounded-4 p-4 p-md-5 my-4">
        <span className="text-info small fw-bold">
          YOUR JOURNEYS
        </span>

        <h1 className="display-5 fw-bold mt-2">
          My rentals
        </h1>

        <p className="text-white-50 mb-0">
          View and manage your car reservations.
        </p>
      </section>

      <section className="bg-light border rounded-4 text-center p-4 p-md-5 mb-5">
        <h2 className="h4 fw-bold">
          No rentals to display
        </h2>

        <p className="text-secondary mb-4">
          Your reservations will appear here.
        </p>

        <Link to="/cars" className="btn btn-primary px-4">
          Explore our cars
        </Link>
      </section>
    </>
  );
}