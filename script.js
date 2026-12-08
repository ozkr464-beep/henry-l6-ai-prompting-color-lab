
// HOMEWORK L6 - AI Prompting
// Laboratorio de Colores - Iteración 2

// Seleccionar los elementos HTML por su ID
const caja = document.getElementById("caja");
const boton = document.getElementById("botonColor");
const resultado = document.getElementById("resultado");

// Función que genera un color RGB aleatorio
function generarColorAleatorio() {

    // Cada componente RGB puede valer entre 0 y 255
    const rojo = Math.floor(Math.random() * 256);
    const verde = Math.floor(Math.random() * 256);
    const azul = Math.floor(Math.random() * 256);

    // Construir y devolver el color generado
    return `rgb(${rojo}, ${verde}, ${azul})`;
}

// Escuchar el clic del usuario
boton.addEventListener("click", function() {

    // Obtener el nuevo color
    const nuevoColor = generarColorAleatorio();

    // Modificar el DOM
    // CSS se encarga de animar el cambio durante 2 segundos
    caja.style.backgroundColor = nuevoColor;

    // Mostrar el valor RGB
    resultado.textContent = "Color generado: " + nuevoColor;

    // Registrar información en DevTools
    console.log("Nuevo color:", nuevoColor);

});
