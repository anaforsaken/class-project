// ProtectedRoute: a guard that only lets logged-in users see its children
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  // Logged in -> show the page. Not logged in -> redirect to /login.
  return user ? children : <Navigate to="/login" replace />;
}
