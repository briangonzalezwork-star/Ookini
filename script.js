function calcularPrecio (precioUnitario, cantidadad) {
    const total = precioUnitario * cantidadad;
    return total;
}

function puedeReservar(cantidadTazas) {
    const cantidadMaxima = 10; // Ejemplo: límite de tazas por reserva
    return cantidadTazas <= cantidadMaxima;
} 

let cantidadTazas = 0;

const boton = document.getElementById("botonresReservas");
const contador = document.getElementById("contadorReservas");

boton.addEventListener("click", () => {
    if (puedeReservar(cantidadTazas + 1)) {
        cantidadTazas++;
        contador.textContent = cantidadTazas;
    } else {
        alert("El máximo es de 10 tazas.");
    }
});