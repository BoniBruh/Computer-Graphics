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

function rotateLine(x0, y0, x1, y1, angle, color) {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    const centerX = (x0 + x1) / 2;
    const centerY = (y0 + y1) / 2;
    const radians = angle * Math.PI / 180; 

    function rotatePoint(x, y) {
        let dx = x - centerX;
        let dy = y - centerY;
        return {
            x: dx * Math.cos(radians) - dy * Math.sin(radians) + centerX,
            y: dx * Math.sin(radians) + dy * Math.cos(radians) + centerY
        };
    }

    const rotatedStart = rotatePoint(x0, y0);
    const rotatedEnd = rotatePoint(x1, y1);


    drawBresenhamLine(
        Math.round(rotatedStart.x),
        Math.round(rotatedStart.y),
        Math.round(rotatedEnd.x),
        Math.round(rotatedEnd.y),
        color
    );
}

window.onload = function() {
    let x0 = 50, y0 = 50, x1 = 150, y1 = 150;
    drawBresenhamLine(x0, y0, x1, y1, 'blue');
    rotateLine(x0, y0, x1, y1, 90, 'red');
};
