import { formatDateTime } from "../utils/dateUtils";

function ParkingMemoryCard({
  parking,
  onFindCar,
}) {
  if (!parking) return null;

  return (
    <div className="memory-card">

      <div className="memory-card-header">
        <h3>
          Parking Memory
        </h3>
      </div>

      <div className="memory-card-body">

        {parking.parkingArea && (
          <div className="memory-row">
            <span className="memory-label">
              Parking Area
            </span>

            <span className="memory-value">
              {parking.parkingArea}
            </span>
          </div>
        )}

        {parking.buildingName && (
          <div className="memory-row">
            <span className="memory-label">
              Building / Mall
            </span>

            <span className="memory-value">
              {parking.buildingName}
            </span>
          </div>
        )}

        {parking.floor && (
          <div className="memory-row">
            <span className="memory-label">
              Floor / Basement
            </span>

            <span className="memory-value">
              {parking.floor}
            </span>
          </div>
        )}

        {parking.slotNumber && (
          <div className="memory-row">
            <span className="memory-label">
              Slot Number
            </span>

            <span className="memory-value">
              {parking.slotNumber}
            </span>
          </div>
        )}

        {parking.landmark && (
          <div className="memory-row">
            <span className="memory-label">
              Landmark
            </span>

            <span className="memory-value">
              {parking.landmark}
            </span>
          </div>
        )}

        {parking.notes && (
          <div className="memory-row">
            <span className="memory-label">
              Notes
            </span>

            <span className="memory-value">
              {parking.notes}
            </span>
          </div>
        )}

        <div className="memory-row">
          <span className="memory-label">
            Saved At
          </span>

          <span className="memory-value">
            {formatDateTime(
              parking.createdAt
            )}
          </span>
        </div>

        {parking.photoURL && (
          <img
            src={parking.photoURL}
            alt="Vehicle Parking"
            className="memory-photo"
          />
        )}

      </div>

      {onFindCar && (
        <button
          className="btn-primary memory-card-btn"
          onClick={onFindCar}
        >
          Find Vehicle
        </button>
      )}
    </div>
  );
}

export default ParkingMemoryCard;
