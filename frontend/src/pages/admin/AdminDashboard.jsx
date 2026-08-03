import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminSidebar from "../../components/AdminSidebar";
import Loader from "../../components/Loader";
import {
  getAllCustomers,
  getAllProviders,
  getAllBookings,
  getCategories,
} from "../../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getAllCustomers(), getAllProviders(), getAllBookings(), getCategories()])
      .then(([customers, providers, bookings, categories]) => {
        setStats({
          customers: customers.data.length,
          providers: providers.data.length,
          bookings: bookings.data.length,
          categories: categories.data.length,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: "Total Customers", value: stats?.customers, icon: "bi-people", link: "/admin/customers" },
    { label: "Total Providers", value: stats?.providers, icon: "bi-person-badge", link: "/admin/providers" },
    { label: "Total Bookings", value: stats?.bookings, icon: "bi-calendar3", link: "/admin/bookings" },
    { label: "Total Categories", value: stats?.categories, icon: "bi-grid", link: "/admin/categories" },
  ];

  return (
    <div className="d-flex">
      <div className="d-none d-lg-block" style={{ width: 240 }}>
        <AdminSidebar />
      </div>
      <div className="flex-grow-1 container-fluid py-4 px-4">
        <h3 className="fw-bold mb-4">Admin Dashboard</h3>

        {loading ? (
          <Loader label="Loading dashboard..." />
        ) : (
          <div className="row g-4 mb-4">
            {cards.map((c) => (
              <div className="col-md-3 col-6" key={c.label}>
                <Link to={c.link} className="text-decoration-none">
                  <div className="ns-card p-4 text-center">
                    <div className="category-icon-circle"><i className={`bi ${c.icon}`} /></div>
                    <h3 className="fw-bold mb-0">{c.value}</h3>
                    <p className="text-muted mb-0">{c.label}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="row g-4">
          <div className="col-md-6">
            <div className="ns-card p-4">
              <h6 className="fw-semibold mb-3">Manage Categories & Providers</h6>
              <p className="text-muted mb-3">
                Add new service categories and approve or reject provider applications.
              </p>
              <Link to="/admin/categories" className="btn btn-ns-outline btn-sm me-2">Categories</Link>
              <Link to="/admin/providers" className="btn btn-ns-outline btn-sm">Providers</Link>
            </div>
          </div>
          <div className="col-md-6">
            <div className="ns-card p-4">
              <h6 className="fw-semibold mb-3">Manage Customers & Bookings</h6>
              <p className="text-muted mb-3">
                Review registered customers and track booking activity across the platform.
              </p>
              <Link to="/admin/customers" className="btn btn-ns-outline btn-sm me-2">Customers</Link>
              <Link to="/admin/bookings" className="btn btn-ns-outline btn-sm">Bookings</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
