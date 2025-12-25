function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;
  const error = document.getElementById("error");

  if (user === "mathias" && pass === "1234") {
    window.location.href = "dashboard.html";
  } else {
    error.style.display = "block";
  }
}
