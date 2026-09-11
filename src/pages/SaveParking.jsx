import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Camera,
  CameraResultType,
  CameraSource,
} from "@capacitor/camera";

import { useAuth } from "../hooks/useAuth";
import { useGeolocation } from "../hooks/useGeolocation";

import { saveParking } from "../services/parkingService";
import { uploadImage } from "../services/uploadService";

import ParkingMemoryCard from "../components/ParkingMemoryCard";

import {
  scheduleParkingReminder,
} from "../utils/notificationUtils";

function SaveParking() {
  const { currentUser } = useAuth();

  const {
    location,
    error: locError,
    loading: locLoading,
    getLocation,
  } = useGeolocation();

  const navigate = useNavigate();

  const [vehicleName, setVehicleName] =
  useState("");

const [vehicleNumber, setVehicleNumber] =
  useState("");

const [vehicleType, setVehicleType] =
  useState("Car");

  const [parkingArea, setParkingArea] =
    useState("");

  const [buildingName, setBuildingName] =
    useState("");

  const [floor, setFloor] =
    useState("");

  const [slotNumber, setSlotNumber] =
    useState("");

  const [landmark, setLandmark] =
    useState("");

  const [notes, setNotes] =
    useState("");

  const [reminderMinutes,
    setReminderMinutes] =
    useState("");

  const [photoFile, setPhotoFile] =
    useState(null);

  const [photoPreview,
    setPhotoPreview] =
    useState(null);

  const [saving, setSaving] =
    useState(false);

  const [uploadingPhoto,
    setUploadingPhoto] =
    useState(false);

  const [savedParking,
    setSavedParking] =
    useState(null);

  const [error, setError] =
    useState("");

  async function handlePhotoChange() {
    try {
      const image =
        await Camera.getPhoto({
          quality: 80,
          allowEditing: false,
          resultType:
            CameraResultType.Uri,
          source:
            CameraSource.Prompt,
        });

      if (!image?.webPath) return;

      setPhotoPreview(
        image.webPath
      );

      const response =
        await fetch(image.webPath);

      const blob =
        await response.blob();

      const file = new File(
        [blob],
        `parking-${Date.now()}.jpg`,
        {
          type: "image/jpeg",
        }
      );

      setPhotoFile(file);
    } catch {}
  }

  async function handleSave() {
    if (!location) {
      setError(
        "Please capture GPS location first."
      );
      return;
    }

    if (!vehicleName.trim()) {
  setError("Vehicle name is required.");
  return;
}

if (!vehicleNumber.trim()) {
  setError("Vehicle number is required.");
  return;
}

    setSaving(true);
    setError("");

    try {
      let photoURL = null;

      if (photoFile) {
        setUploadingPhoto(true);

        photoURL =
          await uploadImage(
            photoFile
          );

        setUploadingPhoto(false);
      }

      const parkingData = {
        vehicleName,
vehicleNumber,
vehicleType,

        latitude:
          location.latitude,

        longitude:
          location.longitude,

        parkingArea,
        buildingName,
        floor,
        slotNumber,
        landmark,
        notes,

        reminderMinutes:
          reminderMinutes
            ? Number(
                reminderMinutes
              )
            : null,

        photoURL,
      };

      await saveParking(
        currentUser.uid,
        parkingData
      );

      if (
        parkingData.reminderMinutes
      ) {
        scheduleParkingReminder(
          parkingData.reminderMinutes,
          "Parking Reminder"
        );
      }

      setSavedParking({
        ...parkingData,
        createdAt: new Date(),
      });
    } catch {
      setError(
        "Unable to save parking."
      );
    }

    setSaving(false);
  }

  if (savedParking) {
    return (
      <div className="save-parking-page">

        <div className="page-header">
          <h2>
            Parking Saved
          </h2>
        </div>

        <ParkingMemoryCard
          parking={savedParking}
        />

        <button
          className="btn-secondary full-width"
          onClick={() =>
            navigate("/dashboard")
          }
        >
          Back To Dashboard
        </button>

      </div>
    );
  }

  return (
    <div className="save-parking-page">

      <div className="page-header">
        <button
          className="btn-back"
          onClick={() =>
            navigate("/dashboard")
          }
        >
          Back
        </button>

        <h2>
          Save Parking
        </h2>
      </div>

      <div className="form-card">

        <button
          className="btn-gps"
          onClick={getLocation}
          disabled={locLoading}
        >
          {locLoading
            ? "Fetching GPS..."
            : location
            ? "GPS Captured"
            : "Capture GPS Location"}
        </button>

        <input
  type="text"
  placeholder="Vehicle Name"
  value={vehicleName}
  onChange={(e) =>
    setVehicleName(
      e.target.value
    )
  }
/>

<input
  type="text"
  placeholder="Vehicle Number"
  value={vehicleNumber}
  onChange={(e) =>
    setVehicleNumber(
      e.target.value.toUpperCase()
    )
  }
/>

<select
  value={vehicleType}
  onChange={(e) =>
    setVehicleType(
      e.target.value
    )
  }
>
  <option value="Car">Car</option>
  <option value="Bike">Bike</option>
  <option value="Scooter">Scooter</option>
</select>

        <input
          type="text"
          placeholder="Parking Area Name"
          value={parkingArea}
          onChange={(e) =>
            setParkingArea(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Building / Mall Name"
          value={buildingName}
          onChange={(e) =>
            setBuildingName(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Floor / Basement"
          value={floor}
          onChange={(e) =>
            setFloor(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Slot Number"
          value={slotNumber}
          onChange={(e) =>
            setSlotNumber(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Landmark"
          value={landmark}
          onChange={(e) =>
            setLandmark(
              e.target.value
            )
          }
        />

        <textarea
          rows={3}
          placeholder="Notes"
          value={notes}
          onChange={(e) =>
            setNotes(
              e.target.value
            )
          }
        />

        <input
          type="number"
          placeholder="Reminder Minutes"
          value={reminderMinutes}
          onChange={(e) =>
            setReminderMinutes(
              e.target.value
            )
          }
        />

        <button
          type="button"
          className="photo-upload-label"
          onClick={handlePhotoChange}
        >
          {photoPreview
            ? "Change Vehicle Photo"
            : "Add Vehicle Photo"}
        </button>

        {photoPreview && (
          <img
            src={photoPreview}
            alt="Preview"
            className="photo-preview"
          />
        )}

        {locError && (
          <p className="auth-error">
            {locError}
          </p>
        )}

        {error && (
          <p className="auth-error">
            {error}
          </p>
        )}

        <button
          className="btn-primary"
          onClick={handleSave}
          disabled={saving}
        >
          {uploadingPhoto
            ? "Uploading Photo..."
            : saving
            ? "Saving..."
            : "Save Parking Memory"}
        </button>

      </div>
    </div>
  );
}

export default SaveParking;
