// firebase-config.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAwIxxN_BJKGGDUNOs77nXyo7rur1tBvwI",
  authDomain: "smart-expense-splitter-44432.firebaseapp.com",
  projectId: "smart-expense-splitter-44432",
  storageBucket: "smart-expense-splitter-44432.firebasestorage.app",
  messagingSenderId: "711924251174",
  appId: "1:711924251174:web:39c126e344146500c384e7",
  measurementId: "G-6YT3DXNJ30"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);