// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCLzkUmOYebd5XFp4dTKHFwhXz6iS9Kk_8",
  authDomain: "encuestas-dinamicas-ampes.firebaseapp.com",
  projectId: "encuestas-dinamicas-ampes",
  storageBucket: "encuestas-dinamicas-ampes.firebasestorage.app",
  messagingSenderId: "582988263205",
  appId: "1:582988263205:web:125c6a81b53074a343b4cc",
  measurementId: "G-X3SQFNZR37",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Auth (para el admin después)
export const auth = getAuth(app);

export default app;
