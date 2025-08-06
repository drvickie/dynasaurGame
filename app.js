const dino = document.getElementById("dino");
const obstacle = document.getElementById("obstacle");
const message = document.getElementById("message");

document.addEventListener("keydown", function (e) {
  if (e.code === "Space") {
    jump();
  }
});

function jump() {
  if (!dino.classList.contains("jump")) {
    dino.classList.add("jump");
    setTimeout(() => {
      dino.classList.remove("jump");
    }, 500);
  }
}

// Collision detection
let isAlive = setInterval(function () {
  const dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue("bottom"));
  const obstacleLeft = parseInt(window.getComputedStyle(obstacle).getPropertyValue("right"));

  const obstacleWidth = 20;
  const dinoLeft = 50;
  const gameWidth = 800;

  const obstaclePosition = gameWidth - obstacleLeft;

  if (
    obstaclePosition > dinoLeft &&
    obstaclePosition < dinoLeft + 40 &&
    dinoTop < 40
  ) {
    obstacle.style.animation = "none";
    obstacle.style.right = `${obstaclePosition}px`;
    message.innerText = "Game Over! Refresh to restart.";
    clearInterval(isAlive);
  }
}, 10);
