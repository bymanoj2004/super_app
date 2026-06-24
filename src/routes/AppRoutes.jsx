import { Navigate, Route, Routes } from "react-router-dom";
import Register from "../pages/Register.jsx";
import Categories from "../pages/Categories.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Movies from "../pages/Movies.jsx";
import { useStore } from "../store/useStore.js";

function ProtectedRoute({ children, requireCategories = false }) {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);
  const hasUser = Boolean(user.name && user.username && user.email && user.mobile);
  const hasCategories = categories.length >= 3;

  if (!hasUser) return <Navigate to="/" replace />;
  if (requireCategories && !hasCategories) return <Navigate to="/categories" replace />;
  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route
        path="/categories"
        element={
          <ProtectedRoute>
            <Categories />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute requireCategories>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/movies"
        element={
          <ProtectedRoute requireCategories>
            <Movies />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
