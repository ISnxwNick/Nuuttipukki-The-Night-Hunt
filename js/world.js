//Pelimaailma ja objektit


export const world = {
    width: 1024,
    height: 768
};
export const tileSize = 64;

export const map = Array.from({ length: 12 }, () =>
    Array(16).fill("snow")
);

export const paths = [
    {
        start: { x: 200, y: 100 },
        control: { x: 300, y: 200 },
        end: { x: 250, y: 400 },
        width: 48
    }
];

export const objects = [
    { type: "tree", x: 600, y: 300, width: 60, height: 80 },
    { type: "tree", x: 800, y: 400, width: 60, height: 80 },
    { type: "tree", x: 1000, y: 250, width: 60, height: 80 },
    { type: "rock", x: 850, y: 100, width: 20, height: 30 }
];