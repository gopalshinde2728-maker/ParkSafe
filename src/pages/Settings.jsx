import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";

function Settings() {
  const navigate = useNavigate();

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  return (
    <div className="stats-page">
      <div className="page-header">
        <button className="btn-back" onClick={() => navigate("/dashboard")}>
          Back
        </button>
        <h2>Settings</h2>
      </div>

      <div className="glass-card" style={{ padding: "20px" }}>
        <h3>ParkSafe Settings</h3>

        <p className="history-detail">
          Notifications: Enabled
        </p>

        <p className="history-detail">
          Theme: Premium Dark
        </p>

        <p className="history-detail">
          Reminder Settings: Coming Soon
        </p>

        <p className="history-detail">
          About: ParkSafe v1.0.0
        </p>

        <button
          className="btn-primary"
          style={{ marginTop: "20px", width: "100%" }}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Settings;
