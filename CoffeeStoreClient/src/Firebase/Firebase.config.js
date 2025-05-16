// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAEQLBRT-XlWB4cYU4mHSx_urtdyiX-Skw",
  authDomain: "coffee-bb202.firebaseapp.com",
  projectId: "coffee-bb202",
  storageBucket: "coffee-bb202.firebasestorage.app",
  messagingSenderId: "1034099566587",
  appId: "1:1034099566587:web:e918c9dce42390b5a14d5e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

