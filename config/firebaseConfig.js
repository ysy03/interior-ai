// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDIIhNtOPuv91iOJ1rosjsMlAx1TyKRqgU",
  authDomain: "interior-ai-2c20e.firebaseapp.com",
  projectId: "interior-ai-2c20e",
  storageBucket: "interior-ai-2c20e.firebasestorage.app",
  messagingSenderId: "78384920183",
  appId: "1:78384920183:web:8b82fb083c8c4c7406f872",
  measurementId: "G-VFLGE9Y741"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
