function drawLine(x0, y0, x1, y1) {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');

    let dx = Math.abs(x1 - x0);
    let dy = Math.abs(y1 - y0);
    let sx = (x0 < x1) ? 1 : -1;
    let sy = (y0 < y1) ? 1 : -1;
    let err = dx - dy;

    while (true) {
        
        ctx.beginPath();
        ctx.rect(x0, y0, 1, 1);
        ctx.fillStyle = 'black';
        ctx.fill();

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

// Пример
drawLine(20, 20, 180, 100);
