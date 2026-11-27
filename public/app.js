// Get the elements from the page
var message = document.getElementById("message");
var authSection = document.getElementById("authSection");
var profileSection = document.getElementById("profileSection");
var welcome = document.getElementById("welcome");
var userEmail = document.getElementById("userEmail");

// Show a message (type can be success, danger or info)
function showMessage(text, type) {
  message.className = "alert alert-" + type;
  message.textContent = text;
}

// Show the register and login forms
function showForms() {
  authSection.classList.remove("d-none");
  profileSection.classList.add("d-none");
}

// Register a new user
async function register() {
  var name = document.getElementById("regName").value.trim();
  var email = document.getElementById("regEmail").value.trim();
  var password = document.getElementById("regPassword").value;

  if (name === "" || email === "" || password === "") {
    showMessage("Please fill all the fields", "danger");
    return;
  }
  if (password.length < 6) {
    showMessage("Password must have at least 6 characters", "danger");
    return;
  }

  try {
    var response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, email: email, password: password })
    });
    var data = await response.json();

    if (response.ok) {
      showMessage("Registered successfully. Please login.", "success");
      document.getElementById("regName").value = "";
      document.getElementById("regEmail").value = "";
      document.getElementById("regPassword").value = "";
    } else {
      showMessage(data.message, "danger");
    }
  } catch (error) {
    showMessage("Server error. Please try again.", "danger");
  }
}

// Login and save the token in local storage
async function login() {
  var email = document.getElementById("loginEmail").value.trim();
  var password = document.getElementById("loginPassword").value;

  if (email === "" || password === "") {
    showMessage("Please enter email and password", "danger");
    return;
  }

  try {
    var response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password })
    });
    var data = await response.json();

    if (response.ok) {
      localStorage.setItem("token", data.token);
      message.className = "";
      message.textContent = "";
      showProfile();
    } else {
      showMessage(data.message, "danger");
    }
  } catch (error) {
    showMessage("Server error. Please try again.", "danger");
  }
}

// Get the user details from the protected route using the token
async function showProfile() {
  var token = localStorage.getItem("token");

  if (!token) {
    showForms();
    return;
  }

  try {
    var response = await fetch("/api/profile", {
      headers: { "Authorization": "Bearer " + token }
    });

    if (!response.ok) {
      // token is wrong or expired
      localStorage.removeItem("token");
      showForms();
      showMessage("Session expired. Please login again.", "danger");
      return;
    }

    var user = await response.json();
    welcome.textContent = "Welcome, " + user.name + "!";
    userEmail.textContent = user.email;
    authSection.classList.add("d-none");
    profileSection.classList.remove("d-none");
  } catch (error) {
    showMessage("Server error. Please try again.", "danger");
  }
}

// Logout: just remove the token from the browser
function logout() {
  localStorage.removeItem("token");
  showForms();
  showMessage("Logged out successfully", "info");
}

// Events
document.getElementById("registerBtn").addEventListener("click", register);
document.getElementById("loginBtn").addEventListener("click", login);
document.getElementById("logoutBtn").addEventListener("click", logout);

// If the user already has a token, show the profile when the page loads
showProfile();
