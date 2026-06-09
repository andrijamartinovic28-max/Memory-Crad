const divContainer = document.querySelector(".div-container");
const cardListItem = document.querySelector(".card-item-list");
const modal = document.querySelector(".modal");
const youWon = document.querySelector(".youWon");
const currentScore = document.querySelector(".currentScore");
const highScore = document.querySelector(".highScore");
const overlay = document.querySelector(".overlay");
console.log(cardListItem);

const caracters = [
  {
    name: "Gear Head",
    id: crypto.randomUUID(),
    Image: "gear-head.png",
    isClicked: false,
  },
  {
    name: "Squanchy",
    id: crypto.randomUUID(),
    Image: "squanchy.png",
    isClicked: false,
  },
  {
    name: "Snuffles",
    id: crypto.randomUUID(),
    Image: "snuffles.png",
    isClicked: false,
  },
  {
    name: "Krombopulos Michael",
    id: crypto.randomUUID(),
    Image: "KrombopulosMichael.png",
    isClicked: false,
  },
  {
    name: "Coach Feratu",
    id: crypto.randomUUID(),
    Image: "Feratu.png",
    isClicked: false,
  },
  {
    name: "Bird Person",
    id: crypto.randomUUID(),
    Image: "birdperson.png",
    isClicked: false,
  },
  {
    name: "Prince Nebulon",
    id: crypto.randomUUID(),
    Image: "Nebulon.png",
    isClicked: false,
  },
  {
    name: "Scarry Terry",
    id: crypto.randomUUID(),
    Image: "terry.png",
    isClicked: false,
  },
  {
    name: "Doofus Rick",
    id: crypto.randomUUID(),
    Image: "dufus.png",
    isClicked: false,
  },
  {
    name: "President Curtis",
    id: crypto.randomUUID(),
    Image: "president.png",
    isClicked: false,
  },
  {
    name: "Abrodolph Lincoler",
    id: crypto.randomUUID(),
    Image: "lincoler.png",
    isClicked: false,
  },
  {
    name: "Rick Sanchez",
    id: crypto.randomUUID(),
    Image: "rick.png",
    isClicked: false,
  },
];
let countCurrent = 0;
let countHigh = 0;
cardListItem.addEventListener("click", function (e) {
  const li = e.target.closest("li");

  const clicked = caracters.find((caracter) => li.id === caracter.id);
  if (!clicked.isClicked) {
    console.log(clicked.name);
    clicked.isClicked = true;

    suffleArray(caracters);
    cardListItem.innerHTML = ``;
    renderCaracters();

    countCurrent++;
    currentScore.innerHTML = `Current score:${countCurrent}`;
    if (countCurrent >= countHigh) {
      countHigh = countCurrent;
      highScore.innerHTML = `High score:${countHigh}`;
    }
    const isGameOver = caracters.every(
      (caracter) => caracter.isClicked === true,
    );
    if (isGameOver) {
      displayWon();
      overlay.classList.remove("hidden");
    }
  } else {
    displayModal();
    overlay.classList.remove("hidden");
  }
});

function renderCaracters() {
  caracters.forEach((caracter) => {
    const liElement = document.createElement("li");
    liElement.id = caracter.id;
    liElement.classList.add("listElement");
    liElement.innerHTML = `
    <div class="div-item">
    <img     class="image"   src="${caracter.Image}"  >
    <h2>${caracter.name}</h2>
    </div>`;

    cardListItem.appendChild(liElement);
  });
}
renderCaracters();

function displayModal() {
  modal.innerHTML = `<h2 class="gameOver">Game Over</h2>
      <p class="p">Your score:${countCurrent}</p>
      <button class="btn" id="play">Play Again</button>`;
  modal.classList.remove("hidden");
}

modal.addEventListener("click", function (e) {
  if (e.target.id === "play") {
    caracters.forEach((caracter) => {
      caracter.isClicked = false;
    });
    countCurrent = 0;
    currentScore.innerHTML = `Current score:${countCurrent}`;
    suffleArray(caracters);
    cardListItem.innerHTML = ``;
    renderCaracters();

    modal.classList.add("hidden");
    overlay.classList.add("hidden");
  }
});
function suffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const random = Math.floor(Math.random() * (i + 1));
    [array[i], array[random]] = [array[random], array[i]];
  }
}

function displayWon() {
  youWon.innerHTML = `<p class="p">YOU WON!</p>
  <button class="btn" id="playAgain">Play Again</button>`;
  youWon.classList.remove("hidden");
  overlay.classList.remove("hidden");
}
youWon.addEventListener("click", function (e) {
  if (e.target.id === "playAgain") {
    caracters.forEach((caracter) => {
      caracter.isClicked = false;
    });
    countCurrent = 0;
    countHigh = 0;
    currentScore.innerHTML = `Current score:${countCurrent}`;
    highScore.innerHTML = `High score:${countHigh}`;
  }
});
overlay.addEventListener("click", (event) => {
  caracters.forEach((caracter) => {
    caracter.isClicked = false;
  });
  countCurrent = 0;
  currentScore.innerHTML = `Current score:${countCurrent}`;
  modal.classList.add("hidden");
  youWon.classList.add("hidden");
  overlay.classList.add("hidden");
});

//game youWIN Ako sve uspjesno klikne
// overlay da se doda
//kad se klikne na overlay da se zavtvor modal i restartuje igrica
//css da se sredi--uradio
