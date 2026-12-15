document.addEventListener("DOMContentLoaded", () => {
  const username = "XSamuraiCoder";
  const listElement = document.getElementById("repo-list");
  const pageUrl = (name) => `https://${username.toLowerCase()}.github.io/${name}/`;

  // Featured project, set in featured.js
  const featuredDesc = document.getElementById("featured-desc");
  const featuredPage = document.getElementById("featured-page");
  const featuredLogo = document.getElementById("featured-logo");
  document.getElementById("featured-title").textContent = `Featured project: ${FEATURED.repo}`;
  document.getElementById("featured-repo").href = `https://github.com/${username}/${FEATURED.repo}`;
  featuredPage.href = pageUrl(FEATURED.repo);
  featuredDesc.textContent = FEATURED.description;
  if (FEATURED.logo) {
    featuredLogo.src = FEATURED.logo;
    featuredLogo.hidden = false;
  }

  fetch(`https://api.github.com/users/${username}/repos?per_page=100`)
    .then((response) => {
      if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
      return response.json();
    })
    .then((repos) => {
      const featured = repos.find((repo) => repo.name === FEATURED.repo);
      if (featured) {
        featuredDesc.textContent = FEATURED.description || featured.description || "";
        featuredPage.hidden = !featured.has_pages;
      }

      repos
        .filter((repo) => !["xsamuraicoder.github.io", FEATURED.repo].includes(repo.name))
        .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
        .forEach((repo) => {
          const item = document.createElement("li");

          const title = document.createElement("h3");
          title.className = "repo-title";
          title.textContent = repo.name;

          const meta = document.createElement("span");
          meta.className = "repo-meta";
          meta.textContent = [repo.language, repo.fork && "fork"].filter(Boolean).join(", ");
          title.appendChild(meta);

          const desc = document.createElement("p");
          desc.className = "repo-desc";
          desc.textContent = repo.description ?? "No Description Given.";

          const links = document.createElement("div");
          links.className = "repo-links";

          const repoLink = document.createElement("a");
          repoLink.textContent = "Open repo";
          repoLink.href = repo.html_url;

          if (repo.has_pages) {
            const pageLink = document.createElement("a");
            pageLink.textContent = "Open page";
            pageLink.href = pageUrl(repo.name);
            links.appendChild(pageLink);
          }
          links.appendChild(repoLink);

          item.append(title, desc, links);
          listElement.appendChild(item);
        });
    })
    .catch((error) => {
      const message = document.createElement("li");
      message.textContent = "Couldn't load projects. Try again later, or browse them on GitHub.";
      listElement.appendChild(message);
      console.error(error);
    });
});