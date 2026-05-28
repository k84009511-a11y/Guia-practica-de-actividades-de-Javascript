
const notas = [8, 7, 9, 6, 10];
let sumaNotas = 0;


for (let i = 0; i < notas.length; i++) {
    sumaNotas += notas[i];
}


const promedio = sumaNotas / notas.length;

console.log(`Promedio final: ${promedio}`);
if (promedio >= 6) {
    console.log("El alumno aprobó.");
} else {
    console.log("El alumno desaprobó.");
}