//Näppäimistön käsittely


export const keys = {
    w: false,
    a: false,
    s: false,
    d: false
};

function updateKeyState(event, isPressed) {
    const key = event.key.toLowerCase();

    if (key in keys) {
    keys[key] = isPressed;
    }
}

window.addEventListener("keydown", function(event) {
    updateKeyState(event, true);
});
window.addEventListener("keyup", function(event) {
    updateKeyState(event, false);
});