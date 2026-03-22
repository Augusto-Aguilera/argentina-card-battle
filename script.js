const body = document.body;

const playerCard = document.getElementById("player-card");
const cpuCard = document.getElementById("cpu-card");

const playerFront = playerCard.querySelector(".card-front");
const cpuFront = cpuCard.querySelector(".card-front");

const result = document.getElementById("result");

const playerScoreEl = document.getElementById("player-score");
const cpuScoreEl = document.getElementById("cpu-score");

let playerScore = 0;
let cpuScore = 0;

const suits = ["♠","♥","♦","♣"];
const values = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

const dealSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2073/2073-preview.mp3");
const flipSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3");
const winSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2769/2769-preview.mp3");

function getCardImage(value, suit) {
  const suitMap = {"♠":"S","♥":"H","♦":"D","♣":"C"};
  return `https://deckofcardsapi.com/static/img/${value}${suitMap[suit]}.png`;
}

function getValue(card) {
  if (card === "A") return 14;
  if (card === "K") return 13;
  if (card === "Q") return 12;
  if (card === "J") return 11;
  return parseInt(card);
}

function drawCard() {
  return {
    value: values[Math.floor(Math.random()*values.length)],
    suit: suits[Math.floor(Math.random()*suits.length)]
  };
}

document.getElementById("play-btn").addEventListener("click", () => {

  body.classList.remove("player-win","cpu-win");

  playerCard.classList.remove("flip","deal","winner-card","loser-card");
  cpuCard.classList.remove("flip","deal","winner-card","loser-card");

  playerFront.innerHTML = "";
  cpuFront.innerHTML = "";

  result.textContent = "Repartiendo...";
  result.classList.remove("show-result");

  const p = drawCard();
  const c = drawCard();

  setTimeout(() => {
    dealSound.play();
    playerFront.innerHTML = `<img src="${getCardImage(p.value,p.suit)}" class="card-img">`;
    playerCard.classList.add("deal");

    setTimeout(() => {
      flipSound.play();
      playerCard.classList.add("flip");
    }, 800);

  }, 700);

  setTimeout(() => {
    dealSound.play();
    cpuFront.innerHTML = `<img src="${getCardImage(c.value,c.suit)}" class="card-img">`;
    cpuCard.classList.add("deal");

    setTimeout(() => {
      flipSound.play();
      cpuCard.classList.add("flip");
    }, 800);

  }, 1400);

  setTimeout(() => {

    const pv = getValue(p.value);
    const cv = getValue(c.value);

    if (pv > cv) {
      result.textContent = "⚽ ¡GOL!";
      playerScore++;
      body.classList.add("player-win");
      playerCard.classList.add("winner-card");
      cpuCard.classList.add("loser-card");
      winSound.play();
    } else if (cv > pv) {
      result.textContent = "💻 CPU gana";
      cpuScore++;
      body.classList.add("cpu-win");
      cpuCard.classList.add("winner-card");
      playerCard.classList.add("loser-card");
    } else {
      result.textContent = "🤝 Empate";
    }

    result.classList.add("show-result");

    playerScoreEl.textContent = playerScore;
    cpuScoreEl.textContent = cpuScore;

  }, 4200);

});