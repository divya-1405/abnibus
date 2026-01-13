// js/auth.js

import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// SIGNUP

const signupBtn = document.getElementById("signupBtn");

if (signupBtn) {
  signupBtn.addEventListener("click", async () => {
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;
    const message = document.getElementById("message");

    if (!email.includes("@")) {
      alert("Please enter valid email");
      return;
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }
 {
      message.innerText = "Please fill all fields";
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Signup successful!");
      window.location.href = "dashboard.html";
    } catch (error) {
      message.innerText = error.message;
      console.error(error);
    }
  });
}


// LOGIN
const loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
  loginBtn.addEventListener("click", async () => {
    const email = document.getElementById("loginEmail").value;
    const pass = document.getElementById("loginPassword").value;

    try {
      await signInWithEmailAndPassword(auth, email, pass);
      window.location.href = "dashboard.html";
    } catch (err) {
      alert(err.message);
    }
  });
}

// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "index.html";
  });
}

// Protect dashboard
onAuthStateChanged(auth, (user) => {
  if (window.location.pathname.includes("dashboard") && !user) {
    window.location.href = "index.html";
  }
});
onAuthStateChanged(auth, (user) => {
  if (user) {
    const emailEl = document.getElementById("userEmail");
    if (emailEl) emailEl.innerText = user.email;
  } else if (window.location.pathname.includes("dashboard")) {
    window.location.href = "index.html";
  }
});
