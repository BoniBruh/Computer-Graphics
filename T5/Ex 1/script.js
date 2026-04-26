
function drawBresenhamLineWithPattern(x0, y0, x1, y1, color, pattern) {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = color;

    let dx = Math.abs(x1 - x0);
    let dy = Math.abs(y1 - y0);
    let sx = (x0 < x1) ? 1 : -1;
    let sy = (y0 < y1) ? 1 : -1;
    let err = dx - dy;

    let patternIndex = 0;
    let pixelCount = 0;
    let drawPixel = true; 

    while (true) {
        if (drawPixel) {
            ctx.fillRect(x0, y0, 1, 1); 
        }
 
        pixelCount++;
        if (pixelCount === pattern[patternIndex]) {
            patternIndex = (patternIndex + 1) % pattern.length;
            pixelCount = 0;
            drawPixel = !drawPixel; 
        }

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

window.onload = function() {

    var a = []; 
    a.push(8);  
    a.push(2);  

    drawBresenhamLineWithPattern(50, 50, 300, 50, 'blue', a);
};
