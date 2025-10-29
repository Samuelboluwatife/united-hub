// transfers.js

 const API_KEY = "9ff3214827f67ec1fc1320ba33968714"; // Replace with your actual key
    const TEAM_ID = 33; // Manchester United
    const transfersContainer = document.getElementById("transfers-container");

    const url = `https://v3.football.api-sports.io/transfers?team=${TEAM_ID}`;

    fetch(url, {
      method: "GET",
      headers: {
        "x-apisports-key": API_KEY
      }
    })
    .then(response => response.json())
    .then(data => {
      console.log("Transfer Data:", data); // Debugging
      transfersContainer.innerHTML = "";

      if (!data.response || data.response.length === 0) {
        transfersContainer.innerHTML = "<p>No recent transfers found.</p>";
        return;
      }

      data.response.forEach(item => {
        const player = item.player.name;
        const latestTransfer = item.transfers[0]; // The most recent transfer

        const card = document.createElement("div");
        card.classList.add("transfer-card");
        card.innerHTML = 
        `<h3>${player}</h3>
          <p><strong>From:</strong> ${latestTransfer.teams.out.name}</p>
          <p><strong>To:</strong> ${latestTransfer.teams.in.name}</p>
          <p><strong>Date:</strong> ${new Date(latestTransfer.date).toLocaleDateString()}</p>
          <p><strong>Type:</strong> ${latestTransfer.type}</p>
        `;
        transfersContainer.appendChild(card);
      });
    })
    .catch(error => {
      console.error("Error fetching transfers:", error);
      transfersContainer.innerHTML = "<p>Failed to load transfer data.</p>";
    });