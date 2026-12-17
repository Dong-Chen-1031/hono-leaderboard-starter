const API = location.origin;
const nameInput = document.querySelector("#name");
const ranking = document.querySelector("#ranking");

function renderRanking(list) {
  ranking.innerHTML = "";
  for (let i = 0; i < list.length; i++) {
    const li = document.createElement("li");
    li.textContent = list[i].name + "　" + list[i].score + " 分";
    ranking.append(li);
  }
}

// ↓ 今天要寫的 loadRanking 和 sendScore 寫在這裡

// ↑ 寫到這裡

// ===== 下面是上一堂寫的打雞遊戲 =====

const board = document.querySelector("#board");
const scoreText = document.querySelector("#score");
const timeText = document.querySelector("#time");
const message = document.querySelector("#message");
const startButton = document.querySelector("#start");

// State
let current = -1;
let score = 0;
let timeLeft = 30;
let popTimer;
let clockTimer;

// Step 1：做出 9 個洞
const chickens = [];

for (let i = 0; i < 9; i++) {
  const hole = document.createElement("div");
  hole.className = "hole";

  const chicken = document.createElement("img");
  chicken.src = "chicken.png";
  chicken.className = "chicken";

  hole.append(chicken);
  board.append(hole);
  chickens.push(chicken);

  // Step 3：打雞
  chicken.addEventListener("click", function () {
    if (i === current) {
      score = score + 1;
      current = -1;
      render();
    }
  });
}

// Step 2：View
function render() {
  for (let i = 0; i < 9; i++) {
    chickens[i].classList.toggle("up", i === current);
  }
  scoreText.textContent = score;
  timeText.textContent = timeLeft;
}

function popUp() {
  current = Math.floor(Math.random() * 9);
  render();
}

// Step 4：倒數計時
function tick() {
  timeLeft = timeLeft - 1;
  if (timeLeft <= 0) {
    endGame();
  }
  render();
}

function startGame() {
  score = 0;
  timeLeft = 30;
  message.textContent = "";
  startButton.disabled = true;
  popTimer = setInterval(popUp, 800);
  clockTimer = setInterval(tick, 1000);
  render();
}

function endGame() {
  clearInterval(popTimer);
  clearInterval(clockTimer);
  current = -1;
  startButton.disabled = false;
  message.textContent = "時間到！你得了 " + score + " 分";
}

startButton.addEventListener("click", startGame);

// ↓ 今天最後要加的一行寫在這裡
