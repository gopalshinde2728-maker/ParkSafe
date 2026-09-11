import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SaveParking from "./pages/SaveParking";
import FindCar from "./pages/FindCar";
import History from "./pages/History";
import Statistics from "./pages/Statistics";
import ProtectedRoute from "./components/ProtectedRoute";
import "leaflet/dist/leaflet.css";
import "./styles/global.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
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
    </Routes>
  );
}

export default App;
