let user = localStorage.getItem("loggedInUser");

if(!user){

    alert("Please Login First!");

    window.location.href = "login.html";

}

document.getElementById("postForm").addEventListener("submit", function(e){

    e.preventDefault();

    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    posts.push({
        title: title,
        content: content,
        author: user
    });

    localStorage.setItem("posts", JSON.stringify(posts));

    alert("Post Created Successfully!");

    window.location.href = "dashboard.html";

});
