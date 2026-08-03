import { useEffect, useState } from "react";
import { getBookingsByProvider, acceptBooking, providerRejectBooking, completeBooking } from "../../services/api";
import { getSession } from "../../utils/auth";
import Loader from "../../components/Loader";

export default function ProviderBookings() {
  const provider = getSession("provider");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actingId, setActingId] = useState(null);

  const load = () => {
    if (!provider) return;
    setLoading(true);
    getBookingsByProvider(provider.providerid)
      .then((res) => setBookings(res.data))
      .catch(() => setError("Could not load bookings."))
      .finally(() => setLoading(false));
  };

  useEffect(load, [provider]);

  const handleAction = async (action, id) => {
    setActingId(id);
    try {
      if (action === "accept") await acceptBooking(id);
      if (action === "reject") await providerRejectBooking(id);
      if (action === "complete") await completeBooking(id);
      load();
    } catch {
      setError("Action failed. Please try again.");
    } finally {
      setActingId(null);
    }
  };

  return (
    <div className="container py-5">
      <h3 className="fw-bold mb-4">Booking Requests</h3>

      {loading && <Loader label="Loading bookings..." />}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && bookings.length === 0 && (
        <div className="ns-empty-state">
          <i className="bi bi-calendar-x display-4 d-block mb-2" />
          No bookings yet.
        </div>
      )}

      <div className="table-responsive ns-card p-3">
        {bookings.length > 0 && (
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Date</th>
                <th>Problem</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.bookingid}>
                  <td>
                    {b.customer?.custname}
                    <br />
                    <small className="text-muted">{b.customer?.phone}</small>
                  </td>
                  <td>{b.bookingdate}</td>
                  <td>{b.problemdes}</td>
                  <td><span className={`status-badge status-${b.status}`}>{b.status}</span></td>
                  <td>
                    {b.status === "Pending" && (
                      <>
                        <button
                          className="btn btn-sm btn-success me-2"
                          disabled={actingId === b.bookingid}
                          onClick={() => handleAction("accept", b.bookingid)}
                        >
                          Accept
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          disabled={actingId === b.bookingid}
                          onClick={() => handleAction("reject", b.bookingid)}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {b.status === "Accepted" && (
                      <button
                        className="btn btn-sm btn-ns-primary"
                        disabled={actingId === b.bookingid}
                        onClick={() => handleAction("complete", b.bookingid)}
                      >
                        Mark Completed
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
