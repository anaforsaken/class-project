// App.jsx: defines which page shows for which URL
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      {/* Home "/" sends the user to the dashboard (which then checks login) */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Public pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Private page: only visible when logged in */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Any unknown URL goes back to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
