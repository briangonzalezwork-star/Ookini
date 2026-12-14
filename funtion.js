function calcularPrecio(precioUnitario, cantidadad) {
    const total = precioUnitario * cantidadad;
    return total;
}
console.log(calcularPrecio(10, 5));
console.log(calcularPrecio(20, 3));
console.log(calcularPrecio(15, 7));


function puedeReservar(cantidadTazas, precioUnitario) {
    const total = calcularPrecio(precioUnitario, cantidadTazas);
    return total <= 100; // Ejemplo: no se puede reservar si el total supera los 100
    

 