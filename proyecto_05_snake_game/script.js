const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const box = 20;
let snake, food, direction, gameOver, score, gameLoop;

// Cargar imágenes
const headImg = new Image();
headImg.src = "snake-head.png";
const bodyImg = new Image();
bodyImg.src = "snake-body.png";
const foodImg = new Image();
foodImg.src = "food.png";

// Iniciar el juego
function initGame() {
  snake = [{ x: 10 * box, y: 10 * box }];
  food = generateFood();
  direction = "RIGHT";
  gameOver = false;
  score = 0;
  document.getElementById("score").textContent = score;
  clearInterval(gameLoop);
  gameLoop = setInterval(draw, 200); // Reducida velocidad a 200ms
}

// Control del teclado
document.addEventListener("keydown", changeDirection);
function changeDirection(event) {
  const key = event.keyCode;
  if (key === 37 && direction !== "RIGHT") direction = "LEFT";
  else if (key === 38 && direction !== "DOWN") direction = "UP";
  else if (key === 39 && direction !== "LEFT") direction = "RIGHT";
  else if (key === 40 && direction !== "UP") direction = "DOWN";
}

// Dibujar el juego
function draw() {
  if (gameOver) return;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(foodImg, food.x, food.y, box, box);

  // Dibujar la serpiente
  snake.forEach((segment, index) => {
    ctx.drawImage(
      index === 0 ? headImg : bodyImg,
      segment.x,
      segment.y,
      box,
      box
    );
  });

  // Mover la serpiente
  let newX = snake[0].x;
  let newY = snake[0].y;
  if (direction === "LEFT") newX -= box;
  if (direction === "RIGHT") newX += box;
  if (direction === "UP") newY -= box;
  if (direction === "DOWN") newY += box;

  // Comprobar colisión con comida
  if (newX === food.x && newY === food.y) {
    score += 10;
    document.getElementById("score").textContent = score;
    food = generateFood();
  } else {
    snake.pop(); // Si no come, eliminar la última parte
  }

  const newHead = { x: newX, y: newY };

  // Comprobar colisiones con bordes y cuerpo
  if (collision(newHead)) {
    gameOver = true;
    clearInterval(gameLoop);
    alert(`¡Game Over! Puntaje final: ${score}`);
  } else {
    snake.unshift(newHead);
  }
}

// Generar comida en una posición aleatoria
function generateFood() {
  let newFood;
  do {
    newFood = {
      x: Math.floor(Math.random() * (canvas.width / box)) * box,
      y: Math.floor(Math.random() * (canvas.height / box)) * box,
    };
  } while (
    snake.some((segment) => segment.x === newFood.x && segment.y === newFood.y)
  );
  return newFood;
}

// Comprobar colisión con bordes o con la misma serpiente
function collision(head) {
  return (
    head.x < 0 ||
    head.x >= canvas.width ||
    head.y < 0 ||
    head.y >= canvas.height ||
    snake.some((segment) => segment.x === head.x && segment.y === head.y)
  );
}

// Reiniciar juego
function resetGame() {
  initGame();
}

// Iniciar juego al cargar
initGame();
