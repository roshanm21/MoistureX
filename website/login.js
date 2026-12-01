var lang = localStorage.getItem("lang");
if (lang == null) {
  lang = "en";
}

if (localStorage.getItem("loggedin") == "yes") {
  window.location.href = "index.html";
}

function showLang() {
  if (lang == "en") {
    document.getElementById("subtext").innerHTML = "Smart lift irrigation for Pani Panchayat";
    document.getElementById("userlabel").innerHTML = "Username";
    document.getElementById("passlabel").innerHTML = "Password";
    document.getElementById("loginbtn").innerHTML = "Login";
    document.getElementById("langbtn").innerHTML = "ଓଡ଼ିଆ";
  } else {
    document.getElementById("subtext").innerHTML = "ପାଣି ପଞ୍ଚାୟତ ପାଇଁ ସ୍ମାର୍ଟ ଲିଫ୍ଟ ଜଳସେଚନ";
    document.getElementById("userlabel").innerHTML = "ଉପଯୋଗକର୍ତ୍ତା ନାମ";
    document.getElementById("passlabel").innerHTML = "ପାସୱାର୍ଡ";
    document.getElementById("loginbtn").innerHTML = "ଲଗଇନ୍";
    document.getElementById("langbtn").innerHTML = "English";
  }
}

function changeLang() {
  if (lang == "en") {
    lang = "or";
  } else {
    lang = "en";
  }
  localStorage.setItem("lang", lang);
  showLang();
}

function login() {
  var user = document.getElementById("username").value.trim().toLowerCase();
  var pass = document.getElementById("password").value.trim();
  var error = document.getElementById("error");

  if (user == "" || pass == "") {
    if (lang == "en") {
      error.innerHTML = "Please fill both fields";
    } else {
      error.innerHTML = "ଦୟାକରି ଦୁଇଟି ଯାକ ଭରନ୍ତୁ";
    }
    return;
  }

  if (user == "operator" && pass == "jal123") {
    localStorage.setItem("loggedin", "yes");
    localStorage.setItem("user", user);
    window.location.href = "index.html";
  } else {
    if (lang == "en") {
      error.innerHTML = "Wrong username or password";
    } else {
      error.innerHTML = "ଭୁଲ ନାମ କିମ୍ବା ପାସୱାର୍ଡ";
    }
  }
}

document.getElementById("password").addEventListener("keyup", function (e) {
  if (e.key == "Enter") {
    login();
  }
});

showLang();
