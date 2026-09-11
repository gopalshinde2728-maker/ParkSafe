import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import { useAuth } from "../hooks/useAuth";
import { getActiveParking } from "../services/parkingService";
import { formatTimeAgo } from "../utils/dateUtils";
import { requestNotificationPermission } from "../utils/notificationUtils";

function Dashboard() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [activeParking, setActiveParking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchParking() {
      if (currentUser) {
        const parking = await getActiveParking(currentUser.uid);
        setActiveParking(parking);
      }
      setLoading(false);
    }
    fetchParking();
    requestNotificationPermission();
  }, [currentUser]);

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h2>ParkSafe</h2>
        <button className="btn-secondary" onClick={handleLogout}>Logout</button>
      </header>
      <main className="dashboard-content">
        <p className="welcome-text">Welcome, {currentUser?.email}</p>

        {loading ? (
          <p className="welcome-text">Loading...</p>
        ) : activeParking ? (
          <div className="active-parking-card">
            <p className="active-parking-title">Vehicle Parked</p>
            <p className="active-parking-time">{formatTimeAgo(activeParking.createdAt)}</p>
            {activeParking.floor && <p className="active-parking-floor">Floor/Slot: {activeParking.floor}</p>}
            <button className="btn-primary full-width" onClick={() => navigate("/find-car")}>
              Find My Car
            </button>
          </div>
        ) : (
          <div className="empty-state-card">
            <p className="empty-state-title">No active parking.</p>
            <p className="empty-state-desc">Save your parking location to find your vehicle later.</p>
          </div>
        )}

        <button className="btn-primary full-width save-parking-btn" onClick={() => navigate("/save-parking")}>
          + Save Parking
        </button>
        <div className="dashboard-links">
          <button className="btn-secondary" onClick={() => navigate("/history")}>
            Parking History
          </button>
          <button className="btn-secondary" onClick={() => navigate("/statistics")}>
            Statistics
          </button>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
