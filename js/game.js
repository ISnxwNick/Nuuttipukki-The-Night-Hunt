//Pelin tilan päivittäminen


import { updateCamera } from "./camera.js";

//muuttaa pelaajan sijaintia
export function update(deltaTime, gameData) {
    let moveX = 0;
    let moveY = 0;
    
    if (gameData.keys.w) {
        moveY -= 1;
    }
    if (gameData.keys.a) {
        moveX -= 1
    }
    if (gameData.keys.s) {
        moveY += 1
    }
    if (gameData.keys.d) {
        moveX += 1
    }

    const length = Math.sqrt(moveX * moveX + moveY * moveY);
    if (length > 0) {
        moveX /= length;
        moveY /= length;
    }
    gameData.player.x += gameData.player.speed * deltaTime * moveX
    gameData.player.y += gameData.player.speed * deltaTime * moveY

    gameData.player.x = Math.max(gameData.player.width / 2, gameData.player.x);
    gameData.player.y = Math.max(gameData.player.height / 2, gameData.player.y);
    gameData.player.x = Math.min(gameData.world.width - gameData.player.width / 2, gameData.player.x);
    gameData.player.y = Math.min(gameData.world.height - gameData.player.height / 2, gameData.player.y);

    // Kameran päivittäminen
    updateCamera(gameData.player, gameData.canvas);
}