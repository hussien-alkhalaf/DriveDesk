import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function handleLogin() {
    axios
      .post(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        { email, password },
        { withCredentials: true }
      )
      .then(() => {
        navigate("/");
      });
  }

  return (
    <div className="row g-0 rounded-4 overflow-hidden shadow-sm my-4">
      <div className="col-md-6 bg-dark text-white p-4 p-lg-5 d-flex flex-column justify-content-between">
        <h2 className="h4 fw-bold">
          Drive<span className="text-info">Desk</span>
        </h2>

        <div className="my-5">
          <span className="text-info small fw-bold">
            YOUR JOURNEY STARTS HERE
          </span>

          <h1 className="display-6 fw-bold mt-3">
            Car rental made simple.
          </h1>

          <p className="text-white-50 mb-0">
            Explore our cars, book your rental day, and manage your
            reservations in one place.
          </p>
        </div>

        <small className="text-white-50">
          Find your car. Choose your day. Drive away.
        </small>
      </div>

      <div className="col-md-6 bg-white p-4 p-lg-5">
        <span className="text-primary small fw-bold">
          WELCOME BACK
        </span>

        <h2 className="h3 fw-bold mt-2">
          Sign in to your account
        </h2>

        <p className="text-secondary">
          Enter your details to manage your rentals.
        </p>

        <div className="mb-3">
          <label htmlFor="login-email" className="form-label">
            Email address
          </label>

          <input
            id="login-email"
            type="email"
            className="form-control"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="login-password" className="form-label">
            Password
          </label>

          <input
            id="login-password"
            type="password"
            className="form-control"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="button"
          className="btn btn-primary w-100"
          onClick={handleLogin}
        >
          Sign in
        </button>

        <p className="text-secondary text-center small mt-4 mb-0">
          Don't have an account?{" "}
          <Link to="/register">Create account</Link>
        </p>
      </div>
    </div>
  );
}