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

let separacion = 200;
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 2; j++) {
        contextTop.strokeRect(50+(separacion*i), 50+(separacion*j), 100, 100);
        contextTop.fillRect(100+(separacion*i), 100+(separacion*j), 100, 100);
        contextTop.clearRect(150+(separacion*i), 150+(separacion*j), 50, 50); // Borrar trozo del cuadrado negro central
        contextTop.strokeRect(150+(separacion*i), 150+(separacion*j), 100, 100);
    }
}

window.addEventListener("load", function () {
    // var img = document.getElementById("puestasol");
    // cargaImagen(contextTop, img);
});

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