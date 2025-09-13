// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyASJ-huPYon_pYizcFaXQ-GTkfQ-iOudkA",
  authDomain: "taskive-c28c5.firebaseapp.com",
  projectId: "taskive-c28c5",
  storageBucket: "taskive-c28c5.firebasestorage.app",
  messagingSenderId: "47646284185",
  appId: "1:47646284185:web:3ed0bcb1b9c06a65b25b08",
  measurementId: "G-Y51BGET5JF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

export { storage };
