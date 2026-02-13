// ================= ORIGAMI GUESS GAME =================
const items = [
  { name: "Crane", img: "images/product-img/origami-img.jpg" },
  { name: "Flower", img: "images/product-img/origami-img2.jpg" },
  { name: "Butterfly", img: "images/product-img/origami-img3.jpg" },
  { name: "Rabbit", img: "images/product-img/origami-img4.jpg" },
  { name: "Plane", img: "images/product-img/origami-img5.jpg" },
  { name: "Star", img: "images/ori images/ori-star.jpg" },
  { name: "Heart", img: "images/product-img/origami-img15.jpg" },

  { name: "Dog", img: "10-categries/animals/dog.jpg" },
  { name: "lion", img: "10-categries/animals/lion.jpg" },
  { name: "Tiger", img: "10-categries/animals/tiger.jpg" },
  { name: "Leaf", img: "10-categries/naturel/leaf.jpg" }
];
let lives = 3;
let highScore = localStorage.getItem("highScore") || 0;
let optionCount = 4;

let score = 0;
let time = 30;
let timer;
let currentAnswer = "";

const img = document.getElementById("gameImg");
const optionsBox = document.getElementById("gameOptions");
const scoreText = document.getElementById("gameScore");
const timerText = document.getElementById("gameTimer");
const startBtn = document.getElementById("startGame");

function randomItem() {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}



function nextRound() {
  const correct = randomItem();
  currentAnswer = correct.name;
  img.src = correct.img;

  gsap.fromTo(img,
  { scale: 0, opacity: 0 },
  { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
);

  const choices = [correct.name];

  while (choices.length < optionCount) {
    const r = randomItem().name;
    if (!choices.includes(r)) choices.push(r);
  }

  const shuffled = shuffle(choices);

  optionsBox.innerHTML = "";


  shuffled.forEach(choice => {
    const btn = document.createElement("button");
    btn.className = "btn btn-outline-warning";
    btn.innerText = choice;

    btn.onclick = () => {

     if (choice === currentAnswer) {
        score += 10;
        btn.classList.add("btn-success");

        gsap.to(btn, {
            scale: 1.2,
            duration: 0.2,
            yoyo: true,
            repeat: 1
        });
        }
            else {
        btn.classList.add("btn-danger");

        gsap.to(btn, {
        x: 10,
        duration: 0.1,
        repeat: 5,
        yoyo: true
        });

        lives--;
        livesText.innerText = "Lives: " + "❤️".repeat(lives);

        if (lives === 0) {
          gameOver();
          return;
        }
      }

      scoreText.innerText = "Score: " + score;

      setTimeout(nextRound, 600);
    };

    optionsBox.appendChild(btn);
    gsap.from(btn, {
    y: 40,
    opacity: 0,
    duration: 0.4,
    ease: "power2.out"
    });
  });
}

function startGame() {
  score = 0;
  time = 30;
  lives = 3;

  scoreText.innerText = "Score: 0";
  timerText.innerText = "Time: 30s";
  livesText.innerText = "Lives: ❤️❤️❤️";

  nextRound();

  clearInterval(timer);

  timer = setInterval(() => {
    time--;

    timerText.innerText = "Time: " + time + "s";

    // ⭐ progress bar update
    timeBar.style.width = (time / 30) * 100 + "%";

    if (time <= 0) {
      gameOver();
    }
  }, 1000);
}

startBtn.addEventListener("click", startGame);

const livesText = document.getElementById("gameLives");
const timeBar = document.getElementById("timeBar");
const highText = document.getElementById("highScore");

highText.innerText = "High Score: " + highScore;




function gameOver() {
  clearInterval(timer);

  optionsBox.innerHTML = "";
  img.src = "";

  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", score);
    highText.innerText = "High Score: " + score;
  }

  alert("Game Over! Your score: " + score);
}