import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getParkingHistory } from "../services/parkingService";
import { formatDateTime } from "../utils/dateUtils";

function History() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [history, setHistory] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    async function fetchHistory() {
      if (currentUser) {
        const data =
          await getParkingHistory(
            currentUser.uid
          );

        setHistory(data);
      }

      setLoading(false);
    }

    fetchHistory();
  }, [currentUser]);

  return (
    <div className="history-page">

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
          Parking History
        </h2>
      </div>

      {loading ? (
        <p className="welcome-text">
          Loading...
        </p>
      ) : history.length === 0 ? (
        <div className="empty-state-card">
          <p className="empty-state-title">
            No Parking History
          </p>

          <p className="empty-state-desc">
            Your previous parking
            memories will appear here.
          </p>
        </div>
      ) : (
        <div className="history-list">

          {history.map((item) => (
            <div
              key={item.id}
              className="history-item"
            >

              <div className="history-item-header">
                <span
                  className={
                    item.isActive
                      ? "badge badge-active"
                      : "badge badge-ended"
                  }
                >
                  {item.isActive
                    ? "Active"
                    : "Completed"}
                </span>

                <span className="history-date">
                  {formatDateTime(
                    item.createdAt
                  )}
                </span>
              </div>

              {item.parkingArea && (
                <p className="history-detail">
                  Area:
                  {" "}
                  {item.parkingArea}
                </p>
              )}

              {item.buildingName && (
                <p className="history-detail">
                  Building:
                  {" "}
                  {item.buildingName}
                </p>
              )}

              {item.floor && (
                <p className="history-detail">
                  Floor:
                  {" "}
                  {item.floor}
                </p>
              )}

              {item.slotNumber && (
                <p className="history-detail">
                  Slot:
                  {" "}
                  {item.slotNumber}
                </p>
              )}

              {item.landmark && (
                <p className="history-detail">
                  Landmark:
                  {" "}
                  {item.landmark}
                </p>
              )}

              {item.photoURL && (
                <img
                  src={item.photoURL}
                  alt="Parking"
                  className="history-photo"
                />
              )}

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default History;
