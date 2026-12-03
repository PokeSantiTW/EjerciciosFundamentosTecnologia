const canvasTop = document.getElementById("canvasSuperior").getContext("2d");
const canvasBottom = document.getElementById("canvasInferior").getContext("2d");

canvasBottom.font = "18px Courier New";
canvasBottom.fillText("Información gráfica:", 10, 20);

canvasBottom.font = "28px Times New Roman";
canvasBottom.strokeText("X= 0   Y= 0", 10, 60);