// Работно поле
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
canvas.width = 300;
canvas.height = 300;

function drawPseudo3DSquare(x, y, size, segments) {
    // Coordinates of the square
    let points = [
        { x: x, y: y },
        { x: x + size, y: y },
        { x: x + size, y: y + size },
        { x: x, y: y + size }
    ];
    
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.lineTo(points[0].x, points[0].y); 
    ctx.stroke();

    let sidePoints = [];
    for (let i = 0; i < points.length; i++) {
        let next = (i + 1) % points.length;
        let side = [];
        for (let j = 0; j <= segments; j++) {
            let x = points[i].x + (points[next].x - points[i].x) * j / segments;
            let y = points[i].y + (points[next].y - points[i].y) * j / segments;
            side.push({ x, y });
        }
        sidePoints.push(side);
    }

    ctx.beginPath();
    for (let i = 0; i < segments; i++) {
        for (let j = 0; j < 4; j++) {
            let start = sidePoints[j][i];
            let end = sidePoints[(j + 1) % 4][i + 1];
            ctx.moveTo(start.x, start.y);
            ctx.lineTo(end.x, end.y);
        }
    }
    ctx.stroke();
}

drawPseudo3DSquare(50, 50, 200, 10);
