const username = "AlinaSkultecka";

// Repositories to display, in preferred order
const featuredRepos = [
    "DataDoc",
    "BlogHub_API",
    "AuctionWeb_Fullstack",
    "QuizGameWPF"
];

const container = document.getElementById("projects-grid");

// Fetch repositories from GitHub
fetch(`https://api.github.com/users/${username}/repos?per_page=100`, {
    cache: "no-store"
})
    .then(res => {
        if (!res.ok) {
            throw new Error(`GitHub API error: ${res.status}`);
        }

        return res.json();
    })
    .then(repos => {

        // Clear existing project cards
        container.innerHTML = "";

        // Display repositories in the selected order
        featuredRepos.forEach(repoName => {

            const repo = repos.find(repo =>
                repo.name === repoName
            );

            // Skip missing repositories
            if (!repo) {
                console.warn(`Repository not found: ${repoName}`);
                return;
            }

            // Create project card
            const card = document.createElement("a");

            card.className = "project-card";
            card.href = repo.html_url;
            card.target = "_blank";
            card.rel = "noopener noreferrer";

            card.innerHTML = `
                <h4>${repo.name}</h4>

                <p class="muted">
                    ${repo.description || "No description yet"}
                </p>

                <div class="project-meta">
                    <span>${repo.language || "—"}</span>
                    <span>⭐ ${repo.stargazers_count}</span>
                </div>
            `;

            container.appendChild(card);
        });
    })
    .catch(err => {
        console.error("GitHub API error:", err);

        container.textContent =
            "Unable to load projects. Please try again later.";
    });