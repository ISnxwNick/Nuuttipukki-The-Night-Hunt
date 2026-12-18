//Pelin käynnistys ja pelisilmukka


import { player } from "./player.js";
import { keys } from "./input.js";
import { camera } from "./camera.js";
import { world, objects, map, tileSize, paths } from "./world.js";
import { draw } from "./render.js";
import { update } from "./game.js";

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const allObjects = [...objects, player];

const images = {
    tree: new Image(),
    rock: new Image(),
    player: new Image(),
    snow: new Image(),
    path: new Image()
};

const gameData = {
    ctx,
    canvas,
    camera,
    allObjects,
    images,
    player,
    keys,
    world,
    map,
    tileSize,
    paths
};

images.tree.src = "assets/tree.png";
images.rock.src = "assets/rock.png";
images.player.src = "assets/player.png";
images.snow.src = "assets/snow.png";
images.path.src = "assets/path.png";

let lastTime = 0;
function gameLoop(timestamp) {
    if (lastTime === 0) {
    lastTime = timestamp;
    }
    let deltaTime = (timestamp - lastTime) / 1000;
    lastTime = timestamp

    //Ensin päivitetään pelin tila, sitten piirretään uusi näkymä ja lopuksi pyydetään seuraava ruutu
    update(deltaTime, gameData);
    draw(gameData);

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);

