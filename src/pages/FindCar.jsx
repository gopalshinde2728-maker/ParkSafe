import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import { useAuth } from "../hooks/useAuth";
import { useGeolocation } from "../hooks/useGeolocation";
import { getActiveParking } from "../services/parkingService";
import { calculateDistance, formatDistance } from "../utils/distanceUtils";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function FindCar() {
  const { currentUser } = useAuth();
  const { location: myLocation, getLocation } = useGeolocation();
  const navigate = useNavigate();
  const [parking, setParking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchParking() {
      if (currentUser) {
        const p = await getActiveParking(currentUser.uid);
        setParking(p);
      }
      setLoading(false);
    }
    fetchParking();
    getLocation();
  }, [currentUser]);

  if (loading) {
    return <div className="findcar-page"><p className="welcome-text">Loading...</p></div>;
  }

  if (!parking) {
    return (
      <div className="findcar-page">
        <div className="page-header">
          <button className="btn-back" onClick={() => navigate("/dashboard")}>← Back</button>
          <h2>Find My Car</h2>
        </div>
        <p className="welcome-text">No active parking found.</p>
      </div>
    );
  }

  const carPosition = [parking.latitude, parking.longitude];
  const myPosition = myLocation ? [myLocation.latitude, myLocation.longitude] : null;

  const distance = myLocation
    ? calculateDistance(myLocation.latitude, myLocation.longitude, parking.latitude, parking.longitude)
    : null;

  const navUrl = `https://www.openstreetmap.org/directions?from=${myLocation ? myLocation.latitude + "," + myLocation.longitude : ""}&to=${parking.latitude},${parking.longitude}`;

  return (
    <div className="findcar-page">
      <div className="page-header">
        <button className="btn-back" onClick={() => navigate("/dashboard")}>← Back</button>
        <h2>Find My Car</h2>
      </div>

      {distance !== null && (
        <div className="distance-banner">
          <span className="distance-label">Distance to your car</span>
          <span className="distance-value">{formatDistance(distance)}</span>
        </div>
      )}

      <div className="map-wrapper">
        <MapContainer center={carPosition} zoom={17} style={{ height: "400px", width: "100%" }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; OpenStreetMap contributors'
          />
          <Marker position={carPosition}>
            <Popup>
              🚗 Your Car <br />
              {parking.floor && `Floor/Slot: ${parking.floor}`}
            </Popup>
          </Marker>
          {myPosition && (
            <Marker position={myPosition}>
              <Popup>📍 You are here</Popup>
            </Marker>
          )}
          {myPosition && <Polyline positions={[myPosition, carPosition]} color="#2563eb" />}
        </MapContainer>
      </div>

      <a href={navUrl} target="_blank" rel="noopener noreferrer" className="btn-primary full-width nav-btn">
        Open Navigation Directions
      </a>
    </div>
  );
}

export default FindCar;
