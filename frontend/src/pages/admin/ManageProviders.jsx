import { useEffect, useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";
import Loader from "../../components/Loader";
import { getAllProviders, getPendingProviders, approveProvider, rejectProvider } from "../../services/api";

export default function ManageProviders() {
  const [tab, setTab] = useState("all");
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actingId, setActingId] = useState(null);

  const load = () => {
    setLoading(true);
    const request = tab === "pending" ? getPendingProviders() : getAllProviders();
    request
      .then((res) => setProviders(res.data))
      .catch(() => setError("Could not load providers."))
      .finally(() => setLoading(false));
  };

  useEffect(load, [tab]);

  const handleAction = async (action, id) => {
    setActingId(id);
    try {
      if (action === "approve") await approveProvider(id);
      if (action === "reject") await rejectProvider(id);
      load();
    } catch {
      setError("Action failed.");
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
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold mb-0">Manage Providers</h3>
          <div className="btn-group">
            <button className={`btn btn-sm ${tab === "all" ? "btn-ns-primary" : "btn-ns-outline"}`} onClick={() => setTab("all")}>All</button>
            <button className={`btn btn-sm ${tab === "pending" ? "btn-ns-primary" : "btn-ns-outline"}`} onClick={() => setTab("pending")}>Pending Approval</button>
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <Loader label="Loading providers..." />}

        {!loading && (
          <div className="ns-card p-3">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Name</th><th>Category</th><th>City</th><th>Fee</th><th>Experience</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {providers.map((p) => (
                  <tr key={p.providerid}>
                    <td>{p.name}<br /><small className="text-muted">{p.email}</small></td>
                    <td>{p.categoryName}</td>
                    <td>{p.city}</td>
                    <td>₹{p.fee}</td>
                    <td>{p.experience} yrs</td>
                    <td><span className={`status-badge status-${p.status}`}>{p.status}</span></td>
                    <td>
                      {p.status === "Pending" && (
                        <>
                          <button className="btn btn-sm btn-success me-2" disabled={actingId === p.providerid} onClick={() => handleAction("approve", p.providerid)}>Approve</button>
                          <button className="btn btn-sm btn-outline-danger" disabled={actingId === p.providerid} onClick={() => handleAction("reject", p.providerid)}>Reject</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
                {providers.length === 0 && (
                  <tr><td colSpan="7" className="ns-empty-state">No providers found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
