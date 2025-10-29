// squad.js

const FOOTBALL_API_KEY = "9ff3214827f67ec1fc1320ba33968714";
const MANCHESTER_UNITED_TEAM_ID = 33;

const squadContainer = document.getElementById("squad-container");

function fetchSquad() {
  const url = `https://v3.football.api-sports.io/players/squads?team=${MANCHESTER_UNITED_TEAM_ID}`;

  fetch(url, {
    headers: { "x-apisports-key": FOOTBALL_API_KEY }
  })
    .then(res => res.json())
    .then(data => {
      console.log(data);
      squadContainer.innerHTML = "";
      const players = data.response[0].players;

      players.forEach(player => {
        const div = document.createElement("div");
        div.classList.add("grid-item");
        div.innerHTML = `
          <img src="${player.photo}" alt="${player.name}">
          <h4>${player.name}</h4>
          <p>Age: ${player.age}</p>
          <p>Position: ${player.position}</p>
          <p>Shirt No: ${player.number || 'N/A'}</p>
        `;
        squadContainer.appendChild(div);
      });
    })
    .catch(err => {
      console.error("Error fetching squad:", err);
      squadContainer.innerHTML = "<p>Failed to load squad.</p>";
    });
}

document.addEventListener("DOMContentLoaded", fetchSquad);
