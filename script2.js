
// 1. Select the game board
const board = document.getElementById("game-board");

// 2. Create the snake
let snake = [
    { x: 200, y: 200 },
    { x: 180, y: 200 },
    { x: 160, y: 200 }
];

// 3. Create the food
let food = { x: 100, y: 100 };
let score = 0;
let gameOver = false;
let gameLoop;

// 4. Set the initial direction
let direction = { x: 20, y: 0 };

// 5. Listen for keyboard keys
document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowUp" && direction.y === 0) {
        direction = { x: 0, y: -20 };
    }

    else if (event.key === "ArrowDown" && direction.y === 0) {
        direction = { x: 0, y: 20 };
    }

    else if (event.key === "ArrowLeft" && direction.x === 0) {
        direction = { x: -20, y: 0 };
    }

    else if (event.key === "ArrowRight" && direction.x === 0) {
        direction = { x: 20, y: 0 };
    }

});

// 6. Move the snake
function moveSnake() {

    // Find the new head position
    const head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };

    // Check wall collision
if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= board.clientWidth ||
    head.y >= board.clientHeight
) {
    gameOver = true;
    clearInterval(gameLoop);
   document.getElementById("game-over").style.display = "block"; 
    return;
}

// Check self collision
for (let i = 0; i < snake.length; i++) {

    if (
        head.x === snake[i].x &&
        head.y === snake[i].y
    ) {
        gameOver = true;
        clearInterval(gameLoop);
    document.getElementById("game-over").style.display = "block";
        return;
    }
}


// Add new head
snake.unshift(head);

// Check if snake eats food
if (head.x === food.x && head.y === food.y) {
  
    score++;
    // Generate new food
    food = {
        x: Math.floor(Math.random() * 20) * 20,
        y: Math.floor(Math.random() * 20) * 20
    };

}
else {
    // Remove last body part
    snake.pop();
}

    // Draw everything again
    drawGame();
}

// 7. Draw the game
function drawGame() {

    // Clear old positions
    board.innerHTML = "";

    // Draw snake
    snake.forEach(function(part) {

        const segment = document.createElement("div");

        segment.className = "snake";

        segment.style.left = part.x + "px";
        segment.style.top = part.y + "px";

        board.appendChild(segment);

    });

    // Draw food
    const foodElement = document.createElement("div");

    foodElement.className = "food";

    foodElement.style.left = food.x + "px";
    foodElement.style.top = food.y + "px";

    board.appendChild(foodElement);

    document.getElementById("score").textContent = score;
}

// 8. Start the game
drawGame();

gameLoop = setInterval(moveSnake, 150);


function restartGame() {

    // Reset snake
    snake = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 }
    ];

    // Reset direction
    direction = { x: 20, y: 0 };

    // Reset score
    score = 0;

    // Hide Game Over screen
    document.getElementById("game-over").style.display = "none";

    // Start game again
    gameOver = false;
    gameLoop = setInterval(moveSnake, 150);

    // Draw game
    drawGame();
}
