import { useEffect, useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";
import Loader from "../../components/Loader";
import { getAllCustomers, deleteCustomer } from "../../services/api";

export default function ManageCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    getAllCustomers()
      .then((res) => setCustomers(res.data))
      .catch(() => setError("Could not load customers."))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this customer?")) return;
    try {
      await deleteCustomer(id);
      load();
    } catch {
      setError("Could not delete customer.");
    }
  };

  return (
    <div className="d-flex">
      <div className="d-none d-lg-block" style={{ width: 240 }}>
        <AdminSidebar />
      </div>
      <div className="flex-grow-1 container-fluid py-4 px-4">
        <h3 className="fw-bold mb-4">Manage Customers</h3>

        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <Loader label="Loading customers..." />}

        {!loading && (
          <div className="ns-card p-3">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Name</th><th>Email</th><th>Phone</th><th>City</th><th style={{ width: 120 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.custid}>
                    <td>{c.custname}</td>
                    <td>{c.email}</td>
                    <td>{c.phone}</td>
                    <td>{c.city}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(c.custid)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {customers.length === 0 && (
                  <tr><td colSpan="5" className="ns-empty-state">No customers registered yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
