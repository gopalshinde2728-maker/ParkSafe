import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SaveParking from "./pages/SaveParking";
import FindCar from "./pages/FindCar";
import History from "./pages/History";
import Statistics from "./pages/Statistics";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Settings from "./pages/Settings";

import { useAuth } from "./hooks/useAuth";

function SplashScreen() {
  return (
    <div className="splash-screen">

      <img
        src="/parksafe-logo.png"
        alt="ParkSafe"
        className="splash-logo-image"
      />

      <div className="splash-tagline">
        Park it. Remember it. Find it.
      </div>

      <div className="splash-loader"></div>

      <div className="splash-text">
        Loading your parking data...
      </div>

    </div>
  );
}

function App() {
  const { loading } = useAuth();

  useEffect(() => {
    const savedTheme =
      localStorage.getItem("parksafe-theme") || "dark";

    document.documentElement.setAttribute(
      "data-theme",
      savedTheme
    );
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/save-parking" element={<SaveParking />} />
      <Route path="/find-car" element={<FindCar />} />
      <Route path="/history" element={<History />} />
      <Route path="/statistics" element={<Statistics />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/edit-profile" element={<EditProfile />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default App;
