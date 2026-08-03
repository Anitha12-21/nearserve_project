import { useEffect, useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";
import Loader from "../../components/Loader";
import {
  getAllBookings,
  getPendingBookings,
  getCompletedBookings,
  getCancelledBookings,
  completeBooking,
  cancelBooking,
  deleteBooking,
} from "../../services/api";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
];

export default function ManageBookings() {
  const [filter, setFilter] = useState("all");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actingId, setActingId] = useState(null);

  const load = () => {
    setLoading(true);
    const requests = {
      all: getAllBookings,
      pending: getPendingBookings,
      completed: getCompletedBookings,
      cancelled: getCancelledBookings,
    };
    requests[filter]()
      .then((res) => setBookings(res.data))
      .catch(() => setError("Could not load bookings."))
      .finally(() => setLoading(false));
  };

  useEffect(load, [filter]);

  const handleAction = async (action, id) => {
    setActingId(id);
    try {
      if (action === "complete") await completeBooking(id);
      if (action === "cancel") await cancelBooking(id);
      if (action === "delete") {
        if (!window.confirm("Delete this booking permanently?")) {
          setActingId(null);
          return;
        }
        await deleteBooking(id);
      }
      load();
    } catch {
      setError("Action failed. Please try again.");
    } finally {
      setActingId(null);
    }
  };

  return (
    <div className="d-flex">
      <div className="d-none d-lg-block" style={{ width: 240 }}>
        <AdminSidebar />
      </div>
      <div className="flex-grow-1 container-fluid py-4 px-4">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <h3 className="fw-bold mb-0">Manage Bookings</h3>
          <div className="btn-group">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                className={`btn btn-sm ${filter === f.key ? "btn-ns-primary" : "btn-ns-outline"}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <Loader label="Loading bookings..." />}

        {!loading && (
          <div className="ns-card p-3">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Customer</th><th>Provider</th><th>Date</th><th>Problem</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.bookingid}>
                    <td>{b.customer?.custname}</td>
                    <td>{b.provider?.name}<br /><small className="text-muted">{b.provider?.categoryName}</small></td>
                    <td>{b.bookingdate}</td>
                    <td>{b.problemdes}</td>
                    <td><span className={`status-badge status-${b.status}`}>{b.status}</span></td>
                    <td>
                      {(b.status === "Pending" || b.status === "Accepted") && (
                        <>
                          <button className="btn btn-sm btn-success me-2" disabled={actingId === b.bookingid} onClick={() => handleAction("complete", b.bookingid)}>Complete</button>
                          <button className="btn btn-sm btn-outline-warning me-2" disabled={actingId === b.bookingid} onClick={() => handleAction("cancel", b.bookingid)}>Cancel</button>
                        </>
                      )}
                      <button className="btn btn-sm btn-outline-danger" disabled={actingId === b.bookingid} onClick={() => handleAction("delete", b.bookingid)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr><td colSpan="6" className="ns-empty-state">No bookings found for this filter.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
