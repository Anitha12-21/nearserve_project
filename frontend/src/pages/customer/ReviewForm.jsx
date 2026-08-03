import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addRating } from "../../services/api";

export default function ReviewForm() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await addRating({ bookingid: Number(bookingId), rating, comment });
      navigate("/customer/my-bookings");
    } catch {
      setError("Could not submit your review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-5">
          <div className="ns-card p-4 p-md-5">
            <h3 className="fw-bold mb-4">Rate your experience</h3>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-4 text-center">
                {[1, 2, 3, 4, 5].map((n) => (
                  <i
                    key={n}
                    className={`bi ${n <= rating ? "bi-star-fill text-warning" : "bi-star text-muted"} fs-2 mx-1`}
                    style={{ cursor: "pointer" }}
                    onClick={() => setRating(n)}
                  />
                ))}
              </div>
              <div className="mb-4">
                <label className="form-label">Comments</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Share details about your experience..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>
              <button className="btn btn-ns-primary w-100" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
