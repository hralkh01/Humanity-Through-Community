const form =
document.getElementById("postForm");

if(form){

    form.addEventListener("submit",function(event){

        event.preventDefault();

        const title =
        document.getElementById("postTitle").value;

        const category =
        document.getElementById("postCategory").value;

        const content =
        document.getElementById("postContent").value;

        const post = {

            title,
            category,
            content

        };

        let posts =

        JSON.parse(
            localStorage.getItem("posts")
        ) || [];

        posts.push(post);

        localStorage.setItem(
            "posts",
            JSON.stringify(posts)
        );

        alert("Post saved!");

        form.reset();

    });

}