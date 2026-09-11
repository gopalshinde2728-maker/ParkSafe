import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getParkingHistory } from "../services/parkingService";

function Statistics() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function computeStats() {
      if (!currentUser) return;
      const history = await getParkingHistory(currentUser.uid);

      const totalParkings = history.length;

      const floorCounts = {};
      history.forEach((item) => {
        if (item.floor) {
          floorCounts[item.floor] = (floorCounts[item.floor] || 0) + 1;
        }
      });
      let mostUsedFloor = "N/A";
      let maxCount = 0;
      for (const floor in floorCounts) {
        if (floorCounts[floor] > maxCount) {
          maxCount = floorCounts[floor];
          mostUsedFloor = floor;
        }
      }

      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const thisWeekCount = history.filter((item) => {
        if (!item.createdAt) return false;
        const d = item.createdAt.toDate ? item.createdAt.toDate() : new Date(item.createdAt);
        return d >= weekAgo;
      }).length;

      const withPhoto = history.filter((item) => item.photoURL).length;

      setStats({ totalParkings, mostUsedFloor, thisWeekCount, withPhoto });
      setLoading(false);
    }
    computeStats();
  }, [currentUser]);

  return (
    <div className="stats-page">
      <div className="page-header">
        <button className="btn-back" onClick={() => navigate("/dashboard")}>Back</button>
        <h2>Parking Statistics</h2>
      </div>

      {loading ? (
        <p className="welcome-text">Loading...</p>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <p className="stat-value">{stats.totalParkings}</p>
            <p className="stat-label">Total Parkings</p>
          </div>
          <div className="stat-card">
            <p className="stat-value">{stats.thisWeekCount}</p>
            <p className="stat-label">This Week</p>
          </div>
          <div className="stat-card">
            <p className="stat-value">{stats.mostUsedFloor}</p>
            <p className="stat-label">Most Used Floor</p>
          </div>
          <div className="stat-card">
            <p className="stat-value">{stats.withPhoto}</p>
            <p className="stat-label">With Photo</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Statistics;
