import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import { useAuth } from "../hooks/useAuth";
import {
  getActiveParking,
  endParking,
  getParkingHistory
} from "../services/parkingService";
import { formatTimeAgo } from "../utils/dateUtils";
import { requestNotificationPermission } from "../utils/notificationUtils";
import { LogOut, Gauge, Car, Clock, MapPin, Navigation, History as HistoryIcon, BarChart3, User, Settings as SettingsIcon } from "lucide-react";

function Dashboard() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [activeParking, setActiveParking] = useState(null);
  const [totalHistory, setTotalHistory] = useState(0);
  const [loading, setLoading] = useState(true);

  async function loadData() {
    if (currentUser) {
      const parking = await getActiveParking(currentUser.uid);
      const history = await getParkingHistory(currentUser.uid);

      setActiveParking(parking);
      setTotalHistory(history.length);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadData();
    requestNotificationPermission();
  }, [currentUser]);

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  async function handleEndParking() {
    if (!activeParking) return;

    const confirmed = window.confirm(
      "End current parking session?"
    );

    if (!confirmed) return;

    await endParking(activeParking.id);
    await loadData();
  }

  const initials = getInitials(currentUser?.email);

  return (
    <div className="dashboard-page">

      {/* ---------------- Premium Header ---------------- */}
      <div className="dashboard-topbar">
        <div className="dashboard-topbar-row">
          <div>
            <h1>ParkSafe</h1>
            <p>Park it. Remember it. Find it.</p>
          </div>

          <div className="header-actions">
            <div className="header-avatar">{initials}</div>
            <button
              className="icon-btn"
              onClick={handleLogout}
              type="button"
              aria-label="Logout"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </div>

      <main className="dashboard-content">

        {/* ---------------- Account info ---------------- */}
        <div
          className="glass-card"
          style={{
            borderRadius: "18px",
            padding: "20px",
            marginTop: "-24px",
            marginBottom: "20px"
          }}
        >
          <h3>Account Information</h3>
          <p className="welcome-text">{currentUser?.email}</p>
        </div>

        {/* ---------------- Stat cards ---------------- */}
        <div className="stats-grid" style={{ marginBottom: "20px" }}>
          <div className="stat-card">
            <div className="stat-icon stat-icon--cyan">
              <Gauge size={18} />
            </div>
            <div className="stat-value">{totalHistory}</div>
            <div className="stat-label">Total Parking Sessions</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-icon--blue">
              <Car size={18} />
            </div>
            <div className="stat-value">{activeParking ? "1" : "0"}</div>
            <div className="stat-label">Active Session</div>
          </div>
        </div>

        {/* ---------------- Active parking / empty state ---------------- */}
        {loading ? (
          <p className="welcome-text">Loading...</p>
        ) : activeParking ? (
          <div className="active-parking-card">
            <span className="live-badge">
              <span className="badge-dot-live" />
              Active
            </span>

            <h3 className="active-parking-title" style={{ marginTop: "12px" }}>
              Active Parking Session
            </h3>

            <p className="active-parking-time">
              <Clock size={14} />
              Parked {formatTimeAgo(activeParking.createdAt)}
            </p>

            {activeParking.floor && (
              <p className="active-parking-floor">
                <MapPin size={14} />
                Location: {activeParking.floor}
              </p>
            )}

            <button
              className="btn-primary full-width"
              style={{ marginTop: "10px" }}
              onClick={() => navigate("/find-car")}
            >
              <Navigation size={16} style={{ verticalAlign: "-3px", marginRight: "6px" }} />
              Find My Vehicle
            </button>

            <button
              className="btn-secondary full-width"
              onClick={handleEndParking}
              style={{ marginTop: "10px" }}
            >
              End Parking Session
            </button>
          </div>
        ) : (
          <div className="empty-state-card">
            <h3 className="empty-state-title">No Active Parking Session</h3>
            <p className="empty-state-desc">
              Save your vehicle location and access it anytime.
            </p>

            <button
              className="btn-primary"
              style={{ marginTop: "18px" }}
              onClick={() => navigate("/save-parking")}
            >
              <MapPin size={16} style={{ verticalAlign: "-3px", marginRight: "6px" }} />
              Save Parking Now
            </button>
          </div>
        )}

        {/* ---------------- Quick actions ---------------- */}
        <div className="section-title">Quick Actions</div>
        <div className="action-grid">
          <button
            type="button"
            className="action-card"
            onClick={() => navigate("/save-parking")}
          >
            <div className="action-icon action-icon--save">
              <MapPin size={18} />
            </div>
            <div>
              <div className="action-card-title">Save Parking</div>
              <div className="action-card-desc">Capture your spot</div>
            </div>
          </button>

          <button
            type="button"
            className="action-card"
            onClick={() => navigate("/find-car")}
          >
            <div className="action-icon action-icon--find">
              <Car size={18} />
            </div>
            <div>
              <div className="action-card-title">Find Vehicle</div>
              <div className="action-card-desc">Navigate back to it</div>
            </div>
          </button>

          <button
            type="button"
            className="action-card"
            onClick={() => navigate("/history")}
          >
            <div className="action-icon action-icon--history">
              <HistoryIcon size={18} />
            </div>
            <div>
              <div className="action-card-title">History</div>
              <div className="action-card-desc">Past sessions</div>
            </div>
          </button>

          <button
            type="button"
            className="action-card"
            onClick={() => navigate("/statistics")}
          >
            <div className="action-icon action-icon--stats">
              <BarChart3 size={18} />
            </div>
            <div>
              <div className="action-card-title">Statistics</div>
              <div className="action-card-desc">Your parking insights</div>
            </div>
          </button>

          <button
            type="button"
            className="action-card"
            onClick={() => navigate("/profile")}
          >
            <div className="action-icon action-icon--save">
              <User size={18} />
            </div>
            <div>
              <div className="action-card-title">Profile</div>
              <div className="action-card-desc">Manage account</div>
            </div>
          </button>

          <button
            type="button"
            className="action-card"
            onClick={() => navigate("/settings")}
          >
            <div className="action-icon action-icon--find">
              <SettingsIcon size={18} />
            </div>
            <div>
              <div className="action-card-title">Settings</div>
              <div className="action-card-desc">App preferences</div>
            </div>
          </button>
        </div>

      </main>
    </div>
  );
}

function getInitials(email) {
  if (!email) return "U";
  return email.slice(0, 2).toUpperCase();
}

export default Dashboard;


