const authContainer = document.getElementById("authContainer");
const mainApp = document.getElementById("mainApp");

function login() {
  const user = document.getElementById("usernameInput").value.trim();
  const pass = document.getElementById("passwordInput").value.trim();
  if (!user || !pass) return alert("Username & Password required");

  localStorage.setItem("user", JSON.stringify({ user, pass }));
  showApp();
}

function showApp() {
  const saved = JSON.parse(localStorage.getItem("user"));
  if (!saved) return;

  authContainer.classList.add("hidden");
  mainApp.classList.remove("hidden");
}

function logout() {
  localStorage.removeItem("user");
  authContainer.classList.remove("hidden");
  mainApp.classList.add("hidden");
}

// INIT
showApp();