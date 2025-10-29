// Ejercicio 6: Funciones con parámetros por defecto 
// Crea una función crearPerfil que reciba los siguientes parámetros: nombre (obligatorio), 
// edad (por defecto 18), ciudad (por defecto "No especificada"), y profesión (por defecto 
// "Estudiante"). La función debe retornar un objeto con toda la información del perfil. 
// Demuestra diferentes formas de llamar la función omitiendo algunos parámetros.

function crearPerfil(nombre, edad=18, ciudad="no especificada", profesion="Estudiante"){
    return{ nombre, edad, ciudad, profesion }
}


let perfilCompleto = crearPerfil("Jose", 28, "San Miguel", "programador")
console.log(perfilCompleto)

let perfil2 = crearPerfil("Nicole",undefined, undefined, "Ingeniera")
console.log(perfil2)

let perfil3 = crearPerfil("Nana", 22)
console.log(perfil3)