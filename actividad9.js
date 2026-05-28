
const nombreEstudiante = "Manuel Alexis Román";
const notasCursada = [8, 9, 5, 7, 10];
let totalSuma = 0;


for (let i = 0; i < notasCursada.length; i++) {
    totalSuma += notasCursada[i];
}

const promedioFinal = totalSuma / notasCursada.length;
const promedioFormateado = promedioFinal.toFixed(1);


let rendimiento = "";
if (promedioFinal >= 7) {
    rendimiento = "Muy bueno";
} else if (promedioFinal >= 6) {
    rendimiento = "Aprobado";
} else {
    rendimiento = "Desaprobado";
}


console.log(`Estudiante: ${nombreEstudiante}`);
console.log(`Promedio obtenido: ${promedioFormateado}`);
console.log(`Resultado del diagnóstico: ${rendimiento}`);