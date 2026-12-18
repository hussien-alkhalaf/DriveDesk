import { Link } from "react-router-dom";
export default function CarCard({ id, name, title, image, category, price }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={image}
        alt={title}
        className="card-img-top"
        style={{ height: "200px", objectFit: "cover" }}
      />

      <div className="card-body">
        <h2 className="h5">{name}</h2>
        <p className="text-secondary">{title}</p>

        <span className="badge bg-primary">{category}</span>

        <p className="fw-bold mt-3 mb-0">
          €{price}
          <span className="fw-normal text-secondary"> / day</span>
        </p>
        <Link to={`/cars/${id}`}
        className="btn btn-primary w-100 mt-3">
        view details
        </Link>
      </div>
    </div>
  );
}
