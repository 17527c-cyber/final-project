const canvas = document.getElementById("balance-game");
const ctx = canvas.getContext("2d");
const startBtn = document.getElementById("balance-start");
const scoreDisplay = document.getElementById("balance-score");

let block = null;
let bar = null;
let running = false;
let startTime;

const gravity = 0.5;
const friction = 0.995;
const barLength = 350;

canvas.addEventListener("mousemove", e => {
    if (!bar) return;   // 🔥 prevents crash before game starts

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const center = canvas.width / 2;
    bar.angle = (mouseX - center) / center * 0.6;
});

function initGame() {
    block = {
        x: Math.random() * (canvas.width - 30),
        y: 60,
        size: 30,
        vx: 0,
        vy: 0
    };

    bar = {
        x: canvas.width / 2,
        y: 320,
        angle: 0
    };

    startTime = Date.now();
    running = true;
    requestAnimationFrame(update);
}

function update() {
    if (!running || !block || !bar) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    scoreDisplay.textContent = "Time: " + elapsed + "s";

    block.vy += gravity;
    block.vx += Math.sin(bar.angle) * 0.5;

    block.x += block.vx;
    block.y += block.vy;

    block.vx *= friction;

    const leftX = bar.x - Math.cos(bar.angle) * barLength / 2;
    const leftY = bar.y - Math.sin(bar.angle) * barLength / 2;
    const rightX = bar.x + Math.cos(bar.angle) * barLength / 2;
    const rightY = bar.y + Math.sin(bar.angle) * barLength / 2;

    const dx = rightX - leftX;
    const dy = rightY - leftY;

    const blockCenterX = block.x + block.size / 2;
    const blockBottomY = block.y + block.size;

    const t = ((blockCenterX - leftX) * dx + (blockBottomY - leftY) * dy) / (dx * dx + dy * dy);

    if (t >= 0 && t <= 1) {
        const closestX = leftX + t * dx;
        const closestY = leftY + t * dy;
        const dist = Math.hypot(blockCenterX - closestX, blockBottomY - closestY);

        if (dist < 15) {
            block.y = closestY - block.size;
            block.vy *= -0.4;
        }
    }

    if (block.y > canvas.height) {
        running = false;
        alert("Game Over! You lasted " + elapsed + " seconds.");
        return;
    }

    drawBar();
    drawBlock();

    requestAnimationFrame(update);
}

function drawBar() {
    ctx.save();
    ctx.translate(bar.x, bar.y);
    ctx.rotate(bar.angle);
    ctx.fillStyle = "#3f5fff";
    ctx.fillRect(-barLength / 2, -8, barLength, 16);
    ctx.restore();
}

function drawBlock() {
    ctx.fillStyle = "#ff4c60";
    ctx.fillRect(block.x, block.y, block.size, block.size);
}

startBtn.addEventListener("click", () => {
    if (!running) initGame();
});
