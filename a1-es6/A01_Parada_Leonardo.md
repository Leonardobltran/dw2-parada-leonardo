# Actividad 01: JavaScript Moderno (ES6+)

- **Estudiante:** José Leonardo Parada Beltrán
- **Materia:** Diseño Web II
- **Repositorio:** [https://github.com/Leonardobltran/dw2-parada-leonardo](https://github.com/Leonardobltran/dw2-parada-leonardo)

## CHECKLIST
- [X] REPOSITORIO PÚBLICO DW2-APELLIDO-NOMBRE
- [X] CONST / LET
- [X] 2 O MÁS ARROW FUNCTIONS
- [X] TEMPLATE LITERALS
- [X] DESTRUCTURING DE UN OBJETO
- [X] SPREAD PARA UNIR DOS ARRAYS

## CÓDIGO PRINCIPAL
```js
const estudiante = {
  nombre: 'José Leonardo Parada Beltrán',
  carrera: 'Ingeniería de Sistemas',
  materia: 'Diseño Web II',
  semestre: 6
};

let estadoModulo = 'En curso';

const { nombre, carrera, materia, semestre } = estudiante;

const presentarEstudiante = (est, car) => `Estudiante: ${est} | Carrera: ${car}`;
const calcularPromedio = (n1, n2, n3) => ((n1 + n2 + n3) / 3).toFixed(2);

const tecnologiasPrevias = ['HTML5', 'CSS3'];
const tecnologiasActuales = ['JavaScript ES6+', 'Git', 'GitHub'];
const stackCompleto = [...tecnologiasPrevias, ...tecnologiasActuales];

estadoModulo = 'Actividad 01 completada';

console.log(`=== ${materia} (Semestre ${semestre}) ===`);
console.log(presentarEstudiante(nombre, carrera));
console.log(`Estado: ${estadoModulo}`);
console.log(`Promedio parcial proyectado: ${calcularPromedio(88, 92, 95)}`);
console.log(`Stack tecnológico (${stackCompleto.length} herramientas): ${stackCompleto.join(', ')}`);
```

## CAPTURA
![CAPTURA](https://github.com/Leonardobltran/dw2-parada-leonardo/blob/main/a1-es6/captura-consola.png?raw=true)

## EXPLICACIÓN (3 A 5 LÍNEAS)
El script utiliza un objeto estudiante para almacenar mis datos académicos y una variable let para actualizar el estado de la actividad. Mediante destructuring extraje las propiedades principales y usé dos arrow functions para formatear mi presentación y calcular un promedio de notas. Además, uní dos arreglos de tecnologías con el operador spread (...) en un solo listado y mostré todos los resultados en consola con template literals. Con esta práctica comprendí cómo escribir JavaScript más limpio, legible y modular usando sintaxis ES6+.