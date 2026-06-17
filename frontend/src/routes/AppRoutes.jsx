import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import AdminDashboard from "../pages/AdminDashboard";
import UserDashboard from "../pages/UserDashboard";
import OwnerDashboard from "../pages/OwnerDashboard";
import UserDetails from "../pages/UserDetails";
import ForgotPassword from "../pages/ForgotPassword";
import ChangePassword from "../pages/ChangePassword";
import NotFound from "../pages/NotFound";
import ProtectedRoute from "../components/ProtectedRoute";

function AppRoutes() {
  const token =
    localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="*"
          element={<NotFound />}
        />

        {/* Public Routes */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* Admin Routes */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute
              allowedRole="ADMIN"
            >
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users/:id"
          element={
            <ProtectedRoute
              allowedRole="ADMIN"
            >
              <UserDetails />
            </ProtectedRoute>
          }
        />

        {/* User Routes */}

        <Route
          path="/user"
          element={
            <ProtectedRoute
              allowedRole="USER"
            >
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        {/* Store Owner Routes */}

        <Route
          path="/owner"
          element={
            <ProtectedRoute
              allowedRole="STORE_OWNER"
            >
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />

        {/* Change Password */}

        <Route
          path="/change-password"
          element={
            token ? (
              <ChangePassword />
            ) : (
              <Login />
            )
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;