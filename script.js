const todayDateEl = document.getElementById("todayDate");
const sessionsCompletedEl = document.getElementById("sessionsCompleted");
const remainingTargetEl = document.getElementById("remainingTarget");
const numberOfSessionsEl = document.getElementById("numberOfSessions");
const daysRemainingEl = document.getElementById("daysRemaining");
const sessionForm = document.getElementById("sessionForm");
const sessionList = document.getElementById("sessionList");
const clearAllBtn = document.getElementById("clearAll");

const TOTAL_TARGET = 30;
const TARGET_PER_DAY = 2;
const EXAM_DATE = new Date("2025-10-15");

// Load saved data
let sessions = JSON.parse(localStorage.getItem("sessions")) || [];

function updateStats() {
  // Today's date
  const today = new Date();
  todayDateEl.textContent = today.toLocaleDateString();

  // Sessions completed
  const totalSessions = sessions.reduce((sum, s) => sum + s.count, 0);
  sessionsCompletedEl.textContent = totalSessions;

  // Remaining target
  remainingTargetEl.textContent = TOTAL_TARGET - totalSessions;

  // Number of sessions added
  numberOfSessionsEl.textContent = sessions.length;

  // Days remaining
  const diffTime = EXAM_DATE - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  daysRemainingEl.textContent = diffDays >= 0 ? diffDays : 0;

  // Render session list
  sessionList.innerHTML = "";
  sessions.forEach((s, index) => {
    const li = document.createElement("li");
    li.textContent = `${s.date} - ${s.count} sessions`;
    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.style.marginLeft = "10px";
    delBtn.onclick = () => {
      sessions.splice(index, 1);
      saveData();
      updateStats();
    };
    li.appendChild(delBtn);
    sessionList.appendChild(li);
  });
}

function saveData() {
  localStorage.setItem("sessions", JSON.stringify(sessions));
}

sessionForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const date = document.getElementById("sessionDate").value;
  const count = parseInt(document.getElementById("sessionCount").value);
  if (!date || isNaN(count) || count <= 0) return;

  sessions.push({ date, count });
  saveData();
  updateStats();

  sessionForm.reset();
});

clearAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to clear all data?")) {
    sessions = [];
    saveData();
    updateStats();
  }
});

// Initialize
updateStats();