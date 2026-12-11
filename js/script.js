import { player } from "./player.js";
import { keys } from "./input.js";
import { camera, updateCamera } from "./camera.js";
import { world, objects } from "./world.js";
import { draw } from "./render.js";

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const allObjects = [...objects, player];

const images = {
    tree: new Image(),
    rock: new Image(),
    player: new Image()
};

const gameData = {
    ctx: ctx,
    canvas: canvas,
    camera: camera,
    allObjects: allObjects,
    images: images
};

images.tree.src = "assets/tree.png";
images.rock.src = "assets/rock.png";
images.player.src = "assets/player.png";

//muuttaa pelaajan sijaintia
function update(deltaTime) {

    let moveX = 0;
    let moveY = 0;
    
    if (keys.w) {
        moveY -= 1;
    }
    if (keys.a) {
        moveX -= 1
    }
    if (keys.s) {
        moveY += 1
    }
    if (keys.d) {
        moveX += 1
    }

    let length = Math.sqrt(moveX * moveX + moveY * moveY);
    if (length > 0) {
        moveX /= length;
        moveY /= length;
    }
    player.x += player.speed * deltaTime * moveX
    player.y += player.speed * deltaTime * moveY

    player.x = Math.max(player.width / 2, player.x);
    player.y = Math.max(player.height / 2, player.y);
    player.x = Math.min(world.width - player.width / 2, player.x);
    player.y = Math.min(world.height - player.height / 2, player.y);

    // Kameran päivittäminen
    updateCamera(player, canvas);
}

let lastTime = 0;
function gameLoop(timestamp) {
    if (lastTime === 0) {
    lastTime = timestamp;
    }
    let deltaTime = (timestamp - lastTime) / 1000;
    lastTime = timestamp

    update(deltaTime);
    draw(gameData);

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);

