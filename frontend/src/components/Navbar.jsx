import { Link, useNavigate } from "react-router-dom";
import { getSession, clearSession } from "../utils/auth";

export default function Navbar() {
  const navigate = useNavigate();
  const customer = getSession("customer");
  const provider = getSession("provider");
  const admin = getSession("admin");

  const handleLogout = (role, redirectTo) => {
    clearSession(role);
    navigate(redirectTo);
  };

  return (
    <nav className="navbar navbar-expand-lg ns-navbar py-3">
      <div className="container">
        <Link className="ns-logo" to="/">
          Near<span>Serve</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navContent"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navContent">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-2">
            {!customer && !provider && !admin && (
              <>
                <li className="nav-item">
                  <Link className="nav-link fw-medium" to="/customer/login">
                    Customer Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link fw-medium" to="/provider/login">
                    Provider Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-ns-primary btn-sm" to="/customer/register">
                    Get Started
                  </Link>
                </li>
              </>
            )}

            {customer && (
              <>
                <li className="nav-item">
                  <Link className="nav-link fw-medium" to="/customer/dashboard">
                    Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link fw-medium" to="/customer/my-bookings">
                    My Bookings
                  </Link>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-ns-outline btn-sm"
                    onClick={() => handleLogout("customer", "/")}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}

            {provider && (
              <>
                <li className="nav-item">
                  <Link className="nav-link fw-medium" to="/provider/dashboard">
                    Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link fw-medium" to="/provider/bookings">
                    Bookings
                  </Link>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-ns-outline btn-sm"
                    onClick={() => handleLogout("provider", "/")}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}

            {admin && (
              <>
                <li className="nav-item">
                  <Link className="nav-link fw-medium" to="/admin/dashboard">
                    Admin Panel
                  </Link>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-ns-outline btn-sm"
                    onClick={() => handleLogout("admin", "/admin/login")}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
