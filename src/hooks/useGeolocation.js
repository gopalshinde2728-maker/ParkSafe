import { useState } from "react";
import { Geolocation } from "@capacitor/geolocation";

export function useGeolocation() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function getLocation() {
    try {
      setLoading(true);
      setError("");

      const permissions = await Geolocation.checkPermissions();

      if (
        permissions.location !== "granted" &&
        permissions.coarseLocation !== "granted"
      ) {
        await Geolocation.requestPermissions();
      }

      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000,
      });

      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
    } catch (e) {
      setError("Please allow location permission.");
    } finally {
      setLoading(false);
    }
  }

  return {
    location,
    error,
    loading,
    getLocation,
  };
}
