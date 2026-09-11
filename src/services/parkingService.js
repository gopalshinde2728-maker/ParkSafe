import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  doc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase/config";

const PARKINGS_COLLECTION = "parkings";

export async function saveParking(userId, parkingData) {
  const docRef = await addDoc(
    collection(db, PARKINGS_COLLECTION),
    {
      userId,

      vehicleName:
        parkingData.vehicleName || "",

      vehicleNumber:
        parkingData.vehicleNumber || "",

      vehicleType:
        parkingData.vehicleType || "",

      latitude: parkingData.latitude,
      longitude: parkingData.longitude,

      parkingArea:
        parkingData.parkingArea || "",

      buildingName:
        parkingData.buildingName || "",

      floor:
        parkingData.floor || "",

      slotNumber:
        parkingData.slotNumber || "",

      landmark:
        parkingData.landmark || "",

      notes:
        parkingData.notes || "",

      reminderMinutes:
        parkingData.reminderMinutes || null,

      photoURL:
        parkingData.photoURL || null,

      isActive: true,

      createdAt:
        serverTimestamp(),
    }
  );

  return docRef.id;
}

export async function getActiveParking(userId) {
  const q = query(
    collection(db, PARKINGS_COLLECTION),
    where("userId", "==", userId),
    where("isActive", "==", true),
    orderBy("createdAt", "desc"),
    limit(1)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  const docSnap = snapshot.docs[0];

  return {
    id: docSnap.id,
    ...docSnap.data(),
  };
}

export async function endParking(parkingId) {
  const parkingRef = doc(
    db,
    PARKINGS_COLLECTION,
    parkingId
  );

  await updateDoc(parkingRef, {
    isActive: false,
  });
}

export async function getParkingHistory(userId) {
  const q = query(
    collection(db, PARKINGS_COLLECTION),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}
