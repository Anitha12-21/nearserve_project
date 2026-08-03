import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCategories } from "../../services/api";
import Loader from "../../components/Loader";

const CATEGORY_ICONS = {
  Electrician: "bi-lightning-charge",
  Plumber: "bi-wrench-adjustable",
  Cleaning: "bi-stars",
  "AC Repair": "bi-snow",
  Carpenter: "bi-hammer",
  Painter: "bi-brush",
};

function iconFor(name) {
  return CATEGORY_ICONS[name] || "bi-tools";
}

export default function ViewCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data))
      .catch(() => setError("Could not load categories. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container py-5">
      <h3 className="fw-bold mb-4">Explore Categories</h3>

      {loading && <Loader label="Loading categories..." />}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && categories.length === 0 && (
        <div className="ns-empty-state">
          <i className="bi bi-inbox display-4 d-block mb-2" />
          No categories available right now.
        </div>
      )}

      <div className="row g-4">
        {categories.map((cat) => (
          <div className="col-md-3 col-6" key={cat.categoryid}>
            <div className="ns-card text-center p-4 h-100">
              <div className="category-icon-circle">
                <i className={`bi ${iconFor(cat.category)}`} />
              </div>
              <h6 className="fw-semibold mb-3">{cat.category}</h6>
              <button
                className="btn btn-ns-outline btn-sm"
                onClick={() =>
                  navigate(`/customer/providers?categoryId=${cat.categoryid}&categoryName=${encodeURIComponent(cat.category)}`)
                }
              >
                Explore
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
