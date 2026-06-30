function addPost() {

    let title = document.getElementById("postTitle").value;
    let content = document.getElementById("postContent").value;

    // Check if fields are empty
    if (title === "" || content === "") {
        alert("Please enter both title and content.");
        return;
    }

    // Create a new blog post
    let post = document.createElement("div");
    post.className = "post";

    post.innerHTML = `
        <h3>${title}</h3>
        <p>${content}</p>
    `;

    // Display the post
    document.getElementById("posts").appendChild(post);

    // Clear input fields
    document.getElementById("postTitle").value = "";
    document.getElementById("postContent").value = "";
}