const API_KEY = "123"; // Free API key for TheSportsDB
const TEAM_NAME = "Manchester United";
const fixturesContainer = document.getElementById("fixtures-container");

// Fetch team ID by team name
function getTeamID(teamName) {
  return fetch(`https://www.thesportsdb.com/api/v1/json/${API_KEY}/searchteams.php?t=${encodeURIComponent(teamName)}`)
    .then(res => res.json())
    .then(data => {
      if (data.teams && data.teams.length > 0) {
        return data.teams[0].idTeam;
      } else {
        throw new Error("Team not found.");
      }
    });
}

// Fetch upcoming fixtures using team ID
function fetchUpcomingFixtures(teamId) {
  fetch(`https://www.thesportsdb.com/api/v1/json/${API_KEY}/eventsnext.php?id=${teamId}`)
    .then(res => res.json())
    .then(data => {
      console.log(data)
      fixturesContainer.innerHTML = ""; // Clear loading message

      if (!data.events || data.events.length === 0) {
        fixturesContainer.innerHTML = "<p>No upcoming fixtures found.</p>";
        return;
      }

      data.events.forEach(event => {
        const card = document.createElement("div");
        card.classList.add("fixture-card");

        const date = new Date(event.dateEvent + " " + event.strTime).toLocaleString();

        card.innerHTML = `
          <img src ="${event.strBanner}">
          <h3>${event.strHomeTeam} vs ${event.strAwayTeam}</h3>
          <p class="date">${date}</p>
          <p class="competition">${event.strLeague}</p>
          <p class="stadium">${event.strVenue ? event.strVenue : "Stadium info not available"}</p>
        `;

        fixturesContainer.appendChild(card);
      });
    })
    .catch(err => {
      fixturesContainer.innerHTML = `<p>Error fetching fixtures: ${err.message}</p>`;
      console.error(err);
    });
}


const MANCHESTER_UNITED_TEAM_ID = 133612;

const pastResultsContainer = document.getElementById("past-results-container");

// ===== FETCH PAST RESULTS =====
function fetchPastResults() {
  const url = `https://www.thesportsdb.com/api/v1/json/${API_KEY}/eventslast.php?id=${MANCHESTER_UNITED_TEAM_ID}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      console.log("Past results data:", data); 

      pastResultsContainer.innerHTML = ""; 

      if (!data.results || data.results.length === 0) {
        pastResultsContainer.innerHTML = "<p>No past results found.</p>";
        return;
      }

      // Loop through results
      data.results.forEach(match => {
        const card = document.createElement("div");
        card.classList.add("result-card");

        const matchDate = new Date(match.dateEvent).toLocaleDateString();

        card.innerHTML = `
         <img src ="${match.strBanner}">
          <h4>${match.strHomeTeam} ${match.intHomeScore} - ${match.intAwayScore} ${match.strAwayTeam}</h4>
          <p class="date"><strong>Date:</strong> ${matchDate}</p>
          <p class="competition"><strong>Competition:</strong> ${match.strLeague}</p>
          <p class="stadium"><strong>Venue:</strong> ${match.strVenue || "Not Available"}</p>
        `;

        pastResultsContainer.appendChild(card);
      });
    })
    .catch(err => {
      console.error("Error fetching past results:", err);
      pastResultsContainer.innerHTML = "<p>Failed to load past results.</p>";
    });
}

// Run when the page loads
document.addEventListener("DOMContentLoaded", fetchPastResults);





// Run on page load
document.addEventListener("DOMContentLoaded", () => {
  getTeamID(TEAM_NAME)
    .then(teamId => fetchUpcomingFixtures(teamId))
    .catch(err => {
      fixturesContainer.innerHTML = `<p>Error: ${err.message}</p>`;
      console.error(err);
    });
    fetchPastResults
});
