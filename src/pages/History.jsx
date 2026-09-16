import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import { Capacitor } from "@capacitor/core";
import { useAuth } from "../hooks/useAuth";
import { getParkingHistory } from "../services/parkingService";
import { formatDateTime } from "../utils/dateUtils";

function History() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [vehicleFilter, setVehicleFilter] = useState("All");

  useEffect(() => {
    async function fetchHistory() {
      if (currentUser) {
        const data = await getParkingHistory(currentUser.uid);
        setHistory(data);
      }

      setLoading(false);
    }

    fetchHistory();
  }, [currentUser]);

  const filteredHistory = useMemo(() => {
    return history.filter((item) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        (item.vehicleName || "").toLowerCase().includes(searchValue) ||
        (item.vehicleNumber || "").toLowerCase().includes(searchValue);

      const matchesType =
        vehicleFilter === "All" ||
        item.vehicleType === vehicleFilter;

      return matchesSearch && matchesType;
    });
  }, [history, search, vehicleFilter]);

  async function generateAndSavePDF() {
    try {
      const doc = new jsPDF();

      doc.setFontSize(20);
      doc.text("ParkSafe Parking History", 20, 20);

      doc.setFontSize(11);
      doc.text(
        "Generated: " + new Date().toLocaleString(),
        20,
        30
      );

      let y = 45;

      filteredHistory.forEach((item, index) => {
        if (y > 250) {
          doc.addPage();
          y = 20;
        }

        doc.setFontSize(13);
        doc.text(
          `${index + 1}. ${item.vehicleName || "Vehicle"}`,
          20,
          y
        );

        y += 8;

        doc.setFontSize(10);

        doc.text(
          `Vehicle Number: ${item.vehicleNumber || "-"}`,
          25,
          y
        );

        y += 6;

        doc.text(
          `Vehicle Type: ${item.vehicleType || "-"}`,
          25,
          y
        );

        y += 6;

        doc.text(
          `Parking Area: ${item.parkingArea || "-"}`,
          25,
          y
        );

        y += 6;

        doc.text(
          `Building: ${item.buildingName || "-"}`,
          25,
          y
        );

        y += 6;

        doc.text(
          `Floor: ${item.floor || "-"}`,
          25,
          y
        );

        y += 6;

        doc.text(
          `Slot: ${item.slotNumber || "-"}`,
          25,
          y
        );

        y += 6;

        doc.text(
          `Date: ${formatDateTime(item.createdAt)}`,
          25,
          y
        );

        y += 12;
      });

      const pdfBase64 = doc.output("datauristring").split(",")[1];

      const fileName = `ParkSafe-History-${Date.now()}.pdf`;

      const savedFile = await Filesystem.writeFile({
        path: fileName,
        data: pdfBase64,
        directory: Directory.Documents,
        recursive: true
      });

      alert("PDF saved successfully");

      return {
        fileName,
        uri: savedFile.uri
      };
    } catch (error) {
      console.error(error);
      alert("Failed to save PDF");
      return null;
    }
  }

  async function exportPDF() {
    await generateAndSavePDF();
  }

  async function sharePDF() {
    try {
      const result = await generateAndSavePDF();

      if (!result) return;

      await Share.share({
        title: "ParkSafe Parking History",
        text: "My ParkSafe parking history PDF",
        url:
          Capacitor.getPlatform() === "android"
            ? result.uri
            : result.uri,
        dialogTitle: "Share Parking History"
      });
    } catch (error) {
      console.error(error);
      alert("Failed to share PDF");
    }
  }

  return (
    <div className="history-page">
      <div className="page-header">
        <button
          className="btn-back"
          onClick={() => navigate("/dashboard")}
        >
          Back
        </button>

        <h2>
          Parking History
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "16px"
        }}
      >
        <button
          className="btn-primary full-width"
          onClick={exportPDF}
        >
          Export PDF
        </button>

        <button
          className="btn-secondary full-width"
          onClick={sharePDF}
        >
          Share PDF
        </button>
      </div>

      <input
        type="text"
        placeholder="Search Vehicle Name or Number"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px 14px",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          marginBottom: "16px",
          outline: "none"
        }}
      />

      <div
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "18px",
          overflowX: "auto"
        }}
      >
        {["All", "Car", "Bike", "Scooter"].map((type) => (
          <button
            key={type}
            onClick={() => setVehicleFilter(type)}
            className={
              vehicleFilter === type
                ? "btn-primary"
                : "btn-secondary"
            }
            style={{
              whiteSpace: "nowrap"
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="welcome-text">
          Loading...
        </p>
      ) : filteredHistory.length === 0 ? (
        <div className="empty-state-card">
          <p className="empty-state-title">
            No Matching Records
          </p>

          <p className="empty-state-desc">
            Try a different search or filter.
          </p>
        </div>
      ) : (
        <div className="history-list">
          {filteredHistory.map((item) => (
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
                  {formatDateTime(item.createdAt)}
                </span>
              </div>

              {item.vehicleName && (
                <p className="history-detail">
                  <strong>Vehicle:</strong>{" "}
                  {item.vehicleName}
                </p>
              )}

              {item.vehicleNumber && (
                <p className="history-detail">
                  <strong>Number:</strong>{" "}
                  {item.vehicleNumber}
                </p>
              )}

              {item.vehicleType && (
                <p className="history-detail">
                  <strong>Type:</strong>{" "}
                  {item.vehicleType}
                </p>
              )}

              {item.parkingArea && (
                <p className="history-detail">
                  <strong>Area:</strong>{" "}
                  {item.parkingArea}
                </p>
              )}

              {item.buildingName && (
                <p className="history-detail">
                  <strong>Building:</strong>{" "}
                  {item.buildingName}
                </p>
              )}

              {item.floor && (
                <p className="history-detail">
                  <strong>Floor:</strong>{" "}
                  {item.floor}
                </p>
              )}

              {item.slotNumber && (
                <p className="history-detail">
                  <strong>Slot:</strong>{" "}
                  {item.slotNumber}
                </p>
              )}

              {item.landmark && (
                <p className="history-detail">
                  <strong>Landmark:</strong>{" "}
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
