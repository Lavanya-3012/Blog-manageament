document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(function(user){
        return user.email === email && user.password === password;
    });

    if(validUser){

        localStorage.setItem("loggedInUser", validUser.name);

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    }else{

        alert("Invalid Email or Password!");

    }

});