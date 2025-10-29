// lineup.js

const FOOTBALL_API_KEY = "9ff3214827f67ec1fc1320ba33968714";
const MANCHESTER_UNITED_TEAM_ID = 33;

const lineupContainer = document.getElementById("lineup-container");

function fetchLineup() {
  const url = `https://v3.football.api-sports.io/fixtures?team=${MANCHESTER_UNITED_TEAM_ID}&next=1`;

  fetch(url, {
    method : "GET",
    headers: { "x-apisports-key": "9ff3214827f67ec1fc1320ba33968714" }
  })
    .then(res => res.json())
    .then(data => {
      console.log(data)
      if (!data.response.length) {
        lineupContainer.innerHTML = "<p>No upcoming match lineup available.</p>";
        return;
      }

      const fixtureId = data.response[0].fixture.id;
      fetch(`https://v3.football.api-sports.io/fixtures/lineups?fixture=${fixtureId}`, {
        headers: { "x-apisports-key": FOOTBALL_API_KEY }
      })
        .then(res => res.json())
        .then(lineupData => {
          const lineup = lineupData.response.find(team => team.team.id === MANCHESTER_UNITED_TEAM_ID);
          if (!lineup) {
            lineupContainer.innerHTML = "<p>No lineup data available yet.</p>";
            return;
          }

          lineupContainer.innerHTML = `<h4>Formation: ${lineup.formation}</h4>`;
          lineup.startXI.forEach(player => {
            const div = document.createElement("div");
            div.classList.add("card");
            div.innerHTML = `
              <p>${player.player.name} (${player.player.number})</p>
              <p>Position: ${player.player.pos}</p>
            `;
            lineupContainer.appendChild(div);
          });
        });
    })
    .catch(err => {
      console.error("Error fetching lineup:", err);
      lineupContainer.innerHTML = "<p>Failed to load lineup data.</p>";
    });
}

document.addEventListener("DOMContentLoaded", fetchLineup);
