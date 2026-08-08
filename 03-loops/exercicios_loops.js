// =====================================================================
// EXERCÍCIOS DE LOOPS — 10 desafios progressivos
// =====================================================================

// 1. Sequência de 1 a N
function sequencia(n) {
  return Array.from({ length: n }, (_, i) => i + 1);
}
console.log('1. Sequência até 10:', sequencia(10).join(', '));

// 2. Números pares até N
function pares(n) {
  const result = [];
  for (let i = 2; i <= n; i += 2) result.push(i);
  return result;
}
console.log('2. Pares até 20:', pares(20).join(', '));

// 3. Tabuada de N
function tabuada(n) {
  console.log(`\n3. Tabuada do ${n}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`   ${n} x ${i} = ${n * i}`);
  }
}
tabuada(7);

// 4. Fibonacci até N termos
function fibonacci(n) {
  const seq = [0, 1];
  for (let i = 2; i < n; i++) seq.push(seq[i-1] + seq[i-2]);
  return seq.slice(0, n);
}
console.log('4. Fibonacci (10 termos):', fibonacci(10).join(', '));

// 5. Verificar primo
function ePrimo(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}
const primos = Array.from({ length: 50 }, (_, i) => i + 2).filter(ePrimo);
console.log('5. Primos até 50:', primos.join(', '));

// 6. Fatorial
function fatorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}
console.log('6. Fatoriais:', [1,2,3,4,5,6,7,8,9,10].map(n => `${n}!=${fatorial(n)}`).join('  '));

// 7. Pirâmide de asteriscos
function piramide(n) {
  console.log('\n7. Pirâmide:');
  for (let i = 1; i <= n; i++) {
    const espacos = ' '.repeat(n - i);
    const estrelas = '*'.repeat(2 * i - 1);
    console.log(espacos + estrelas);
  }
}
piramide(6);

// 8. Inverter string
function inverter(str) {
  let resultado = '';
  for (let i = str.length - 1; i >= 0; i--) resultado += str[i];
  return resultado;
}
console.log('\n8. Inverter "JavaScript":', inverter('JavaScript'));
console.log('8. É palíndromo "arara"?', 'arara' === inverter('arara'));

// 9. Busca binária
function buscaBinaria(arr, alvo) {
  let inicio = 0, fim = arr.length - 1, iteracoes = 0;
  while (inicio <= fim) {
    iteracoes++;
    const meio = Math.floor((inicio + fim) / 2);
    if (arr[meio] === alvo) return { indice: meio, iteracoes };
    if (arr[meio] < alvo) inicio = meio + 1;
    else fim = meio - 1;
  }
  return { indice: -1, iteracoes };
}
const listaOrdenada = Array.from({ length: 100 }, (_, i) => i + 1);
console.log('\n9. Busca binária por 73:', buscaBinaria(listaOrdenada, 73));

// 10. Número de Armstrong (narcisístico)
function armstrong(n) {
  const digits = String(n).split('');
  const potencia = digits.length;
  const soma = digits.reduce((acc, d) => acc + Math.pow(Number(d), potencia), 0);
  return soma === n;
}
const armstrongs = Array.from({ length: 1000 }, (_, i) => i).filter(armstrong);
console.log('10. Números de Armstrong até 1000:', armstrongs.join(', '));
