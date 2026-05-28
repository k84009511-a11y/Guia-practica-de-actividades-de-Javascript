
const estudiante = {
    nombre: "Manuel",
    apellido: "Román",
    nota: 9
};


const estadoEstudiante = estudiante.nota >= 6 ? "Aprobó" : "Desaprobó";

console.log(`Estudiante: ${estudiante.nombre} ${estudiante.apellido} | Nota: ${estudiante.nota} | Estado: ${estadoEstudiante}`);