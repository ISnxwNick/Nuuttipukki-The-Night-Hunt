//Grafiikan piirtäminen


//piirtää pelaajan nykyiseen sijaintiin
export function draw(gameData) {
    // Tausta – ei liiku kameran mukana
    gameData.ctx.fillStyle = "#172A38";
    gameData.ctx.fillRect(0, 0, gameData.canvas.width, gameData.canvas.height);
    
    gameData.ctx.save();     // Tallennetaan nykyinen Canvas-tila(tallentaa nykyisen piirtotilan)
    gameData.ctx.translate(-gameData.camera.x, -gameData.camera.y);    // siirtää koordinaatistoa kameran sijainnin mukaan
    
    for (let row = 0; row < gameData.map.length; row++) {       //Kartan piirtäminen
        for (let col = 0; col < gameData.map[row].length; col++) {
            const image = gameData.images[gameData.map[row][col]];
            const x = col * gameData.tileSize;
            const y = row * gameData.tileSize;
            if (image.complete && image.naturalWidth > 0) {
                gameData.ctx.drawImage(
                    image,
                    x,
                    y,
                    gameData.tileSize,
                    gameData.tileSize
                );
            }
        }
    }

    for (const path of gameData.paths) {        //Piirrämme polun
        const pattern = gameData.ctx.createPattern(
        gameData.images.path,
        "repeat"
        );

        const t = 0;    //Bézier-käyrää derivaata, t - mistä kohdasta käyrää suunta lasketaan. 0 = alku, 0.5 = keskikohta, 1 = loppu
        const directionX = 2 * (1 - t) * (path.control.x - path.start.x) + 2 * t * (path.end.x - path.control.x);
        const directionY = 2 * (1 - t) * (path.control.y - path.start.y) + 2 * t * (path.end.y - path.control.y);
        // Lasketaan polun suuntaan nähden kohtisuora suunta
        const perpendicularX = -directionY;
        const perpendicularY = directionX;

        gameData.ctx.beginPath();
        gameData.ctx.moveTo(path.start.x, path.start.y);
        gameData.ctx.quadraticCurveTo(
            path.control.x,
            path.control.y,
            path.end.x,
            path.end.y
        );
        // Lumen muodostama reuna
        gameData.ctx.strokeStyle = "#C5D5E5";
        gameData.ctx.lineWidth = path.width + 12;
        gameData.ctx.lineCap = "round";
        gameData.ctx.stroke();

        // Polun ruskea pinta
        gameData.ctx.strokeStyle = pattern || "#A8794D";
        gameData.ctx.lineWidth = path.width;
        gameData.ctx.stroke();
    }

    // Luodaan uusi taulukko ja järjestetään objektit Y-koordinaatin mukaan.
    const sortedObjects = [...gameData.allObjects].sort((a, b) => a.y - b.y);
    
    for (const object of sortedObjects) {
        // Pelimaailman objektit ja pelaaja
        if (object.type === "player") {
            gameData.ctx.fillStyle = "black";
            gameData.ctx.fillRect(
                object.x - object.width / 2,
                object.y - object.height / 2,
                object.width,
                object.height
            );
        } else {
            const image = gameData.images[object.type];      // Haetaan objektin tyyppiä vastaava kuva images-oliosta
            if (image.complete && image.naturalWidth > 0) {     // Tarkistetaan, että kuva on ladattu onnistuneesti
                gameData.ctx.drawImage(
                    image,
                    object.x - object.width / 2,
                    object.y - object.height / 2,
                    object.width,
                    object.height
                )
            }
        }
    }
    
    gameData.ctx.restore();      // Palautetaan Canvas alkuperäiseen tilaan
}