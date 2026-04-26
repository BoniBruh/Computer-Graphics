function drawCircle(xc, yc, radius) {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    
    let x = 0;
    let y = radius;
    let p = 3 - 2 * radius;

    const plotPoints = (x, y) => {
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
            ctx.beginPath();
            ctx.rect(point.x, point.y, 1, 1); 
            ctx.fillStyle = 'black';
            ctx.fill();
        });
    };

    plotPoints(x, y);
    while (x < y) {
        if (p < 0) {
            p += 4 * x + 6;
        } else {
            p += 4 * (x - y) + 10;
            y--;
        }
        x++;
        plotPoints(x, y);
    }
}

// Пример - точка, намираща се на p1,p2 с радиус n
drawCircle(250, 250, 100);
