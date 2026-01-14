// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBEPiKunmgpvdG31793gCFoP7g5r3hTENc",
  authDomain: "sprint-desk-55eed.firebaseapp.com",
  projectId: "sprint-desk-55eed",
  storageBucket: "sprint-desk-55eed.firebasestorage.app",
  messagingSenderId: "104502522134",
  appId: "1:104502522134:web:f380a4276de56f80e12037"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

