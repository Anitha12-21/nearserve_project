import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCategories } from "../services/api";

const CATEGORY_ICONS = {
  Electrician: "bi-lightning-charge",
  Plumber: "bi-wrench-adjustable",
  Cleaning: "bi-stars",
  "AC Repair": "bi-snow",
  Carpenter: "bi-hammer",
  Painter: "bi-brush",
};

function iconFor(name) {
  return CATEGORY_ICONS[name] || "bi-tools";
}

export default function Landing() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data))
      .catch(() => setCategories([]));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate("/customer/login");
  };

  return (
    <div>
      {/* Hero */}
      <section className="hero-section">
        <div className="container text-center">
          <span className="badge rounded-pill text-bg-light border mb-3 px-3 py-2">
            Trusted by thousands of homes
          </span>
          <h1 className="display-4 fw-bold mb-3">
            Home services, <span className="gradient-text">on demand</span>
          </h1>
          <p className="lead text-muted mb-4 col-lg-7 mx-auto">
            NearServe connects you with verified electricians, plumbers,
            cleaners, and more — book a trusted local professional in minutes.
          </p>

          <form
            onSubmit={handleSearch}
            className="hero-search-box d-flex align-items-center col-lg-6 mx-auto mb-4"
          >
            <i className="bi bi-search text-muted ms-3" />
            <input
              type="text"
              className="form-control border-0 shadow-none"
              placeholder="What service do you need? e.g. Electrician"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="btn btn-ns-primary">
              Search
            </button>
          </form>

          <div className="d-flex justify-content-center gap-3">
            <Link to="/customer/register" className="btn btn-ns-primary">
              Book a service
            </Link>
            <Link to="/provider/register" className="btn btn-ns-outline">
              Become a provider
            </Link>
          </div>
        </div>
      </section>

      {/* Popular categories */}
      <section id="categories" className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Popular Categories</h2>
          <p className="text-muted">Pick a service to get started</p>
        </div>
        <div className="row g-4">
          {(categories.length ? categories : Array.from({ length: 4 })).map(
            (cat, idx) => (
              <div className="col-6 col-md-3" key={cat?.categoryid ?? idx}>
                <div className="ns-card text-center p-4 h-100">
                  <div className="category-icon-circle">
                    <i className={`bi ${iconFor(cat?.category)}`} />
                  </div>
                  <h6 className="fw-semibold mb-3">
                    {cat?.category || "Loading..."}
                  </h6>
                  <Link
                    to="/customer/login"
                    className="btn btn-ns-outline btn-sm"
                  >
                    Explore
                  </Link>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">How NearServe Works</h2>
          <p className="text-muted">Three simple steps to get your job done</p>
        </div>
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="ns-card p-4 h-100">
              <div className="category-icon-circle">
                <i className="bi bi-search" />
              </div>
              <h5 className="fw-semibold">1. Search</h5>
              <p className="text-muted mb-0">
                Choose a category and browse verified local professionals.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="ns-card p-4 h-100">
              <div className="category-icon-circle">
                <i className="bi bi-calendar-check" />
              </div>
              <h5 className="fw-semibold">2. Book</h5>
              <p className="text-muted mb-0">
                Pick a date and time, describe the problem, and confirm.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="ns-card p-4 h-100">
              <div className="category-icon-circle">
                <i className="bi bi-emoji-smile" />
              </div>
              <h5 className="fw-semibold">3. Relax</h5>
              <p className="text-muted mb-0">
                Your provider arrives on time and gets the job done right.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container py-5">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <h2 className="fw-bold mb-3">Why customers love NearServe</h2>
            <ul className="list-unstyled">
              <li className="mb-3">
                <i className="bi bi-check-circle-fill text-primary me-2" />
                Verified, background-checked providers
              </li>
              <li className="mb-3">
                <i className="bi bi-check-circle-fill text-primary me-2" />
                Transparent pricing, no hidden fees
              </li>
              <li className="mb-3">
                <i className="bi bi-check-circle-fill text-primary me-2" />
                Track booking status in real time
              </li>
            </ul>
          </div>
          <div className="col-lg-6">
            <h2 className="fw-bold mb-3">Why providers choose NearServe</h2>
            <ul className="list-unstyled">
              <li className="mb-3">
                <i className="bi bi-check-circle-fill text-primary me-2" />
                Steady stream of local booking requests
              </li>
              <li className="mb-3">
                <i className="bi bi-check-circle-fill text-primary me-2" />
                Simple dashboard to manage your jobs
              </li>
              <li className="mb-3">
                <i className="bi bi-check-circle-fill text-primary me-2" />
                Get paid for the work you love doing
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
