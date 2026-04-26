function drawBresenhamCircle(xc, yc, radius, color) {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = color;

    let x = 0;
    let y = radius;
    let p = 3 - 2 * radius;

    function plotPoints(x, y) {
        const points = [
            {x: xc + x, y: yc + y},
            {x: xc - x, y: yc + y},
            {x: xc + x, y: yc - y},
            {x: xc - x, y: yc - y},
            {x: xc + y, y: yc + x},
            {x: xc - y, y: yc + x},
            {x: xc + y, y: yc - x},
            {x: xc - y, y: yc - x}
        ];
        points.forEach(point => {
            ctx.fillRect(point.x, point.y, 1, 1); 
        });
    }

    while (x <= y) {
        plotPoints(x, y);
        if (p < 0) {
            p += 4 * x + 6;
        } else {
            p += 4 * (x - y) + 10;
            y--;
        }
        x++;
    }
}


function translateCircle(originalXc, originalYc, radius, M, N, color) {

    let newXc = originalXc + M;
    let newYc = originalYc + N;


    drawBresenhamCircle(newXc, newYc, radius, color);
}


window.onload = function() {

    let originalXc = 250, originalYc = 250, radius = 100;
    drawBresenhamCircle(originalXc, originalYc, radius, 'blue');

    translateCircle(originalXc, originalYc, radius, 50, 0, 'red');
};
