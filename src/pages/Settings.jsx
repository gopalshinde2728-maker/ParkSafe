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
      "Choose Theme : Type Dark or Light",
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
      "ParkSafe v1.0.0`n`nBuilt with React, Firebase, Capacitor and OpenStreetMap."
    );
  }

  return (
    <div className="stats-page">

      <div className="settings-hero-card compact-settings-hero">
        <h3>Settings</h3>

        <p>
          Manage your app preferences and account.
        </p>
      </div>

      <div
        className="glass-card settings-card compact-settings-card"
        onClick={handleNotifications}
        style={{ cursor: "pointer" }}
      >
        <div className="settings-row">
          <div className="settings-left">
            <Bell size={18} />
            <div>
              <div className="settings-title">
                Notifications
              </div>

              <div className="settings-desc">
                Parking reminders enabled
              </div>
            </div>
          </div>

          <ChevronRight size={18} />
        </div>
      </div>

      <div
        className="glass-card settings-card compact-settings-card"
        onClick={handleAppearance}
        style={{ cursor: "pointer" }}
      >
        <div className="settings-row">
          <div className="settings-left">
            <Moon size={18} />
            <div>
              <div className="settings-title">
                Appearance
              </div>

              <div className="settings-desc">
                {theme === "dark"
                  ? "Dark Theme"
                  : "Light Theme"}
              </div>
            </div>
          </div>

          <ChevronRight size={18} />
        </div>
      </div>

      <div
        className="glass-card settings-card compact-settings-card"
        onClick={handleSecurity}
        style={{ cursor: "pointer" }}
      >
        <div className="settings-row">
          <div className="settings-left">
            <Shield size={18} />
            <div>
              <div className="settings-title">
                Security
              </div>

              <div className="settings-desc">
                Password & account protection
              </div>
            </div>
          </div>

          <ChevronRight size={18} />
        </div>
      </div>

      <div
        className="glass-card settings-card compact-settings-card"
        onClick={handleApplication}
        style={{ cursor: "pointer" }}
      >
        <div className="settings-row">
          <div className="settings-left">
            <Smartphone size={18} />
            <div>
              <div className="settings-title">
                Application
              </div>

              <div className="settings-desc">
                ParkSafe v1.0.0
              </div>
            </div>
          </div>

          <ChevronRight size={18} />
        </div>
      </div>

      <div className="glass-card settings-card compact-about-card">
        <div className="settings-left">
          <Info size={18} />
          <div>
            <div className="settings-title">
              About ParkSafe
            </div>

            <div className="settings-desc">
              Park it. Remember it. Find it.
            </div>
          </div>
        </div>
      </div>

      <button
        className="btn-primary full-width compact-logout-btn"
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
