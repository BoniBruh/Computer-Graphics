const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const Xmin = 100, Xmax = 500, Ymin = 100, Ymax = 500;
const lines = [
    { x1: 50, y1: 150, x2: 550, y2: 150 },
    { x1: 150, y1: 50, x2: 150, y2: 550 },
    { x1: 50, y1: 50, x2: 550, y2: 550 },
    { x1: 250, y1: 250, x2: 350, y2: 350 }
];

function drawViewport() {
    ctx.strokeStyle = 'blue';
    ctx.strokeRect(Xmin, Ymin, Xmax - Xmin, Ymax - Ymin);
}

function drawLine(x1, y1, x2, y2, color = 'black') {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
}

function computeOutCode(x, y) {
    let code = 0;
    if (y > Ymax) code |= 8;
    if (y < Ymin) code |= 4;
    if (x > Xmax) code |= 2;
    if (x < Xmin) code |= 1;
    return code;
}

function cohenSutherlandClipAndDraw(x1, y1, x2, y2) {
    let outcode1 = computeOutCode(x1, y1);
    let outcode2 = computeOutCode(x2, y2);
    let accept = false;

    while (true) {
        if (!(outcode1 | outcode2)) {
            accept = true;
            break;
        } else if (outcode1 & outcode2) {
            break;
        } else {
            let x, y;
            const outcodeOut = outcode1 ? outcode1 : outcode2;

            if (outcodeOut & 8) {
                x = x1 + (x2 - x1) * (Ymax - y1) / (y2 - y1);
                y = Ymax;
            } else if (outcodeOut & 4) {
                x = x1 + (x2 - x1) * (Ymin - y1) / (y2 - y1);
                y = Ymin;
            } else if (outcodeOut & 2) {
                y = y1 + (y2 - y1) * (Xmax - x1) / (x2 - x1);
                x = Xmax;
            } else if (outcodeOut & 1) {
                y = y1 + (y2 - y1) * (Xmin - x1) / (x2 - x1);
                x = Xmin;
            }

            if (outcodeOut === outcode1) {
                x1 = x;
                y1 = y;
                outcode1 = computeOutCode(x1, y1);
            } else {
                x2 = x;
                y2 = y;
                outcode2 = computeOutCode(x2, y2);
            }
        }
    }
    if (accept) {
        drawLine(x1, y1, x2, y2, 'red');
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawViewport();
    lines.forEach(line => {
        drawLine(line.x1, line.y1, line.x2, line.y2);
        cohenSutherlandClipAndDraw(line.x1, line.y1, line.x2, line.y2);
    });
}

draw();
