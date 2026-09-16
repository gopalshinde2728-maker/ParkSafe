import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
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

      <div className="glass-card settings-card">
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

      <div className="glass-card settings-card">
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
              Premium Dark Theme
            </div>
          </div>

          <ChevronRight size={18} />
        </div>
      </div>

      <div className="glass-card settings-card">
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

      <div className="glass-card settings-card">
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
