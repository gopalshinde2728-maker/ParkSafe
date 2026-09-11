import { formatDateTime } from "../utils/dateUtils";

function ParkingMemoryCard({ parking, onFindCar }) {
  if (!parking) return null;

  return (
    <div className="memory-card">
      <div className="memory-card-header">
        <span className="memory-card-icon">🚗</span>
        <h3>Vehicle Parked</h3>
      </div>

      <div className="memory-card-body">
        <div className="memory-row">
          <span className="memory-label">Location</span>
          <span className="memory-value">
            {parking.latitude?.toFixed(5)}, {parking.longitude?.toFixed(5)}
          </span>
        </div>

        {parking.floor && (
          <div className="memory-row">
            <span className="memory-label">Floor / Slot</span>
            <span className="memory-value">{parking.floor}</span>
          </div>
        )}

        {parking.landmark && (
          <div className="memory-row">
            <span className="memory-label">Landmark</span>
            <span className="memory-value">{parking.landmark}</span>
          </div>
        )}

        {parking.notes && (
          <div className="memory-row">
            <span className="memory-label">Notes</span>
            <span className="memory-value">{parking.notes}</span>
          </div>
        )}

        <div className="memory-row">
          <span className="memory-label">Parked At</span>
          <span className="memory-value">{formatDateTime(parking.createdAt)}</span>
        </div>

        {parking.reminderMinutes && (
          <div className="memory-row">
            <span className="memory-label">Reminder</span>
            <span className="memory-value">In {parking.reminderMinutes} min</span>
          </div>
        )}

        {parking.photoURL && (
          <img src={parking.photoURL} alt="Parking spot" className="memory-photo" />
        )}
      </div>

      {onFindCar && (
        <button className="btn-primary memory-card-btn" onClick={onFindCar}>
          Find My Car
        </button>
      )}
    </div>
  );
}

export default ParkingMemoryCard;
