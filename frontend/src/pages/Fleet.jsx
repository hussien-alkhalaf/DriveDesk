import { useState } from "react";
import CarCard from "../components/CarCard";

export default function Fleet() {
  const [cars, setCars] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Economy", "SUV", "Luxury"];

  const filteredCars = cars.filter(
    (car) =>
      selectedCategory === "All" ||
      car.category === selectedCategory
  );

  return (
    <>
      <section className="bg-dark text-white rounded-4 p-4 p-md-5 my-4">
        <span className="text-info small fw-bold">
          FIND YOUR NEXT RIDE
        </span>

        <h1 className="display-5 fw-bold mt-2">
          Our cars
        </h1>

        <p className="text-white-50 mb-0">
          Find the right car for your next journey.
          Explore economy, SUV, and luxury options.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="h4 fw-bold mb-3">
          Choose a category
        </h2>

        <div className="row g-3">
          {categories.map((category) => (
            <div className="col-6 col-md-3" key={category}>
              <button
                type="button"
                className={`btn w-100 py-3 ${
                  selectedCategory === category
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-5">
        {filteredCars.length === 0 ? (
          <div className="bg-light border rounded-4 text-center p-5">
            <h2 className="h4 fw-bold">
              No cars available
            </h2>

            <p className="text-secondary mb-0">
              There are currently no cars to display
              in this category.
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {filteredCars.map((car) => (
              <div
                className="col-12 col-md-6 col-lg-4"
                key={car.id}
              >
                <CarCard
                  id={car.id}
                  name={car.name}
                  title={car.title}
                  image={car.image}
                  category={car.category}
                  price={car.price}
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}