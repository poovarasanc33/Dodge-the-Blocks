const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
canvas.width = 400;
canvas.height = 600;

let player = { x: 180, y: 500, width: 40, height: 40 };
let blocks = [];
let score = 0;
let gameOver = false;
let gameStarted = false;

const startBtn = document.getElementById("startBtn");
startBtn.addEventListener("click", () => {
    gameStarted = true;
    startBtn.style.display = "none";
    update();
    spawnBlocks();
});

function drawPlayer() {
    ctx.fillStyle = "cyan";
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawBlocks() {
    ctx.fillStyle = "red";
    blocks.forEach(b => ctx.fillRect(b.x, b.y, b.width, b.height));
}

function isCollide(block) {
    return block.x < player.x + player.width &&
           block.x + block.width > player.x &&
           block.y < player.y + player.height &&
           block.y + block.height > player.y;
}

function update() {
    if (!gameStarted) return;
    if (gameOver) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawPlayer();

    blocks.forEach(b => b.y += 3);
    drawBlocks();

    blocks.forEach(b => {
        if (isCollide(b)) {
            gameOver = true;
            alert("Game Over! Score: " + score);
            document.location.reload();
        }
    });

    score += 0.01; 
    ctx.fillStyle = "white";
    ctx.fillText("Score: " + Math.floor(score), 10, 20);

    requestAnimationFrame(update);
}

document.addEventListener("keydown", e => {
    if (!gameStarted) return;
    if (e.key === "ArrowLeft" && player.x > 0) player.x -= 20;
    if (e.key === "ArrowRight" && player.x < canvas.width - player.width) player.x += 20;
});

function spawnBlocks() {
    if (!gameStarted) return;
    blocks.push({ x: Math.random() * 360, y: -20, width: 40, height: 40 });
    setTimeout(spawnBlocks, 1000);
}