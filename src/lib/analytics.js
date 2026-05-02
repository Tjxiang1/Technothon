// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAkXhih19-oGE4PT4WpSyX9MCfcZD1AoLs",
  authDomain: "v-grid.firebaseapp.com",
  projectId: "v-grid",
  storageBucket: "v-grid.firebasestorage.app",
  messagingSenderId: "357882736558",
  appId: "1:357882736558:web:454b1176afced5720de23f",
  measurementId: "G-SBHPYK6ZZX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);