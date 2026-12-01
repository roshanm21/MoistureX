let loggedIn = localStorage.getItem("loggedin") == "yes";
let user = localStorage.getItem("user");

if (loggedIn) {
  document.getElementById("authbtn").innerHTML = "Logout";
  if (user != null) {
    document.getElementById("hello").innerHTML = "Logged in as " + user;
  }
} else {
  document.getElementById("authbtn").innerHTML = "Login";
}

function openDemo() {
  if (localStorage.getItem("loggedin") == "yes") {
    window.location.href = "dashboard.html";
  } else {
    window.location.href = "login.html";
  }
}

function authClick() {
  if (localStorage.getItem("loggedin") == "yes") {
    localStorage.removeItem("loggedin");
    localStorage.removeItem("user");
    window.location.href = "index.html";
  } else {
    window.location.href = "login.html";
  }
}
