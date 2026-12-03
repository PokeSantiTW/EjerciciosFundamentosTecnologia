const canvasTop = document.getElementById("canvasSuperior");
const contextTop = canvasTop.getContext("2d");

const canvasBottom = document.getElementById("canvasInferior");
const contextBottom = canvasBottom.getContext("2d");

contextBottom.font = "18px Courier New";
contextBottom.fillText("Información gráfica:", 10, 20);

contextBottom.font = "28px Times New Roman";
contextBottom.strokeText("X= 0 Y= 0", 10, 60);

window.addEventListener("load", function () {
    var img = document.getElementById("puestasol");
    cargaImagen(contextTop, img);
});

function cargaImagen(context, img) {
    context.drawImage(img, 0, 0, context.canvas.width, context.canvas.height);
}