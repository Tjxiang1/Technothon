// src/lib/firebase.js (or src/firebase.js)
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { env } from 'process';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "",
  authDomain: "v-grid.firebaseapp.com",
  projectId: "v-grid",
  storageBucket: "v-grid.firebasestorage.app",
  messagingSenderId: "357882736558",
  appId: "1:357882736558:web:454b1176afced5720de23f",
  measurementId: "G-SBHPYK6ZZX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
