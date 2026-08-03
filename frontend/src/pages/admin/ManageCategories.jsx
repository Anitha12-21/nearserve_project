import { useEffect, useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";
import Loader from "../../components/Loader";
import { getCategories, addCategory, updateCategory, deleteCategory } from "../../services/api";

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState("");
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    getCategories()
      .then((res) => setCategories(res.data))
      .catch(() => setError("Could not load categories."))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    setSaving(true);
    setError("");
    try {
      await addCategory({ category: newCategory.trim() });
      setNewCategory("");
      load();
    } catch (err) {
      setError(err.response?.data?.error || "Could not add category.");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (cat) => {
    setEditingId(cat.categoryid);
    setEditingValue(cat.category);
  };

  const handleUpdate = async (id) => {
    setSaving(true);
    try {
      await updateCategory(id, { category: editingValue });
      setEditingId(null);
      load();
    } catch {
      setError("Could not update category.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    try {
      await deleteCategory(id);
      load();
    } catch {
      setError("Could not delete category.");
    }
  };

  return (
    <div className="d-flex">
      <div className="d-none d-lg-block" style={{ width: 240 }}>
        <AdminSidebar />
      </div>
      <div className="flex-grow-1 container-fluid py-4 px-4">
        <h3 className="fw-bold mb-4">Manage Categories</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="ns-card p-4 mb-4">
          <h6 className="fw-semibold mb-3">Add New Category</h6>
          <form className="d-flex gap-2" onSubmit={handleAdd}>
            <input
              className="form-control"
              placeholder="e.g. Electrician"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
            <button className="btn btn-ns-primary" disabled={saving}>Add</button>
          </form>
        </div>

        {loading && <Loader label="Loading categories..." />}

        {!loading && (
          <div className="ns-card p-3">
            <table className="table align-middle mb-0">
              <thead>
                <tr><th>Category</th><th style={{ width: 220 }}>Actions</th></tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr key={cat.categoryid}>
                    <td>
                      {editingId === cat.categoryid ? (
                        <input
                          className="form-control form-control-sm"
                          value={editingValue}
                          onChange={(e) => setEditingValue(e.target.value)}
                        />
                      ) : (
                        cat.category
                      )}
                    </td>
                    <td>
                      {editingId === cat.categoryid ? (
                        <>
                          <button className="btn btn-sm btn-success me-2" onClick={() => handleUpdate(cat.categoryid)}>Save</button>
                          <button className="btn btn-sm btn-outline-secondary" onClick={() => setEditingId(null)}>Cancel</button>
                        </>
                      ) : (
                        <>
                          <button className="btn btn-sm btn-outline-primary me-2" onClick={() => startEdit(cat)}>Edit</button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(cat.categoryid)}>Delete</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
                {categories.length === 0 && (
                  <tr><td colSpan="2" className="ns-empty-state">No categories yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
