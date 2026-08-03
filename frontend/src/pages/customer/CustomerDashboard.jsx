import { Link } from "react-router-dom";
import { getSession } from "../../utils/auth";

export default function CustomerDashboard() {
  const customer = getSession("customer");

  return (
    <div className="container py-5">
      <div className="ns-card p-4 mb-4">
        <h3 className="fw-bold mb-1">
          Welcome, {customer?.custname || "Customer"} 👋
        </h3>
        <p className="text-muted mb-0">
          What would you like to do today?
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-3 col-6">
          <Link to="/customer/categories" className="text-decoration-none">
            <div className="ns-card text-center p-4 h-100">
              <div className="category-icon-circle">
                <i className="bi bi-grid" />
              </div>
              <h6 className="fw-semibold mb-0">Browse Categories</h6>
            </div>
          </Link>
        </div>
        <div className="col-md-3 col-6">
          <Link to="/customer/categories" className="text-decoration-none">
            <div className="ns-card text-center p-4 h-100">
              <div className="category-icon-circle">
                <i className="bi bi-person-badge" />
              </div>
              <h6 className="fw-semibold mb-0">Find Providers</h6>
            </div>
          </Link>
        </div>
        <div className="col-md-3 col-6">
          <Link to="/customer/my-bookings" className="text-decoration-none">
            <div className="ns-card text-center p-4 h-100">
              <div className="category-icon-circle">
                <i className="bi bi-calendar-check" />
              </div>
              <h6 className="fw-semibold mb-0">My Bookings</h6>
            </div>
          </Link>
        </div>
        <div className="col-md-3 col-6">
          <div className="ns-card text-center p-4 h-100">
            <div className="category-icon-circle">
              <i className="bi bi-person-circle" />
            </div>
            <h6 className="fw-semibold mb-1">Profile</h6>
            <p className="text-muted small mb-0">
              {customer?.email}
              <br />
              {customer?.city}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
