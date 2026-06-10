let kmInicio = 1000;  
let kmFinal = 1200;
let litros = 15;
let precioLitro = 1.25;

let distancia = kmFinal - kmInicio;
let rendimiento = distancia / litros;
let costo = litros * precioLitro;

console.log("rinde: " + rendimiento + " km por litro");
console.log("costo del viaje: S/." +costo);