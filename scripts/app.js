class persona {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    presentarse() {
        return `Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`;
    }
}
class Alumno extends persona {
    constructor(nombre, edad, curso) {
        super(nombre, edad);
        this.curso = curso;
    }
    presentarse() {
        return `Hola soy ${this.nombre} y tengo ${this.edad} años. Estoy en el curso ${this.curso}.`;
    }
}
const form = document.getElementById('formalumnos');//formulario de alumnos
const listaDeAlumnosDiv = document.getElementById('listaDeAlumnos');//div donde se mostraran los alumnos
console.log(form, listaDeAlumnosDiv);//verificacion de que se seleccionaron bien los elementos
let alumnos = JSON.parse(localStorage.getItem('alumnos')) || [];//array para guardar los alumnos
function mostrarAlumnos() {//funcion para mostrar los alumnos en el div
    listaDeAlumnosDiv.innerHTML = '';//limpiar el div antes de mostrar los alumnos
    alumnos.forEach((alumno) => {//recorrer el array de alumnos
        const div = document.createElement('div');//crear un div para cada alumno
        div.classList.add('alumno');//agregar clase al div
        div.textContent = new Alumno(alumno.nombre, alumno.edad, alumno.curso).presentarse();//mostrar la presentacion del alumno
        listaDeAlumnosDiv.appendChild(div);//agregar el div al div principal
    });
}
function guardarAlumnos(){//funcion para guardar los alumnos en el localStorage
    localStorage.setItem("alumnos",JSON.stringify(alumnos));//guardar el array de alumnos en el localStorage
}
form.addEventListener("submit", (e) => {//evento para agregar un nuevo alumno
    e.preventDefault();//prevenir el comportamiento por defecto del formulario
    const nombre = document.getElementById ("nombre"). value;//obtener los valores del formulario
    const edad = parseInt (document.getElementById ("edad"). value);//convertir la edad a numero entero
    const curso = document.getElementById ("curso"). value;//obtener el curso
    const nuevoAlumno = new Alumno (nombre, edad, curso);//crear un nuevo alumno
    alumnos.push (nuevoAlumno);//agregar el nuevo alumno al array
    guardarAlumnos();//guardar el array de alumnos en el localStorage
    mostrarAlumnos();//mostrar los alumnos actualizados
    form.reset();//resetear el formulario
});
mostrarAlumnos()//mostrar los alumnos al cargar la pagina
//new intance de alumno para probar la clase