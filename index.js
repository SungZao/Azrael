function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;
  const error = document.getElementById("error");

  if (user === "tributus" && pass === "mapleridge") {
    window.location.href = "dashboard.html";
  } else {
    error.style.display = "block";
  }
}
