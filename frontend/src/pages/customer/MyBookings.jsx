import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getBookingsByCustomer } from "../../services/api";
import { getSession } from "../../utils/auth";
import Loader from "../../components/Loader";

export default function MyBookings() {
  const customer = getSession("customer");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!customer) return;
    getBookingsByCustomer(customer.custid)
      .then((res) => setBookings(res.data))
      .catch(() => setError("Could not load your bookings."))
      .finally(() => setLoading(false));
  }, [customer]);

  return (
    <div className="container py-5">
      <h3 className="fw-bold mb-4">My Bookings</h3>

      {loading && <Loader label="Loading your bookings..." />}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && bookings.length === 0 && (
        <div className="ns-empty-state">
          <i className="bi bi-calendar-x display-4 d-block mb-2" />
          You don't have any bookings yet.
        </div>
      )}

      <div className="row g-4">
        {bookings.map((b) => (
          <div className="col-md-6" key={b.bookingid}>
            <div className="ns-card p-4 h-100">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h6 className="fw-semibold mb-1">{b.provider?.name}</h6>
                  <small className="text-muted">{b.provider?.categoryName}</small>
                </div>
                <span className={`status-badge status-${b.status}`}>
                  {b.status}
                </span>
              </div>
              <p className="mb-1">
                <i className="bi bi-calendar3 me-2 text-muted" />
                {b.bookingdate}
              </p>
              <p className="mb-1">
                <i className="bi bi-chat-left-text me-2 text-muted" />
                {b.problemdes}
              </p>
              <p className="mb-3">
                <i className="bi bi-geo-alt me-2 text-muted" />
                {b.provider?.city}
              </p>

              {b.status === "Completed" && !b.rating && (
                <button
                  className="btn btn-ns-outline btn-sm"
                  onClick={() => navigate(`/customer/review/${b.bookingid}`)}
                >
                  Leave a review
                </button>
              )}
              {b.rating && (
                <div className="small text-muted">
                  <i className="bi bi-star-fill text-warning me-1" />
                  You rated {b.rating.rating}/5 — "{b.rating.comment}"
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
