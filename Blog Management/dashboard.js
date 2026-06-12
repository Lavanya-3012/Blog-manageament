let user = localStorage.getItem("loggedInUser");

if(!user){

    alert("Please Login First!");

    window.location.href = "login.html";
}

document.getElementById("welcome").innerText =
"Welcome " + user;

let posts = JSON.parse(localStorage.getItem("posts")) || [];

let postsContainer =
document.getElementById("postsContainer");

displayPosts();
<button onclick="openComments()">
Comments
</button>

function displayPosts(){
    function openComments(){

window.location.href = "comments.html";

}

    postsContainer.innerHTML = "";

    posts.forEach(function(post,index){

        postsContainer.innerHTML += `

        <div class="post">

            <h3>${post.title}</h3>

            <p>${post.content}</p>

            <button onclick="editPost(${index})">
            Edit
            </button>

            <button onclick="deletePost(${index})">
            Delete
            </button>

        </div>

        `;
    });
}

function editPost(index){

    localStorage.setItem("editIndex", index);

    window.location.href = "edit-post.html";
}

function deletePost(index){

    if(confirm("Are you sure?")){

        posts.splice(index,1);

        localStorage.setItem(
            "posts",
            JSON.stringify(posts)
        );

        displayPosts();
    }
}

function logout(){

    localStorage.removeItem("loggedInUser");

    window.location.href = "login.html";
}