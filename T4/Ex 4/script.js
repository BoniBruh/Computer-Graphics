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

function scaleAndTranslateLine(x0, y0, x1, y1, K, translationVector, color) {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');


    let newX1 = x0 + K * (x1 - x0);
    let newY1 = y0 + K * (y1 - y0);


    let translatedX0 = x0 + translationVector.dx;
    let translatedY0 = y0 + translationVector.dy;
    let translatedX1 = newX1 + translationVector.dx;
    let translatedY1 = newY1 + translationVector.dy;


    drawBresenhamLine(translatedX0, translatedY0, Math.round(translatedX1), Math.round(translatedY1), color);
}

window.onload = function() {
    let x0 = 50, y0 = 50, x1 = 150, y1 = 150;
    drawBresenhamLine(x0, y0, x1, y1, 'blue');

    let scalingFactor = 2;
    let translationVector = { dx: 0, dy: 50 };
    scaleAndTranslateLine(x0, y0, x1, y1, scalingFactor, translationVector, 'red');
};