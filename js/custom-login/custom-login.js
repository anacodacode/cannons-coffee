const form = document.getElementById("loginForm");
const welcome = document.getElementById("welcome");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Password:", password);
  welcome.textContent = `Welcome, ${name}! You are logged in!`;
  form.style.display = "none";
});