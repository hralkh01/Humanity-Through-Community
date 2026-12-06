const form = document.getElementById("postForm");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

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

        const posts =
            JSON.parse(
                localStorage.getItem("posts")
            ) || [];

        posts.push(post);

        localStorage.setItem(
            "posts",
            JSON.stringify(posts)
        );

        alert("Post Created!");

        form.reset();

    });

}

const feed =
    document.getElementById("feedContainer");

if (feed) {

    const posts =
        JSON.parse(
            localStorage.getItem("posts")
        ) || [];

    posts.forEach(post => {

        feed.innerHTML += `

        <div class="feed-post">

            <h3>${post.category}</h3>

            <h4>${post.title}</h4>

            <p>${post.content}</p>

        </div>

        `;

    });

}