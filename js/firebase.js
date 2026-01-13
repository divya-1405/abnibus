// js/firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA0vA9wm4CDJZTuecVwx61h2UQGapkRVEg",
  authDomain: "issue-tracker-5c165.firebaseapp.com",
  projectId: "issue-tracker-5c165",
  storageBucket: "issue-tracker-5c165.firebasestorage.app",
  messagingSenderId: "608228104920",
  appId: "1:608228104920:web:be35a656bfe44e3e77d5ad",
  measurementId: "G-B9WBQCESNQ"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
