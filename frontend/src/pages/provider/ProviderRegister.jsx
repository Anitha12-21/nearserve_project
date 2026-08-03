import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { providerRegister, getCategories } from "../../services/api";

export default function ProviderRegister() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    city: "",
    fee: "",
    experience: "",
    categoryid: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getCategories().then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (
      !form.name || !form.email || !form.phone || !form.password ||
      !form.city || !form.fee || !form.experience || !form.categoryid
    ) {
      return "All fields are required.";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      return "Please enter a valid email address.";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setLoading(true);
    try {
      await providerRegister(
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
          city: form.city,
          fee: Number(form.fee),
          experience: Number(form.experience),
        },
        Number(form.categoryid)
      );
      setSuccess("Registration successful! Your account is pending admin approval.");
      setTimeout(() => navigate("/provider/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="ns-card p-4 p-md-5">
            <h3 className="fw-bold text-center mb-1">Join as a Provider</h3>
            <p className="text-muted text-center mb-4">
              Grow your business with local customers
            </p>

            {error && <div className="alert alert-danger py-2">{error}</div>}
            {success && <div className="alert alert-success py-2">{success}</div>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Full Name</label>
                  <input className="form-control" name="name" value={form.name} onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Phone</label>
                  <input className="form-control" name="phone" value={form.phone} onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">City</label>
                  <input className="form-control" name="city" value={form.city} onChange={handleChange} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Price (₹)</label>
                  <input type="number" className="form-control" name="fee" value={form.fee} onChange={handleChange} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Experience (yrs)</label>
                  <input type="number" className="form-control" name="experience" value={form.experience} onChange={handleChange} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Category</label>
                  <select className="form-select" name="categoryid" value={form.categoryid} onChange={handleChange}>
                    <option value="">Select</option>
                    {categories.map((c) => (
                      <option key={c.categoryid} value={c.categoryid}>{c.category}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-ns-primary w-100 mt-4" disabled={loading}>
                {loading ? "Creating account..." : "Register"}
              </button>
            </form>

            <p className="text-center mt-4 mb-0">
              Already registered? <Link to="/provider/login">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
