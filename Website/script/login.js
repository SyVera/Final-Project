// login.js
const users = [
  { email: "admin@truetaste.com", password: "admin123", role: "admin" },
  { email: "customer1@example.com", password: "cust123", role: "customer" },
  { email: "customer2@example.com", password: "cust456", role: "customer" }
];

// Grab elements
const loginBtn = document.querySelector(".login-btn");
const inputs = document.querySelectorAll(".input");
const emailInput = inputs[0];
const passwordInput = inputs[1];

// Optional: show login messages
let loginMsg = document.querySelector("#login-msg");
if (!loginMsg) {
  loginMsg = document.createElement("p");
  loginMsg.id = "login-msg";
  loginMsg.style.color = "red";
  loginMsg.style.marginTop = "10px";
  document.querySelector(".group").appendChild(loginMsg);
}

loginBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    loginMsg.innerText = "Please enter both email and password.";
    return;
  }

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    loginMsg.innerText = "Invalid email or password!";
    return;
  }

  // Store user in localStorage
  localStorage.setItem("loggedInUser", JSON.stringify(user));

  // Redirect based on role
  if (user.role === "admin") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "accountmanagement.html";
  }
});