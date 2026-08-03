import { Navigate } from "react-router-dom";
import { getSession } from "../utils/auth";

// Simple client-side route guard: role is one of "customer" | "provider" | "admin".
export default function ProtectedRoute({ role, redirectTo, children }) {
  const session = getSession(role);

  if (!session) {
    return <Navigate to={redirectTo} replace />;
  }

  return children;
}
