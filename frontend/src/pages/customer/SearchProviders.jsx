import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getProvidersByCategory, getCategories } from "../../services/api";
import Loader from "../../components/Loader";

export default function SearchProviders() {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get("categoryId");
  const categoryName = searchParams.get("categoryName");

  const [providers, setProviders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(categoryId || "");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getCategories().then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!selectedCategory) {
      setLoading(false);
      return;
    }
    setLoading(true);
    getProvidersByCategory(selectedCategory)
      .then((res) => setProviders(res.data))
      .catch(() => setError("Could not load providers."))
      .finally(() => setLoading(false));
  }, [selectedCategory]);

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <h3 className="fw-bold mb-0">
          {categoryName ? `${categoryName} Providers` : "Find Providers"}
        </h3>
        <select
          className="form-select w-auto"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">Select a category</option>
          {categories.map((c) => (
            <option key={c.categoryid} value={c.categoryid}>
              {c.category}
            </option>
          ))}
        </select>
      </div>

      {loading && <Loader label="Loading providers..." />}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && selectedCategory && providers.length === 0 && (
        <div className="ns-empty-state">
          <i className="bi bi-person-x display-4 d-block mb-2" />
          No providers found in this category yet.
        </div>
      )}

      {!selectedCategory && !loading && (
        <div className="ns-empty-state">
          <i className="bi bi-funnel display-4 d-block mb-2" />
          Select a category above to see available providers.
        </div>
      )}

      <div className="row g-4">
        {providers.map((p) => (
          <div className="col-md-4 col-sm-6" key={p.providerid}>
            <div className="ns-card p-4 h-100 d-flex flex-column">
              <div className="d-flex align-items-center mb-3">
                <div
                  className="rounded-circle bg-light d-flex align-items-center justify-content-center me-3"
                  style={{ width: 48, height: 48 }}
                >
                  <i className="bi bi-person fs-4 text-primary" />
                </div>
                <div>
                  <h6 className="fw-semibold mb-0">{p.name}</h6>
                  <small className="text-muted">{p.categoryName}</small>
                </div>
              </div>
              <p className="mb-1">
                <i className="bi bi-geo-alt me-1 text-muted" /> {p.city}
              </p>
              <p className="mb-1">
                <i className="bi bi-briefcase me-1 text-muted" />
                {p.experience} yrs experience
              </p>
              <p className="mb-1 fw-semibold">
                <i className="bi bi-currency-rupee me-1 text-muted" />
                ₹{p.fee}
              </p>
              <button
                className="btn btn-ns-primary mt-auto"
                onClick={() => navigate(`/customer/book/${p.providerid}`)}
              >
                Book
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
