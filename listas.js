let lista = ["cuchillo", "tenedor", "cuchara"];

lista.push(4);

lista.unshift(0);

lista.pop();

lista.shift();

console.log(lista);

let lista2 = ["Pancho", "Julio", "Alberto"];

for(let i= 0; i < lista2.length; i++){
    console.log(lista2[i]);
}

lista2.forEach(elemento => {
console.log(elemento);
});

let compras = ["Huevo", "Arroz", "Sal"];

compras.push("Tomate");
console.log(compras);
compras.pop("arroz");
console.log(compras.length);