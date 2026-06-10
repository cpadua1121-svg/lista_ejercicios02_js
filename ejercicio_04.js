let sBase = 1200;
let tVentas = 5000;

let comision = tVentas * 0.05;
let sueldoBruto = sBase + comision;
let descuento = sueldoBruto * 0.10;
let sueldoNeto = sueldoBruto - descuento;

console.log("Tu sueldo neto es: S/." + sueldoNeto);