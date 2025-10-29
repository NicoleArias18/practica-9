// Ejercicio 5: Scope y Closures 
// Crea una función crearContador que retorne un objeto con métodos para incrementar, 
// decrementar y obtener el valor actual de un contador. El valor del contador debe ser 
// privado (no accesible directamente desde fuera). Demuestra cómo múltiples contadores 
// pueden mantener sus propios valores independientes usando closures.

function crearContador(){
    let contador=0
    return {
        incrementar: function(){
            contador++
        },
        decrementar: function(){
            contador--
        },
        tenerValor: function(){
            return contador
        }
    }
}

let contador1 = crearContador()
let contador2 = crearContador()

contador1.incrementar()
console.log("Valor del primer contador:", contador1.tenerValor())

contador2.decrementar()
console.log("valor del contador 2:", contador2.tenerValor())

console.log("El valor del contador 1 sigue siendo: ", contador1.tenerValor())

