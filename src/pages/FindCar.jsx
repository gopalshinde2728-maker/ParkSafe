import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline
} from "react-leaflet";

import L from "leaflet";

import { useAuth } from "../hooks/useAuth";
import { useGeolocation } from "../hooks/useGeolocation";

import {
  getActiveParking
} from "../services/parkingService";

import {
  calculateDistance,
  formatDistance
} from "../utils/distanceUtils";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",

  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function FindCar() {

  const { currentUser } =
    useAuth();

  const {
    location: myLocation,
    getLocation
  } = useGeolocation();

  const navigate =
    useNavigate();

  const [parking, setParking] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    async function loadData() {

      if (currentUser) {
        const p =
          await getActiveParking(
            currentUser.uid
          );

        setParking(p);
      }

      setLoading(false);
    }

    loadData();
    getLocation();
  }, [currentUser]);

  if (loading) {
    return (
      <div className="findcar-page">
        Loading...
      </div>
    );
  }

  if (!parking) {
    return (
      <div className="findcar-page">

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
            Find Vehicle
          </h2>
        </div>

        <div className="empty-state-card">
          No active parking found.
        </div>

      </div>
    );
  }

  const carPosition = [
    parking.latitude,
    parking.longitude
  ];

  const myPosition =
    myLocation
      ? [
          myLocation.latitude,
          myLocation.longitude
        ]
      : null;

  const distance =
    myLocation
      ? calculateDistance(
          myLocation.latitude,
          myLocation.longitude,
          parking.latitude,
          parking.longitude
        )
      : null;

  const navUrl =
    `https://www.google.com/maps/dir/?api=1&destination=${parking.latitude},${parking.longitude}`;

  return (
    <div className="findcar-page">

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
          Vehicle Location
        </h2>
      </div>

      <div className="memory-card">

        <div className="memory-card-header">
          <h3>
            Parking Memory
          </h3>
        </div>

        <div className="memory-card-body">

          {parking.parkingArea &&
            <div className="memory-row">
              <span className="memory-label">
                Area
              </span>

              <span className="memory-value">
                {parking.parkingArea}
              </span>
            </div>
          }

          {parking.buildingName &&
            <div className="memory-row">
              <span className="memory-label">
                Building
              </span>

              <span className="memory-value">
                {parking.buildingName}
              </span>
            </div>
          }

          {parking.floor &&
            <div className="memory-row">
              <span className="memory-label">
                Floor
              </span>

              <span className="memory-value">
                {parking.floor}
              </span>
            </div>
          }

          {parking.slotNumber &&
            <div className="memory-row">
              <span className="memory-label">
                Slot
              </span>

              <span className="memory-value">
                {parking.slotNumber}
              </span>
            </div>
          }

          {distance !== null &&
            <div className="memory-row">
              <span className="memory-label">
                Distance
              </span>

              <span className="memory-value">
                {formatDistance(distance)}
              </span>
            </div>
          }

          {parking.photoURL &&
            <img
              src={parking.photoURL}
              alt="Vehicle"
              className="memory-photo"
            />
          }

        </div>

      </div>

      <div className="map-wrapper">

        <MapContainer
          center={carPosition}
          zoom={17}
          style={{
            height: "400px",
            width: "100%"
          }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={carPosition}>
            <Popup>
              Vehicle Location
            </Popup>
          </Marker>

          {myPosition &&
            <Marker position={myPosition}>
              <Popup>
                Your Position
              </Popup>
            </Marker>
          }

          {myPosition &&
            <Polyline
              positions={[
                myPosition,
                carPosition
              ]}
            />
          }

        </MapContainer>

      </div>

      <a
        href={navUrl}
        target="_blank"
        rel="noreferrer"
        className="btn-primary full-width nav-btn"
      >
        Navigate To Vehicle
      </a>

    </div>
  );
}

export default FindCar;
