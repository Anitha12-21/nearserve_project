import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createBooking, getProvidersByCategory, getCategories } from "../../services/api";
import { getSession } from "../../utils/auth";
import Loader from "../../components/Loader";

// Provider details aren't fetched by id directly (no such endpoint exists),
// so we look the provider up via its category list, matching what the
// existing backend already exposes.
export default function BookingForm() {
  const { providerId } = useParams();
  const navigate = useNavigate();
  const customer = getSession("customer");

  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ bookingdate: "", problemdes: "" });

  useEffect(() => {
    async function loadProvider() {
      try {
        const catRes = await getCategories();
        for (const cat of catRes.data) {
          const provRes = await getProvidersByCategory(cat.categoryid);
          const found = provRes.data.find(
            (p) => String(p.providerid) === String(providerId)
          );
          if (found) {
            setProvider(found);
            break;
          }
        }
      } catch {
        setError("Could not load provider details.");
      } finally {
        setLoading(false);
      }
    }
    loadProvider();
  }, [providerId]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.bookingdate || !form.problemdes) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await createBooking({
        custid: customer.custid,
        providerid: Number(providerId),
        bookingdate: form.bookingdate,
        problemdes: form.problemdes,
      });
      navigate("/customer/my-bookings");
    } catch {
      setError("Could not create the booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader label="Loading booking form..." />;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="ns-card p-4 p-md-5">
            <h3 className="fw-bold mb-4">Book a Service</h3>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            {provider && (
              <div className="d-flex align-items-center mb-4 p-3 bg-light rounded-3">
                <div
                  className="rounded-circle bg-white d-flex align-items-center justify-content-center me-3"
                  style={{ width: 48, height: 48 }}
                >
                  <i className="bi bi-person fs-4 text-primary" />
                </div>
                <div>
                  <h6 className="fw-semibold mb-0">{provider.name}</h6>
                  <small className="text-muted">
                    {provider.categoryName} • {provider.city} • ₹{provider.fee}
                  </small>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Booking Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="bookingdate"
                  value={form.bookingdate}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-4">
                <label className="form-label">Problem Description</label>
                <textarea
                  className="form-control"
                  rows="4"
                  name="problemdes"
                  placeholder="Briefly describe the issue..."
                  value={form.problemdes}
                  onChange={handleChange}
                />
              </div>
              <button className="btn btn-ns-primary w-100" disabled={submitting}>
                {submitting ? "Booking..." : "Confirm Booking"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
