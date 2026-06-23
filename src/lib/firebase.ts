import { initializeApp } from "firebase/app";
// getReactNativePersistence ada di bundle React Native firebase/auth,
// tapi tidak diekspos di type web — maka di-@ts-ignore.
// @ts-ignore
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { initializeFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

// =====================================================
// KONFIGURASI FIREBASE
// Project sama dengan dashboard web (iot-air-monitoring-35ef3).
// =====================================================
export const firebaseConfig = {
  apiKey: "AIzaSyD6RDyUMv-AAMhVHkWIsBC0ht23gCURsRc",
  authDomain: "iot-air-monitoring-35ef3.firebaseapp.com",
  projectId: "iot-air-monitoring-35ef3",
  storageBucket: "iot-air-monitoring-35ef3.firebasestorage.app",
  messagingSenderId: "885190914408",
  appId: "1:885190914408:web:a125de5154e5c8f73926dd",
};

const app = initializeApp(firebaseConfig);

// Persistensi auth pakai AsyncStorage agar sesi tetap setelah app ditutup.
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// experimentalForceLongPolling: hindari koneksi Firestore yang macet di RN.
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});
