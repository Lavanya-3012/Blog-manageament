let editIndex = localStorage.getItem("editIndex");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

if(editIndex === null){

    alert("No Post Selected!");

    window.location.href = "dashboard.html";

}

document.getElementById("title").value =
posts[editIndex].title;

document.getElementById("content").value =
posts[editIndex].content;

document.getElementById("editForm").addEventListener("submit", function(e){

    e.preventDefault();

    posts[editIndex].title =
    document.getElementById("title").value;

    posts[editIndex].content =
    document.getElementById("content").value;

    localStorage.setItem("posts", JSON.stringify(posts));

    localStorage.removeItem("editIndex");

    alert("Post Updated Successfully!");

    window.location.href = "dashboard.html";

});