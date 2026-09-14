import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { App as CapacitorApp } from "@capacitor/app";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SaveParking from "./pages/SaveParking";
import FindCar from "./pages/FindCar";
import History from "./pages/History";
import Statistics from "./pages/Statistics";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./hooks/useAuth";

import "leaflet/dist/leaflet.css";
import "./styles/global.css";

function App() {
  const { currentUser } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const listener = CapacitorApp.addListener(
      "backButton",
      () => {
        if (location.pathname !== "/dashboard") {
          navigate("/dashboard");
        } else {
          CapacitorApp.exitApp();
        }
      }
    );

    return () => {
      listener.then((l) => l.remove());
    };
  }, [location.pathname, navigate]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          currentUser
            ? <Navigate to="/dashboard" replace />
            : <Navigate to="/login" replace />
        }
      />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/save-parking"
        element={
          <ProtectedRoute>
            <SaveParking />
          </ProtectedRoute>
        }
      />

      <Route
        path="/find-car"
        element={
          <ProtectedRoute>
            <FindCar />
          </ProtectedRoute>
        }
      />

      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
        }
      />

      <Route
        path="/statistics"
        element={
          <ProtectedRoute>
            <Statistics />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;


