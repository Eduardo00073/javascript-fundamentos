// Operadores e Condicionais

// Operadores aritméticos
let a = 10, b = 3;
console.log("Soma:", a + b);
console.log("Subtração:", a - b);
console.log("Multiplicação:", a * b);
console.log("Divisão:", a / b);
console.log("Módulo:", a % b);

// Comparação
console.log("10 == '10':", 10 == '10');   // true (compara valor)
console.log("10 === '10':", 10 === '10'); // false (compara valor E tipo)

// If / Else If / Else
let nota = 7.5;
if (nota >= 9) {
  console.log("Conceito: A");
} else if (nota >= 7) {
  console.log("Conceito: B");
} else if (nota >= 5) {
  console.log("Conceito: C");
} else {
  console.log("Conceito: F - Reprovado");
}

// Operador ternário
let status = nota >= 7 ? "Aprovado" : "Reprovado";
console.log("Status:", status);
