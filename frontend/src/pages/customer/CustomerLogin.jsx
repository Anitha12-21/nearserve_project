import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { customerLogin } from "../../services/api";
import { saveSession } from "../../utils/auth";

export default function CustomerLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await customerLogin(form);
      saveSession("customer", res.data);
      navigate("/customer/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-5 col-md-7">
          <div className="ns-card p-4 p-md-5">
            <h3 className="fw-bold text-center mb-1">Welcome back</h3>
            <p className="text-muted text-center mb-4">Login to your customer account</p>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <button className="btn btn-ns-primary w-100" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="text-center mt-4 mb-0">
              New to NearServe? <Link to="/customer/register">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
