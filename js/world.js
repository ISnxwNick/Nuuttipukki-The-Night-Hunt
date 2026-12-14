//Pelimaailma ja objektit


export const world = {
    width: 3000,
    height: 2000
};
export const tileSize = 64;

export const map = [
    ["snow", "snow", "snow", "snow"],
    ["snow", "path", "path", "snow"],
    ["snow", "path", "snow", "snow"],
    ["snow", "snow", "snow", "snow"]
];

export const objects = [
    { type: "tree", x: 600, y: 300, width: 60, height: 80 },
    { type: "tree", x: 800, y: 400, width: 60, height: 80 },
    { type: "tree", x: 1000, y: 250, width: 60, height: 80 },
    { type: "rock", x: 850, y: 100, width: 20, height: 30 }
];