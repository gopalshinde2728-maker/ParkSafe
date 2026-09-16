import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";
import { App as CapacitorApp } from "@capacitor/app";
import {
  User,
  Mail,
  Activity,
  BarChart3,
  History,
  Shield,
  Info,
  KeyRound,
  LogOut
} from "lucide-react";

import { auth } from "../firebase/config";
import { useAuth } from "../hooks/useAuth";
import {
  getParkingHistory,
  getActiveParking
} from "../services/parkingService";

function Profile() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [totalSessions, setTotalSessions] = useState(0);
  const [activeSession, setActiveSession] = useState(false);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    async function loadData() {
      if (!currentUser) return;

      const history = await getParkingHistory(currentUser.uid);
      const active = await getActiveParking(currentUser.uid);

      setTotalSessions(history.length);
      setActiveSession(!!active);
      setLoading(false);
    }

    loadData();
  }, [currentUser]);

  async function handlePasswordReset() {
    try {
      await sendPasswordResetEmail(auth, currentUser.email);
      alert("Password reset email sent successfully.");
    } catch {
      alert("Unable to send password reset email.");
    }
  }

  async function handleLogout() {
    await auth.signOut();
    navigate("/login");
  }

  const initials = currentUser?.email
    ? currentUser.email.slice(0, 2).toUpperCase()
    : "U";

  const createdDate =
    currentUser?.metadata?.creationTime
      ? new Date(
          currentUser.metadata.creationTime
        ).toLocaleDateString()
      : "Not Available";

  return (
    <div className="stats-page">
      <div className="page-header">
        <button
          className="btn-back"
          onClick={() => navigate("/dashboard")}
        >
          Back
        </button>

        <h2>Profile</h2>
      </div>

      <div className="profile-hero-card">
        <div className="profile-avatar">{initials}</div>

        <h3 className="profile-name">
          {currentUser?.displayName || "ParkSafe User"}
        </h3>

        <p className="profile-email">
          {currentUser?.email}
        </p>

        <button
          className="btn-primary"
          style={{
            marginTop: "16px",
            width: "100%"
          }}
          onClick={() => navigate("/edit-profile")}
        >
          <User
            size={16}
            style={{
              marginRight: "8px",
              verticalAlign: "-3px"
            }}
          />
          Edit Profile
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon stat-icon--cyan">
            <BarChart3 size={18} />
          </div>

          <div className="stat-value">
            {loading ? "..." : totalSessions}
          </div>

          <div className="stat-label">
            Total Sessions
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon--green">
            <Activity size={18} />
          </div>

          <div className="stat-value">
            {activeSession ? "Yes" : "No"}
          </div>

          <div className="stat-label">
            Active Session
          </div>
        </div>
      </div>

      <div className="glass-card profile-card">
        <h3>
          <Mail size={18} />
          Account Information
        </h3>

        <p className="history-detail">
          <strong>Email:</strong> {currentUser?.email}
        </p>

        <p className="history-detail">
          <strong>Display Name:</strong>{" "}
          {currentUser?.displayName || "Not Set"}
        </p>

        <p className="history-detail">
          <strong>Account Created:</strong> {createdDate}
        </p>

        <p className="history-detail">
          <strong>App Version:</strong> 1.0.0
        </p>
      </div>

      <div className="glass-card profile-card">
        <h3>
          <Shield size={18} />
          Security
        </h3>

        <button
          className="btn-primary full-width"
          onClick={handlePasswordReset}
        >
          <KeyRound
            size={16}
            style={{
              marginRight: "8px",
              verticalAlign: "-3px"
            }}
          />
          Change Password
        </button>
      </div>

      <div className="glass-card profile-card">
        <h3>
          <User size={18} />
          Quick Actions
        </h3>

        <div className="action-grid">
          <button
            className="action-card"
            onClick={() => navigate("/history")}
          >
            <div className="action-icon action-icon--history">
              <History size={18} />
            </div>

            <div>
              <div className="action-card-title">
                History
              </div>

              <div className="action-card-desc">
                View parking history
              </div>
            </div>
          </button>

          <button
            className="action-card"
            onClick={() => navigate("/statistics")}
          >
            <div className="action-icon action-icon--stats">
              <BarChart3 size={18} />
            </div>

            <div>
              <div className="action-card-title">
                Statistics
              </div>

              <div className="action-card-desc">
                Parking insights
              </div>
            </div>
          </button>
        </div>
      </div>

      <div className="glass-card profile-card">
        <h3>
          <Info size={18} />
          About ParkSafe
        </h3>

        <p className="history-detail">
          Park it. Remember it. Find it.
        </p>

        <p className="history-detail">
          Smart parking memory application built using React, Firebase, Capacitor and OpenStreetMap.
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

export default Profile;
