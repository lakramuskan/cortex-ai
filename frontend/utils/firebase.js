// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cortexai-a122e.firebaseapp.com",
  projectId: "cortexai-a122e",
  storageBucket: "cortexai-a122e.firebasestorage.app",
  messagingSenderId: "622829223590",
  appId: "1:622829223590:web:05d05f3c2a7d93b80ebe67",
  measurementId: "G-DKP98HC88B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();