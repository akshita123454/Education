console.log("LearnSphere Platform Loaded");

/* ===== LOGIN SYSTEM ===== */
function login() {
  const role = document.getElementById("role").value;

  if (role === "student") {
    window.location.href = "student/dashboard.html";
  } else if (role === "teacher") {
    window.location.href = "teacher/dashboard.html";
  } else {
    window.location.href = "admin/dashboard.html";
  }
}

/* ===== SIGNUP ===== */
function signup() {
  alert("Account created successfully!");
  window.location.href = "login.html";
}

/* ===== CONTACT FORM ===== */
function sendMessage() {
  alert("Message sent successfully!");
}

/* ===== ANNOUNCEMENTS ===== */
function announce() {
  alert("Announcement posted!");
}

/* ===== CREATE COURSE ===== */
function createCourse() {
  const title = document.getElementById("title");

  if (!title.value) {
    alert("Please enter course title");
    return;
  }

  alert("Course created successfully!");
}

/* ===== SIMPLE AI TUTOR DEMO ===== */
function sendMessageTutor() {
  const input = document.getElementById("userInput");
  const messages = document.getElementById("messages");

  if (!input.value.trim()) return;

  messages.innerHTML += `<p><b>You:</b> ${input.value}</p>`;
  messages.innerHTML += `<p><b>AI Tutor:</b> Great question! Explanation feature coming soon.</p>`;

  input.value = "";
  messages.scrollTop = messages.scrollHeight;
}
