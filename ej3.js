// Ejercicio 7: Rest parameters y el objeto arguments 
// 1. Implementa dos versiones de una función que calcule el promedio de una cantidad 
// variable de números: 
// • Una versión usando rest parameters (...numeros) 
// • Una versión usando el objeto arguments (función tradicional) 
// Compara ambos enfoques y demuestra su uso con diferentes cantidades de argumentos. 
// Explica las ventajas y desventajas de cada método. 

// versión usando rest parameters (...numeros) 
function promedioRestParameters(...numeros){ 
    let suma = numeros.reduce((a,b)=> a + b, 0)
    return numeros.length > 0 ? suma / numeros.length: 0

}
//...numeros convierte todos los argumentos en un array llamado numeros, haciendo que se puedan usar los metodos de un array de forma directa

console.log(promedioRestParameters(10,4,8,2))


//• Una versión usando el objeto arguments (función tradicional)
function promedioArgument(){
    let suma = 0
    for (let i=0; i< arguments.length; i++){
        suma += arguments[i]

    }
    return arguments.length > 0 ? suma / arguments.length: 0
}

//A diferencia de rest parameters, arguments no es un array de verdad, sino que se puede interpretar como uno, mas no podemos usar los metodos de array

console.log(promedioArgument(2,4,6))

// rest parameters <= Los argumentos se reciben como un array de verdad, permitiendonos usar metodos de array. Sin embargo no podriamos usarlo en funciones tradicionales o codigo antiguo debido a que no es compatible con versiones antiguas

//Argument <= Esta disponible solo en funciones normales, pues es mas tradicional. Sin embargo no es un array, no puede usar metodos de conversion a menos a que se convierta en uno. 


// 2. Escribe una función mezclar que reciba cualquier cantidad de arrays y devuelva un 
// solo array con todos los elementos juntos (usa rest parameters). 
// a. Ejemplo: mezclar([1][2], [3], [4][5]) debe devolver [1][2][3][4]. 

function mezclar (...arrayCantidad){
    return arrayCantidad.flat() //<= aplanara todos los arrays en un solo array
}

let resultado = mezclar([1, 2], [3], [4, 5]) 
console.log(resultado)

//3. Escribe una función contarArgumentos que use el objeto arguments para contar 
// cuántos argumentos se le pasaron. 


function contarArgumentos(){
    return arguments.length
}

console.log(contarArgumentos(1,2,34,56,6,673,345,8))





