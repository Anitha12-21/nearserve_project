import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBookingsByProvider } from "../../services/api";
import { getSession } from "../../utils/auth";
import Loader from "../../components/Loader";

export default function ProviderDashboard() {
  const provider = getSession("provider");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!provider) return;
    getBookingsByProvider(provider.providerid)
      .then((res) => setBookings(res.data))
      .finally(() => setLoading(false));
  }, [provider]);

  const total = bookings.length;
  const pending = bookings.filter((b) => b.status === "Pending").length;
  const completed = bookings.filter((b) => b.status === "Completed").length;

  return (
    <div className="container py-5">
      <div className="ns-card p-4 mb-4">
        <h3 className="fw-bold mb-1">Welcome, {provider?.name} 👋</h3>
        <p className="text-muted mb-0">
          {provider?.status === "Pending"
            ? "Your profile is awaiting admin approval."
            : "Here's a snapshot of your business."}
        </p>
      </div>

      {loading ? (
        <Loader label="Loading your stats..." />
      ) : (
        <div className="row g-4 mb-2">
          <div className="col-md-4">
            <div className="ns-card p-4 text-center">
              <div className="category-icon-circle"><i className="bi bi-calendar3" /></div>
              <h3 className="fw-bold mb-0">{total}</h3>
              <p className="text-muted mb-0">Total Bookings</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="ns-card p-4 text-center">
              <div className="category-icon-circle"><i className="bi bi-hourglass-split" /></div>
              <h3 className="fw-bold mb-0">{pending}</h3>
              <p className="text-muted mb-0">Pending Requests</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="ns-card p-4 text-center">
              <div className="category-icon-circle"><i className="bi bi-check2-circle" /></div>
              <h3 className="fw-bold mb-0">{completed}</h3>
              <p className="text-muted mb-0">Completed Jobs</p>
            </div>
          </div>
        </div>
      )}

      <div className="text-center mt-4">
        <Link to="/provider/bookings" className="btn btn-ns-primary">
          View All Bookings
        </Link>
      </div>
    </div>
  );
}
