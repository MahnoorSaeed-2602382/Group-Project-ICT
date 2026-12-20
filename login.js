// Page 1: Login / Sign Up

// Show sign up form
function showSignup() {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("signupBox").style.display = "block";
}

// Show login form
function showLogin() {
    document.getElementById("signupBox").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
}

// Sign up
function signup() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var user = document.getElementById("signupUser").value;
    var pass = document.getElementById("signupPass").value;
    var confirm = document.getElementById("confirmPass").value;

    if (name == "" || email == "" || phone == "" || user == "" || pass == "") {
        alert("Please fill all the fields");
    } else if (pass != confirm) {
        alert("Passwords do not match");
    } else {
        // save the account in the browser
        localStorage.setItem("username", user);
        localStorage.setItem("password", pass);
        localStorage.setItem("loggedIn", "yes");
        alert("Account created! Welcome " + name);
        window.location.href = "home.html";
    }
}

// Login
function login() {
    var user = document.getElementById("loginUser").value;
    var pass = document.getElementById("loginPass").value;

    if (user == "" || pass == "") {
        alert("Please enter username and password");
    } else if (user == localStorage.getItem("username") && pass == localStorage.getItem("password")) {
        localStorage.setItem("loggedIn", "yes");
        alert("Login successful!");
        window.location.href = "home.html";
    } else {
        alert("Wrong username or password");
    }
}
