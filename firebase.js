import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ✅ Récupération des variables d’environnement Vercel
const firebaseConfig = {
  apiKey: import.meta.env."AIzaSyDKdIbNXmhRroGzHKGReoHrgdPOX6WVu6M",,
  authDomain: import.meta.env."calendar-app-3144d.firebaseapp.com",,
  projectId: import.meta.env."calendar-app-3144d",,
  storageBucket: import.meta.env."calendar-app-3144d.firebasestorage.app",,
  messagingSenderId: import.meta.env."944288477786",,
  appId: import.meta.env.1:944288477786:web:62d0b0e58b7aa6ea44de63,
};

// Initialisation Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);