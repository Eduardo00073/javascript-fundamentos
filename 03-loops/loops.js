// Loops em JavaScript

// For clássico
console.log("--- FOR ---");
for (let i = 1; i <= 5; i++) {
  console.log("Contagem:", i);
}

// While
console.log("\n--- WHILE ---");
let contador = 0;
while (contador < 3) {
  console.log("While:", contador);
  contador++;
}

// forEach
console.log("\n--- FOREACH ---");
const frutas = ["Maçã", "Banana", "Laranja", "Uva"];
frutas.forEach((fruta, indice) => {
  console.log(`${indice + 1}. ${fruta}`);
});

// map - cria novo array transformado
console.log("\n--- MAP ---");
const numeros = [1, 2, 3, 4, 5];
const dobrados = numeros.map(n => n * 2);
console.log("Dobrados:", dobrados);

// filter - filtra elementos
console.log("\n--- FILTER ---");
const pares = numeros.filter(n => n % 2 === 0);
console.log("Pares:", pares);

// reduce - reduz a um valor
console.log("\n--- REDUCE ---");
const soma = numeros.reduce((acc, n) => acc + n, 0);
console.log("Soma total:", soma);
