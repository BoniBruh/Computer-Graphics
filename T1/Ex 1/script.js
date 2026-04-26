function convertRGBtoCMYK() {
    var red = parseFloat(document.getElementById("red").value) / 255;
    var green = parseFloat(document.getElementById("green").value) / 255;
    var blue = parseFloat(document.getElementById("blue").value) / 255;

    var k = 1 - Math.max(red, green, blue);
    var c = (1 - red - k) / (1 - k);
    var m = (1 - green - k) / (1 - k);
    var y = (1 - blue - k) / (1 - k);

    var result = document.getElementById("rgbToCmykResult");
    result.innerHTML = "CMYK: " + c.toFixed(2)*100 + ", " + m.toFixed(2)*100 + ", " + y.toFixed(2)*100 + ", " + k.toFixed(2)*100;
}

function convertCMYKtoRGB() {
    var cyan = parseFloat(document.getElementById("cyan").value);
    var magenta = parseFloat(document.getElementById("magenta").value);
    var yellow = parseFloat(document.getElementById("yellow").value);
    var black = parseFloat(document.getElementById("black").value);

    var red = Math.round(255 * (1 - cyan / 100) * (1 - black / 100));
    var green = Math.round(255 * (1 - magenta / 100) * (1 - black / 100));
    var blue = Math.round(255 * (1 - yellow / 100) * (1 - black / 100));

    var resultDiv = document.getElementById("cmykToRgbResult");
    resultDiv.innerHTML = "RGB: " + red + ", " + green + ", " + blue;
}

