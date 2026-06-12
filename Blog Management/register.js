document.getElementById("registerForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

let users = JSON.parse(localStorage.getItem("users")) || [];

// Check if email already exists
let userExists = users.find(function(user){
    return user.email === email;
});

if(userExists){
    alert("Email already registered!");
    return;
}

// Save new user
users.push({
    name: name,
    email: email,
    password: password
});

localStorage.setItem("users", JSON.stringify(users));

alert("Registration Successful!");

window.location.href = "login.html";

});