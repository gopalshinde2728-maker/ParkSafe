import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useGeolocation } from "../hooks/useGeolocation";
import { saveParking } from "../services/parkingService";
import { uploadImage } from "../services/uploadService";
import ParkingMemoryCard from "../components/ParkingMemoryCard";
import { scheduleParkingReminder } from "../utils/notificationUtils";

function SaveParking() {
  const { currentUser } = useAuth();
  const { location, error: locError, loading: locLoading, getLocation } = useGeolocation();
  const navigate = useNavigate();

  const [floor, setFloor] = useState("");
  const [landmark, setLandmark] = useState("");
  const [notes, setNotes] = useState("");
  const [reminderMinutes, setReminderMinutes] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [savedParking, setSavedParking] = useState(null);
  const [error, setError] = useState("");

  function handlePhotoChange(e) {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  }

  async function handleSave() {
    if (!location) {
      setError("Please fetch your GPS location first.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      let photoURL = null;
      if (photoFile) {
        setUploadingPhoto(true);
        photoURL = await uploadImage(photoFile);
        setUploadingPhoto(false);
      }

      const parkingData = {
        latitude: location.latitude,
        longitude: location.longitude,
        floor,
        landmark,
        notes,
        reminderMinutes: reminderMinutes ? Number(reminderMinutes) : null,
        photoURL,
      };
      await saveParking(currentUser.uid, parkingData);
      if (parkingData.reminderMinutes) {
        scheduleParkingReminder(parkingData.reminderMinutes, "Don't forget! Your parking reminder is here.");
      }
      setSavedParking({ ...parkingData, createdAt: new Date() });
    } catch (err) {
      setError("Could not save parking. Try again.");
      setUploadingPhoto(false);
    }
    setSaving(false);
  }

  if (savedParking) {
    return (
      <div className="save-parking-page">
        <div className="page-header">
          <h2>Parking Saved!</h2>
        </div>
        <ParkingMemoryCard parking={savedParking} />
        <button className="btn-secondary full-width" onClick={() => navigate("/dashboard")}>
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="save-parking-page">
      <div className="page-header">
        <button className="btn-back" onClick={() => navigate("/dashboard")}>Back</button>
        <h2>Save Parking</h2>
      </div>

      <div className="form-card">
        <button className="btn-gps" onClick={getLocation} disabled={locLoading}>
          {locLoading ? "Fetching location..." : location ? "Location Captured" : "Get Current GPS Location"}
        </button>
        {location && (
          <p className="gps-preview">
            Lat: {location.latitude.toFixed(5)}, Lng: {location.longitude.toFixed(5)}
          </p>
        )}
        {locError && <p className="auth-error">{locError}</p>}

        <input
          type="text"
          placeholder="Floor / Slot (e.g., B2, Slot 45)"
          value={floor}
          onChange={(e) => setFloor(e.target.value)}
        />
        <input
          type="text"
          placeholder="Landmark (e.g., Near Pillar 12)"
          value={landmark}
          onChange={(e) => setLandmark(e.target.value)}
        />
        <textarea
          placeholder="Personal Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
        />
        <input
          type="number"
          placeholder="Reminder after (minutes, optional)"
          value={reminderMinutes}
          onChange={(e) => setReminderMinutes(e.target.value)}
        />

        <label className="photo-upload-label">
          {photoPreview ? "Change Photo" : "Add Parking Photo (optional)"}
          <input type="file" accept="image/*" onChange={handlePhotoChange} hidden />
        </label>
        {photoPreview && <img src={photoPreview} alt="Preview" className="photo-preview" />}

        {error && <p className="auth-error">{error}</p>}

        <button className="btn-primary" onClick={handleSave} disabled={saving}>
          {uploadingPhoto ? "Uploading photo..." : saving ? "Saving..." : "Save Parking"}
        </button>
      </div>
    </div>
  );
}

export default SaveParking;
