// lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyASJ-huPYon_pYizcFaXQ-GTkfQ-iOudkA",
  authDomain: "taskive-c28c5.firebaseapp.com",
  projectId: "taskive-c28c5",
  storageBucket: "taskive-c28c5.appspot.com", // ✅ fixed
  messagingSenderId: "47646284185",
  appId: "1:47646284185:web:3ed0bcb1b9c06a65b25b08",
  measurementId: "G-Y51BGET5JF",
};

// Initialize Firebase only once
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
