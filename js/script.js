import { player } from "./player.js";
import { keys } from "./input.js";
import { camera, updateCamera } from "./camera.js";
import { world, objects } from "./world.js";
import { draw } from "./render.js";
import { update } from "./game.js";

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
    images: images,
    player: player,
    keys: keys,
    world: world
};

images.tree.src = "assets/tree.png";
images.rock.src = "assets/rock.png";
images.player.src = "assets/player.png";

let lastTime = 0;
function gameLoop(timestamp) {
    if (lastTime === 0) {
    lastTime = timestamp;
    }
    let deltaTime = (timestamp - lastTime) / 1000;
    lastTime = timestamp

    update(deltaTime, gameData);
    draw(gameData);

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);

