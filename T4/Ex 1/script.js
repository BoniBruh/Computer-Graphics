function drawBresenhamLine(x0, y0, x1, y1, color) {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = color;

    let dx = Math.abs(x1 - x0);
    let dy = Math.abs(y1 - y0);
    let sx = (x0 < x1) ? 1 : -1;
    let sy = (y0 < y1) ? 1 : -1;
    let err = dx - dy;

    while (true) {
        ctx.fillRect(x0, y0, 1, 1);
        if (x0 === x1 && y0 === y1) break;
        let e2 = 2 * err;
        if (e2 > -dy) {
            err -= dy;
            x0 += sx;
        }
        if (e2 < dx) {
            err += dx;
            y0 += sy;
        }
    }
}

function translateAndDrawLine(originalX0, originalY0, originalX1, originalY1, M, N, color) {
    let newX0 = originalX0 + M;
    let newY0 = originalY0 + N;
    let newX1 = originalX1 + M;
    let newY1 = originalY1 + N;

    drawBresenhamLine(newX0, newY0, newX1, newY1, color);
}

let originalX0 = 50, originalY0 = 50, originalX1 = 150, originalY1 = 150;

window.onload = function() {
    drawBresenhamLine(originalX0, originalY0, originalX1, originalY1, 'blue');

    translateAndDrawLine(originalX0, originalY0, originalX1, originalY1, 100, 0, 'red');
};
