const API = "http://127.0.0.1:8000";

// Tab switching
document.getElementById("loginTab").addEventListener("click", () => {
  document.getElementById("loginTab").classList.add("active");
  document.getElementById("signupTab").classList.remove("active");
  document.getElementById("loginForm").classList.add("active");
  document.getElementById("signupForm").classList.remove("active");
});

document.getElementById("signupTab").addEventListener("click", () => {
  document.getElementById("signupTab").classList.add("active");
  document.getElementById("loginTab").classList.remove("active");
  document.getElementById("signupForm").classList.add("active");
  document.getElementById("loginForm").classList.remove("active");
});

// Login function
async function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!username || !password) {
    alert("Please enter username and password");
    return;
  }

  try {
    const res = await fetch(API + "/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.detail || "Login failed");
      return;
    }

    // Store user data
    localStorage.setItem("currentUser", JSON.stringify(data.user));
    window.location.href = "dashboard.html";

  } catch (err) {
    console.error(err);
    alert("Cannot connect to server. Make sure backend is running.");
  }
}

// Signup function
async function signup() {
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const username = document.getElementById("signupUsername").value.trim();
  const college = document.getElementById("signupCollege").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  // Validation
  if (!name || !email || !username || !college || !password) {
    alert("Please fill in all fields");
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address");
    return;
  }

  // Password validation (minimum 6 characters)
  if (password.length < 6) {
    alert("Password must be at least 6 characters long");
    return;
  }

  try {
    const res = await fetch(API + "/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        name, 
        email, 
        username, 
        college, 
        password 
      })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.detail || "Signup failed");
      return;
    }

    // Store user data and redirect
    localStorage.setItem("currentUser", JSON.stringify(data.user));
    alert("Account created successfully!");
    window.location.href = "dashboard.html";

  } catch (err) {
    console.error(err);
    alert("Cannot connect to server. Make sure backend is running.");
  }
}

// Event listeners
document.getElementById("loginBtn").addEventListener("click", login);
document.getElementById("signupBtn").addEventListener("click", signup);

// Enter key press
document.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    if (document.getElementById("loginForm").classList.contains("active")) {
      login();
    } else {
      signup();
    }
  }
});