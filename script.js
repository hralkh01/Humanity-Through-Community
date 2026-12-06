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
const searchInput =
document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const filter =
        searchInput.value.toLowerCase();

        const posts =
        document.querySelectorAll(".feed-post");

        posts.forEach(post => {

            const text =
            post.innerText.toLowerCase();

            if (text.includes(filter)) {

                post.style.display = "block";

            } else {

                post.style.display = "none";

            }

        });

    });

}
const filterButtons =
document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category =
        button.dataset.category;

        const posts =
        document.querySelectorAll(".feed-post");

        posts.forEach(post => {

            if(
                category === "all" ||
                post.dataset.category === category
            ){

                post.style.display =
                "block";

            }else{

                post.style.display =
                "none";

            }

        });

    });

});
const darkButton =
document.getElementById("darkModeBtn");

if(darkButton){

    darkButton.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

    });

}