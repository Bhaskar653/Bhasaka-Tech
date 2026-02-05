     fetch("https://gorest.co.in/public/v2/posts")
        .then(response => response.json())
        .then(posts => {
            const container = document.getElementById("postsContainer");

            posts.forEach(post => {
                const card = document.createElement("div");
                card.className = "card";
                card.innerHTML = `
                    <div class="post-id">Post ID: ${post.id}</div>
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                `;

                container.appendChild(card);
            });
        })
        .catch(error => {
            console.error("Error fetching posts:", error);
        });