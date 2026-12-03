const canvasTop = document.getElementById("canvasSuperior");
const contextTop = canvasTop.getContext("2d");

const canvasBottom = document.getElementById("canvasInferior");
const contextBottom = canvasBottom.getContext("2d");

// ==========================
// DIBUJO DEL CANVAS
// ==========================

// CANVAS SUPERIOR
dibujaPlantilla(contextTop, 30);
dibujaPlantilla(contextBottom, 10);

dibujaArcos(contextTop);

// CANVAS INFERIOR
contextBottom.font = "18px Courier New";
contextBottom.fillText("Información gráfica:", 20, 30);

contextBottom.font = "28px Times New Roman";
contextBottom.strokeText("X= 0 Y= 0", 20, 60);

// ==========================
// FUNCIONES
// ==========================

function cargaImagen(context, img) {
    context.drawImage(img, 0, 0, context.canvas.width, context.canvas.height);
}

// Se crea un cuadrado relleno que ocupa todo.
// Luego, se borra el interior a partir de XY=grosor de tamaño "canvas - grosor*2". 
// El grosor se multiplica ya que el cuadrado que borra empieza en 
// XY=grosor, ya viene desplazado.
function dibujaPlantilla(context, grosor) {
    context.fillRect(0, 0, context.canvas.clientWidth, context.canvas.clientHeight);
    context.clearRect(
        grosor, grosor, 
        context.canvas.clientWidth-(grosor*2), 
        context.canvas.clientHeight-(grosor*2));
}

function dibujaTrazo(context) {
    context.beginPath();
    context.moveTo(50, 50);
    for (let i = 1; i <= 10; i++) {
        context.lineTo(i % 2 === 0 ? 50 : 100, 50 * (i + 1));
    }
    context.stroke();
}

function dibujaArcos(context) {
    context.beginPath();
    context.arc(300, 300, 50, 0*Math.PI, 1.5*Math.PI, false);
    context.stroke();

    context.beginPath();
    context.arc(400, 300, 50, 0.5*Math.PI, 1.0*Math.PI, true);
    context.stroke();
}