import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut, sendPasswordResetEmail } from "firebase/auth";
import { App as CapacitorApp } from "@capacitor/app";
import {
  Bell,
  Moon,
  Shield,
  Info,
  LogOut,
  Smartphone,
  ChevronRight
} from "lucide-react";

import { auth } from "../firebase/config";

function Settings() {
  const navigate = useNavigate();

  const [theme, setTheme] = useState(
    localStorage.getItem("parksafe-theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );

    localStorage.setItem(
      "parksafe-theme",
      theme
    );
  }, [theme]);

  useEffect(() => {
    const listener = CapacitorApp.addListener(
      "backButton",
      () => {
        navigate("/dashboard");
      }
    );

    return () => {
      listener.then((l) => l.remove());
    };
  }, [navigate]);

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  function handleNotifications() {
    alert(
      "Parking reminders are enabled and managed automatically when you save a parking session."
    );
  }

  function handleAppearance() {
    const choice = window.prompt(
      "Choose Theme:\n\nType Dark or Light",
      theme.toUpperCase()
    );

    if (!choice) return;

    const value = choice.toLowerCase();

    if (value === "dark" || value === "light") {
      setTheme(value);

      alert(
        value === "dark"
          ? "Dark Theme Activated"
          : "Light Theme Activated"
      );
    }
  }

  async function handleSecurity() {
    const confirmed = window.confirm(
      "Send password reset email to your registered account?"
    );

    if (!confirmed) return;

    try {
      await sendPasswordResetEmail(
        auth,
        auth.currentUser.email
      );

      alert(
        "Password reset email sent successfully."
      );
    } catch {
      alert(
        "Unable to send password reset email."
      );
    }
  }

  function handleApplication() {
    alert(
      "ParkSafe v1.0.0\n\nBuilt with React, Firebase, Capacitor and OpenStreetMap."
    );
  }

  return (
    <div className="stats-page">

      <div className="page-header">
        <button
          className="btn-back"
          onClick={() => navigate("/dashboard")}
        >
          Back
        </button>

        <h2>Settings</h2>
      </div>

      <div className="settings-hero-card">
        <h3>ParkSafe Settings</h3>

        <p>
          Manage preferences, privacy and
          application information.
        </p>
      </div>

      <div
        className="glass-card settings-card"
        onClick={handleNotifications}
        style={{ cursor: "pointer" }}
      >
        <h3>
          <Bell size={18} />
          Notifications
        </h3>

        <div className="settings-row">
          <div>
            <div className="settings-title">
              Parking Reminders
            </div>

            <div className="settings-desc">
              Notifications enabled
            </div>
          </div>

          <ChevronRight size={18} />
        </div>
      </div>

      <div
        className="glass-card settings-card"
        onClick={handleAppearance}
        style={{ cursor: "pointer" }}
      >
        <h3>
          <Moon size={18} />
          Appearance
        </h3>

        <div className="settings-row">
          <div>
            <div className="settings-title">
              Theme
            </div>

            <div className="settings-desc">
              {theme === "dark"
                ? "Dark Theme"
                : "Light Theme"}
            </div>
          </div>

          <ChevronRight size={18} />
        </div>
      </div>

      <div
        className="glass-card settings-card"
        onClick={handleSecurity}
        style={{ cursor: "pointer" }}
      >
        <h3>
          <Shield size={18} />
          Privacy & Security
        </h3>

        <div className="settings-row">
          <div>
            <div className="settings-title">
              Account Security
            </div>

            <div className="settings-desc">
              Protected by Firebase Auth
            </div>
          </div>

          <ChevronRight size={18} />
        </div>
      </div>

      <div
        className="glass-card settings-card"
        onClick={handleApplication}
        style={{ cursor: "pointer" }}
      >
        <h3>
          <Smartphone size={18} />
          Application
        </h3>

        <div className="settings-row">
          <div>
            <div className="settings-title">
              Version
            </div>

            <div className="settings-desc">
              ParkSafe v1.0.0
            </div>
          </div>

          <ChevronRight size={18} />
        </div>
      </div>

      <div className="glass-card settings-card">
        <h3>
          <Info size={18} />
          About ParkSafe
        </h3>

        <p className="history-detail">
          Park it. Remember it. Find it.
        </p>

        <p className="history-detail">
          Smart vehicle parking memory application built for malls,
          hospitals, stations, colleges and large parking areas.
        </p>
      </div>

      <button
        className="btn-primary full-width"
        style={{ marginTop: "20px" }}
        onClick={handleLogout}
      >
        <LogOut
          size={16}
          style={{
            marginRight: "8px",
            verticalAlign: "-3px"
          }}
        />
        Logout
      </button>

    </div>
  );
}

export default Settings;
