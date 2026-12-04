// 1. Uso de const y let
const estudiante = {
  nombre: 'José Leonardo Parada Beltrán',
  carrera: 'Ingeniería de Sistemas',
  materia: 'Diseño Web II',
  semestre: 6
};

let estadoModulo = 'En curso';

// 2. Destructuring de un objeto
const { nombre, carrera, materia, semestre } = estudiante;

// 3. Dos o más arrow functions
const presentarEstudiante = (est, car) => `Estudiante: ${est} | Carrera: ${car}`;
const calcularPromedio = (n1, n2, n3) => ((n1 + n2 + n3) / 3).toFixed(2);

// 4. Operador spread (...) para unir dos arrays
const tecnologiasPrevias = ['HTML5', 'CSS3'];
const tecnologiasActuales = ['JavaScript ES6+', 'Git', 'GitHub'];
const stackCompleto = [...tecnologiasPrevias, ...tecnologiasActuales];

// Actualización de variable let
estadoModulo = 'Actividad 01 completada';

// 5. Resultados en consola usando template literals
console.log(`=== ${materia} (Semestre ${semestre}) ===`);
console.log(presentarEstudiante(nombre, carrera));
console.log(`Estado: ${estadoModulo}`);
console.log(`Promedio parcial proyectado: ${calcularPromedio(88, 92, 95)}`);
console.log(`Stack tecnológico (${stackCompleto.length} herramientas): ${stackCompleto.join(', ')}`);