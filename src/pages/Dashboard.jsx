import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import { useAuth } from "../hooks/useAuth";

function Dashboard() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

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
        <div className="empty-state-card">
          <p className="empty-state-title">No active parking.</p>
          <p className="empty-state-desc">Save your parking location to find your vehicle later.</p>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
