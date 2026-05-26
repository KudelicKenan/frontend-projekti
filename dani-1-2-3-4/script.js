let barcaPlayers = [
    {
        ime: "Lamine Yamal",
        pozicija: "Napadač",
        broj: 19
    },
    {
        ime: "Pedri",
        pozicija: "Vezni",
        broj: 8
    },
    {
        ime: "Gavi",
        pozicija: "Vezni",
        broj: 6
    },
    {
        ime: "Robert Lewandowski",
        pozicija: "Napadač",
        broj: 9
    },
    {
        ime: "Frenkie de Jong",
        pozicija: "Vezni",
        broj: 21
    },
    {
        ime: "Jules Koundé",
        pozicija: "Obrana",
        broj: 23
    },
    {
        ime: "Ronald Araújo",
        pozicija: "Obrana",
        broj: 4
    },
];

barcaPlayers.forEach(player => {
    console.log(
        `${player.ime} nosi broj ${player.broj}`
    );
});


const container =
document.getElementById("squad-container");

const info =
document.getElementById("info");

const searchInput =
document.getElementById("searchInput");

const positionFilter =
document.getElementById("positionFilter");


function renderPlayers(players = barcaPlayers){

    const html = players.map((player,index) => {

        return `
        <div class="player-card">

            <h2>
                #${player.broj}
                ${player.ime}
            </h2>

            <p>
                <strong>Pozicija:</strong>
                ${player.pozicija}
            </p>

            <div class="card-buttons">

                <button
                    class="rename-btn"
                    onclick="renamePlayer(${index})"
                >
                    Promijeni ime
                </button>

                <button
                    class="delete-btn"
                    onclick="deletePlayer(${index})"
                >
                    Obriši
                </button>

            </div>

        </div>
        `;

    }).join("");

    container.innerHTML = html;

    info.textContent =
    `Ukupno igrača: ${players.length}`;
}

renderPlayers();

document .getElementById("addPlayerBtn")
.addEventListener("click", () => {

    const ime =
    document.getElementById("playerName").value;

    const pozicija =
    document.getElementById("playerPosition").value;

    const broj =
    document.getElementById("playerNumber").value;

    if(
        ime === "" ||
        pozicija === "" ||
        broj === ""
    ){
        return;
    }

    barcaPlayers.push({
        ime,
        pozicija,
        broj
    });

    renderPlayers();

});

function deletePlayer(index){

    barcaPlayers.splice(index,1);

    renderPlayers();
}

function renamePlayer(index){

    barcaPlayers[index].ime =
    "Barcelona Star";

    renderPlayers();
}


function applyFilters(){

    const search =
    searchInput.value.toLowerCase();

    const position =
    positionFilter.value;

    const filtered =
    barcaPlayers.filter(player => {

        const matchesName =
        player.ime
        .toLowerCase()
        .includes(search);

        const matchesPosition =
        position === "Sve" ||
        player.pozicija === position;

        return (
            matchesName &&
            matchesPosition
        );
    });

    renderPlayers(filtered);
}

searchInput
.addEventListener("input", applyFilters);

positionFilter
.addEventListener("change", applyFilters);


const lewandowski =
barcaPlayers.find(player =>
player.ime === "Robert Lewandowski"
);

console.log(
    "Pronađen igrač:",
    lewandowski
);


document
.getElementById("loadUsersBtn")
.addEventListener(
    "click",
    loadUsers
);

function loadUsers(){

    fetch(
        "https://jsonplaceholder.typicode.com/users"
    )
    .then(response => response.json())
    .then(users => {

        const html =
        users.map(user => {

            return `
            <div class="player-card">

                <h2>${user.name}</h2>

                <p>
                    ${user.email}
                </p>

                <p>
                    ${user.phone}
                </p>

            </div>
            `;

        }).join("");

        container.innerHTML = html;

        info.textContent =
        "Podaci učitani preko Fetch API-ja";
    });
}