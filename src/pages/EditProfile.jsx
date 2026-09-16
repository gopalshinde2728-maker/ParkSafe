import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "firebase/auth";
import { App as CapacitorApp } from "@capacitor/app";
import { User, Mail, Save } from "lucide-react";

import { useAuth } from "../hooks/useAuth";

function EditProfile() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [displayName, setDisplayName] = useState("");

  useEffect(() => {
    const listener = CapacitorApp.addListener(
      "backButton",
      () => {
        navigate("/profile");
      }
    );

    return () => {
      listener.then((l) => l.remove());
    };
  }, [navigate]);

  useEffect(() => {
    if (currentUser?.displayName) {
      setDisplayName(currentUser.displayName);
    }
  }, [currentUser]);

  async function handleSave() {
    try {
      await updateProfile(currentUser, {
        displayName: displayName.trim()
      });

      alert("Profile updated successfully.");
      navigate("/profile");
    } catch {
      alert("Unable to update profile.");
    }
  }

  return (
    <div className="stats-page">
      <div className="page-header">
        <button
          className="btn-back"
          onClick={() => navigate("/profile")}
        >
          Back
        </button>

        <h2>Edit Profile</h2>
      </div>

      <div className="glass-card profile-card">
        <h3>
          <User size={18} />
          Display Name
        </h3>

        <input
          type="text"
          className="input-field"
          placeholder="Enter display name"
          value={displayName}
          onChange={(e) =>
            setDisplayName(e.target.value)
          }
        />
      </div>

      <div className="glass-card profile-card">
        <h3>
          <Mail size={18} />
          Email Address
        </h3>

        <input
          type="email"
          className="input-field"
          value={currentUser?.email || ""}
          readOnly
        />
      </div>

      <button
        className="btn-primary full-width"
        style={{ marginTop: "20px" }}
        onClick={handleSave}
      >
        <Save
          size={16}
          style={{
            marginRight: "8px",
            verticalAlign: "-3px"
          }}
        />
        Save Profile
      </button>
    </div>
  );
}

export default EditProfile;
