import { db, auth } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  query
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const createBtn = document.getElementById("createIssueBtn");
const message = document.getElementById("issueMessage");

let currentUser = null;

// Get logged-in user
onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
  } else {
    window.location.href = "index.html";
  }
});

if (createBtn) {
  createBtn.addEventListener("click", async () => {
    const title = document.getElementById("issueTitle").value.trim();
    const desc = document.getElementById("issueDescription").value.trim();
    const priority = document.getElementById("issuePriority").value;
    const status = document.getElementById("issueStatus").value;
    const assignedTo = document.getElementById("assignedTo").value.trim();

    if (!title || !desc || !assignedTo) {
        message.innerText = "All fields are required";
        return;
    }
    

    // --- Similar issue detection ---
    const snapshot = await getDocs(query(collection(db, "issues")));
    const similar = snapshot.docs.find(doc =>
      doc.data().title.toLowerCase().includes(title.toLowerCase()) ||
      doc.data().description.toLowerCase().includes(desc.toLowerCase())
    );

    if (similar) {
      const proceed = confirm("Similar issue exists. Do you want to create anyway?");
      if (!proceed) return;
    }

    // --- Save to Firestore ---
    try {
      await addDoc(collection(db, "issues"), {
        title,
        description: desc,
        priority,
        status,
        assignedTo,
        createdBy: currentUser.email,
        createdTime: new Date().toISOString()
      });

      alert("Issue created!");
      window.location.href = "dashboard.html";
    } catch (err) {
      console.error(err);
      message.innerText = "Error creating issue";
    }
  });
}
