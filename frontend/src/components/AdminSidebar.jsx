import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
  const linkClass = ({ isActive }) => (isActive ? "active" : "");

  return (
    <div className="ns-sidebar py-4">
      <NavLink to="/admin/dashboard" className={linkClass} end>
        <i className="bi bi-speedometer2 me-2" /> Dashboard
      </NavLink>
      <NavLink to="/admin/categories" className={linkClass}>
        <i className="bi bi-grid me-2" /> Categories
      </NavLink>
      <NavLink to="/admin/providers" className={linkClass}>
        <i className="bi bi-person-badge me-2" /> Providers
      </NavLink>
      <NavLink to="/admin/customers" className={linkClass}>
        <i className="bi bi-people me-2" /> Customers
      </NavLink>
      <NavLink to="/admin/bookings" className={linkClass}>
        <i className="bi bi-calendar3 me-2" /> Bookings
      </NavLink>
    </div>
  );
}
