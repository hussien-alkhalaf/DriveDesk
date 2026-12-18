import { useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function RentCar() {
  const { id } = useParams();
  const [rentalDate, setRentalDate] = useState("");

  return (
    <>
      <section className="bg-dark text-white rounded-4 p-4 p-md-5 my-4">
        <span className="text-info small fw-bold">
          YOUR NEXT JOURNEY
        </span>

        <h1 className="display-5 fw-bold mt-2">
          Book your car
        </h1>

        <p className="text-white-50 mb-0">
          Choose your rental day and plan your next trip.
        </p>
      </section>

      <section className="mb-5">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="bg-light border rounded-4 p-4 h-100">
              <h2 className="h4 fw-bold mb-3">
                Car details
              </h2>

              <p className="text-secondary">
                Car number: {id}
              </p>

              <p className="text-secondary mb-0">
                Car details are not available yet.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="bg-white border rounded-4 p-4 h-100">
              <h2 className="h4 fw-bold mb-3">
                Your reservation
              </h2>

              <div className="mb-4">
                <label
                  htmlFor="rental-date"
                  className="form-label"
                >
                  Rental date
                </label>

                <input
                  id="rental-date"
                  type="date"
                  className="form-control"
                  value={rentalDate}
                  onChange={(e) => setRentalDate(e.target.value)}
                />
              </div>

              <button
                type="button"
                className="btn btn-primary w-100"
                disabled
              >
                Book now
              </button>

              <p className="text-secondary small mt-3 mb-0">
                Booking is currently unavailable.
              </p>
            </div>
          </div>
        </div>

        <Link
          to="/cars"
          className="btn btn-outline-primary mt-4"
        >
          Back to our cars
        </Link>
      </section>
    </>
  );
}