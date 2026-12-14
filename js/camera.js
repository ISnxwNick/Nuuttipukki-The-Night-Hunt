//seuraa pelaajan sijaintia.


export const camera = {
    x: 0,
    y: 0
};

export function updateCamera(player, canvas) {
    camera.x = player.x - canvas.width / 2;
    camera.y = player.y - canvas.height / 2;
}
