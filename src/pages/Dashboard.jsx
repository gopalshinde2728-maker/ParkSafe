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

  return (
    <div className="dashboard-page">

      <div
        style={{
          background: "linear-gradient(135deg,#2563eb,#3b82f6)",
          color: "white",
          padding: "28px",
          borderBottomLeftRadius: "24px",
          borderBottomRightRadius: "24px"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div>
            <h1 style={{ marginBottom: "6px" }}>
              ParkSafe
            </h1>

            <p>
              Park it. Remember it. Find it.
            </p>
          </div>

          <button
            className="btn-secondary"
            onClick={handleLogout}
            style={{ background: "white" }}
          >
            Logout
          </button>
        </div>
      </div>

      <main className="dashboard-content">

        <div
          className="glass-card"
          style={{
            borderRadius: "18px",
            padding: "20px",
            marginTop: "-20px",
            marginBottom: "20px"
          }}
        >
          <h3>
            Account Information
          </h3>

          <p className="welcome-text">
            {currentUser?.email}
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
            marginBottom: "20px"
          }}
        >
          <div className="stat-card">
            <div className="stat-value">
              {totalHistory}
            </div>

            <div className="stat-label">
              Total Parking Sessions
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-value">
              {activeParking ? "1" : "0"}
            </div>

            <div className="stat-label">
              Active Session
            </div>
          </div>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : activeParking ? (
          <div className="active-parking-card">

            <h3>
              Active Parking Session
            </h3>

            <p style={{ marginTop: "10px" }}>
              Parked {formatTimeAgo(activeParking.createdAt)}
            </p>

            {activeParking.floor && (
              <p style={{ marginTop: "8px" }}>
                Location: {activeParking.floor}
              </p>
            )}

            <button
              className="btn-primary full-width"
              onClick={() => navigate("/find-car")}
            >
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

            <h3>
              No Active Parking Session
            </h3>

            <p className="empty-state-desc">
              Save your vehicle location and access it anytime.
            </p>

          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
            marginTop: "20px"
          }}
        >
          <button
            className="btn-primary"
            onClick={() => navigate("/save-parking")}
          >
            Save Parking
          </button>

          <button
            className="btn-secondary"
            onClick={() => navigate("/find-car")}
          >
            Find Vehicle
          </button>

          <button
            className="btn-secondary"
            onClick={() => navigate("/history")}
          >
            History
          </button>

          <button
            className="btn-secondary"
            onClick={() => navigate("/statistics")}
          >
            Statistics
          </button>
        </div>

      </main>
    </div>
  );
}

export default Dashboard;
