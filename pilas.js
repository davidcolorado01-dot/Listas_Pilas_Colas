let pila = [1, 2, 3, 4, 5];
console.log(pila);

let elementoEliminado = pila.pop();
console.log(elementoEliminado);

if (pila.length === 0) {
    console.log("La pila esta vacia");
} else {
    console.log("La pila tiene elementos");
}

// Actividad :c
// Crear un arreglo y simular el funcionamiento de una pila de libros (objeto ej: {id: 1, "name_libro"})