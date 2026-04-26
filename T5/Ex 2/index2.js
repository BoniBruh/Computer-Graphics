
function bubbleSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}


function findIntersections(vertices, y) {
    let intersections = [];
    for (let i = 0; i < vertices.length; i++) {
        let v1 = vertices[i];
        let v2 = vertices[(i + 1) % vertices.length];
        if ((v1.y < y && v2.y >= y) || (v2.y < y && v1.y >= y)) {
            let intersectX = v1.x + (y - v1.y) * (v2.x - v1.x) / (v2.y - v1.y);
            intersections.push(intersectX);
        }
    }
    return intersections;
}


function drawHatchedPolygon(ctx, vertices, step) {
    ctx.beginPath();
    ctx.moveTo(vertices[0].x, vertices[0].y);
    for (let i = 1; i < vertices.length; i++) {
        ctx.lineTo(vertices[i].x, vertices[i].y);
    }
    ctx.closePath();
    ctx.stroke();

    let yMin = Math.min(...vertices.map(v => v.y));
    let yMax = Math.max(...vertices.map(v => v.y));

    for (let y = yMin; y <= yMax; y += step) {
        let intersections = findIntersections(vertices, y);
        bubbleSort(intersections);

        for (let i = 0; i < intersections.length; i += 2) {
            ctx.beginPath();
            ctx.moveTo(intersections[i], y);
            if (i + 1 < intersections.length) {
                ctx.lineTo(intersections[i + 1], y);
            }
            ctx.stroke();
        }
    }
}


window.onload = function() {
    let canvas = document.getElementById('canvas');
    let ctx = canvas.getContext('2d');


    let vertices = [
        {x: 100, y: 100},
        {x: 300, y: 150},
        {x: 250, y: 300},
        {x: 150, y: 350},
        {x: 50, y: 200}
    ];


    drawHatchedPolygon(ctx, vertices, 10);
};
