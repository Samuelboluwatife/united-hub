// main.js

// ===== CONFIG =====
const NEWS_API_KEY = "e8335c118dba4e7c975239b9c367e0d0"; 
const FOOTBALL_API_KEY = "9ff3214827f67ec1fc1320ba33968714";

// Replace with Manchester United team ID from API-Football
const MANCHESTER_UNITED_TEAM_ID = 33;

// ===== DOM ELEMENTS =====
const newsContainer = document.getElementById("news-container");
const nextMatchCard = document.getElementById("next-match-card");

// ===== FETCH LATEST NEWS =====
function fetchLatestNews() {
  const url = `https://newsapi.org/v2/everything?q=Manchester%20United&sortBy=publishedAt&pageSize=?&apiKey=${NEWS_API_KEY}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
        console.log(data);
      newsContainer.innerHTML = "";
      data.articles.forEach(article => {
        const div = document.createElement("div");
        div.classList.add("card");
        div.innerHTML = `
        <img src ="${article.urlToImage}">
          <h4>${article.title}</h4>
          <p>${article.description || ""}</p>
          <a href="${article.url}" target="_blank">Read More</a>
        `;
        newsContainer.appendChild(div);
      });
    })
    .catch(err => {
      console.error("Error fetching news:", err);
      newsContainer.innerHTML = "<p>Failed to load news.</p>";
    });
}



document.addEventListener("DOMContentLoaded", () => {
  fetchLatestNews();
  fetchNextMatch();
});
