import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getParkingHistory, getActiveParking } from "../services/parkingService";

function Profile() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [totalSessions, setTotalSessions] = useState(0);
  const [activeSession, setActiveSession] = useState(false);

  useEffect(() => {
    async function loadData() {
      if (!currentUser) return;

      const history = await getParkingHistory(currentUser.uid);
      const active = await getActiveParking(currentUser.uid);

      setTotalSessions(history.length);
      setActiveSession(!!active);
    }

    loadData();
  }, [currentUser]);

  return (
    <div className="stats-page">
      <div className="page-header">
        <button className="btn-back" onClick={() => navigate("/dashboard")}>
          Back
        </button>
        <h2>Profile</h2>
      </div>

      <div className="glass-card" style={{ padding: "20px" }}>
        <h3>Account Information</h3>

        <p className="history-detail">
          <strong>Email:</strong> {currentUser?.email}
        </p>

        <p className="history-detail">
          <strong>Total Sessions:</strong> {totalSessions}
        </p>

        <p className="history-detail">
          <strong>Active Session:</strong> {activeSession ? "Yes" : "No"}
        </p>

        <p className="history-detail">
          <strong>App Version:</strong> 1.0.0
        </p>
      </div>
    </div>
  );
}

export default Profile;
