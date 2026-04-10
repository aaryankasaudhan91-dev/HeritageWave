// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// TODO: Replace this object with your actual config from the Firebase Console!
const firebaseConfig = {
    apiKey: "AIzaSyBVOENlnKCC-6UrG4DA8PuHdhZ_CW-GquA",
    authDomain: "test-2-b5230.firebaseapp.com",
    projectId: "test-2-b5230",
    storageBucket: "test-2-b5230.firebasestorage.app",
    messagingSenderId: "370337487842",
    appId: "1:370337487842:web:68adf785c01df8e69337bb",
    measurementId: "G-K4SW8W4VEB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

// NEW: Export Google Provider (This is usually what causes the crash!)
export const googleProvider = new GoogleAuthProvider();