// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ⚠️ Mets ici tes vraies clés Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDKdIbNXmhRroGzHKGReoHrgdPOX6WVu6M",
  authDomain: "calendar-app-3144d.firebaseapp.com",
  projectId: "calendar-app-3144d",
  storageBucket: "calendar-app-3144d.firebasestorage.app",
  messagingSenderId: "944288477786",
  appId: "1:944288477786:web:62d0b0e58b7aa6ea44de63"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);