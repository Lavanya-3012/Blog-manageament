let comments =
JSON.parse(localStorage.getItem("comments")) || [];

let commentsContainer =
document.getElementById("commentsContainer");

displayComments();

document.getElementById("commentForm")
.addEventListener("submit", function(e){

e.preventDefault();

let commentText =
document.getElementById("commentText").value;

comments.push(commentText);

localStorage.setItem(
"comments",
JSON.stringify(comments)
);

document.getElementById("commentForm").reset();

displayComments();

});

function displayComments(){

commentsContainer.innerHTML = "";

comments.forEach(function(comment){

commentsContainer.innerHTML += `

<div class="comment">

<p>${comment}</p>

</div>

`;

});

}