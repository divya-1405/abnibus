import { db } from "./firebase.js";
import {
  collection,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const issuesDiv = document.getElementById("issuesList");
const statusFilter = document.getElementById("filterStatus");
const priorityFilter = document.getElementById("filterPriority");

async function loadIssues() {
  issuesDiv.innerHTML = "Loading...";

  const q = query(collection(db, "issues"), orderBy("createdTime", "desc"));
  const snapshot = await getDocs(q);

  const statusVal = statusFilter.value;
  const priorityVal = priorityFilter.value;

  let html = "";

  snapshot.forEach(doc => {
    const issue = doc.data();

    if (statusVal && issue.status !== statusVal) return;
    if (priorityVal && issue.priority !== priorityVal) return;

    const readableTime = issue.createdTime
  ? new Date(issue.createdTime).toLocaleString()
  : "N/A";

html += `
  <div style="
    border:1px solid #ddd;
    padding:14px;
    margin:14px 0;
    border-radius:10px;
    background:#fff;
    box-shadow:0 4px 8px rgba(0,0,0,0.05)
  ">
    <h3 style="margin-bottom:6px">${issue.title}</h3>
    <p>${issue.description}</p>

    <label><b>Status:</b></label>
    <select onchange="updateStatus('${doc.id}', '${issue.status}', this.value)">
      <option ${issue.status === "Open" ? "selected" : ""}>Open</option>
      <option ${issue.status === "In Progress" ? "selected" : ""}>In Progress</option>
      <option ${issue.status === "Done" ? "selected" : ""}>Done</option>
    </select>

    <p><b>Priority:</b> ${issue.priority}</p>
    <p><b>Assigned To:</b> ${issue.assignedTo}</p>
    <p><b>Created By:</b> ${issue.createdBy}</p>
    <p><b>Created At:</b> ${readableTime}</p>
  </div>
`;

  });

  issuesDiv.innerHTML = html || "No issues found";
}
import { doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.updateStatus = async function (issueId, oldStatus, newStatus) {

  // 🚫 RULE IMPLEMENTED HERE
  if (oldStatus === "Open" && newStatus === "Done") {
    alert("You must move the issue to In Progress before marking it Done.");
    return;
  }

  try {
    await updateDoc(doc(db, "issues", issueId), {
      status: newStatus
    });

    alert("Status updated");
    location.reload();
  } catch (err) {
    console.error(err);
    alert("Failed to update status");
  }
};

statusFilter.addEventListener("change", loadIssues);
priorityFilter.addEventListener("change", loadIssues);

loadIssues();
