// Import Firebase core
import { initializeApp } from "firebase/app";
// Import Firestore (NOT analytics)
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyApb2VJkD-c2hW3encgMDVt5w6GHTtBgd0",
  authDomain: "your-bestfriend-site.firebaseapp.com",
  projectId: "your-bestfriend-site",
  storageBucket: "your-bestfriend-site.firebasestorage.app",
  messagingSenderId: "748305050804",
  appId: "1:748305050804:web:28c059b17dd570de11bbe1",
  measurementId: "G-RPX9RFV996"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore database
export const db = getFirestore(app);