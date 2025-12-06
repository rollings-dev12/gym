import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import App from "./App";
const firebaseConfig = {
  apiKey: "AIzaSyCfTelnR-1c37bMp6NqWWhDhxqh-QJ5rgY",
  authDomain: "gym-login-d769e.firebaseapp.com",
  projectId: "gym-login-d769e",
  storageBucket: "gym-login-d769e.firebasestorage.app",
  messagingSenderId: "46432932920",
  appId: "1:46432932920:web:2406f6c2e9dadba9e6c2cd",
  measurementId: "G-F14YBZRT92",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
