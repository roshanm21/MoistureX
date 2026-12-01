if (localStorage.getItem("loggedin") != "yes") {
  window.location.href = "login.html";
}

var user = localStorage.getItem("user");
if (user != null) {
  document.getElementById("hello").innerHTML = "Logged in as " + user;
}

function openDemo() {
  window.location.href = "dashboard.html";
}

function logout() {
  localStorage.removeItem("loggedin");
  window.location.href = "login.html";
}
