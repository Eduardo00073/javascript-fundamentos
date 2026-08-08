// =====================================================================
// RECURSÃO — JavaScript
// =====================================================================

// ── 1. Fatorial ────────────────────────────────────────────────────────
function fatorial(n) {
  // Caso base: parar a recursão
  if (n <= 1) return 1;
  // Caso recursivo: chama a si mesmo
  return n * fatorial(n - 1);
}
console.log('Fatorial de 10:', fatorial(10));  // 3628800

// ── 2. Fibonacci com memoização ───────────────────────────────────────
function fibonacciMemo(n, cache = {}) {
  if (n in cache) return cache[n];  // retorna do cache
  if (n <= 1) return n;
  cache[n] = fibonacciMemo(n - 1, cache) + fibonacciMemo(n - 2, cache);
  return cache[n];
}
console.log('Fibonacci(40):', fibonacciMemo(40));  // 102334155 (rápido com memo!)

// ── 3. Busca em estrutura aninhada ────────────────────────────────────
const arvore = {
  valor: 1,
  filhos: [
    { valor: 2, filhos: [{ valor: 4, filhos: [] }, { valor: 5, filhos: [] }] },
    { valor: 3, filhos: [{ valor: 6, filhos: [] }] }
  ]
};

function somaArvore(no) {
  if (!no.filhos.length) return no.valor;  // folha
  return no.valor + no.filhos.reduce((acc, filho) => acc + somaArvore(filho), 0);
}
console.log('Soma da árvore:', somaArvore(arvore));  // 21

// ── 4. Achatar array aninhado ─────────────────────────────────────────
function flatten(arr, profundidade = Infinity) {
  return arr.reduce((acc, item) => {
    if (Array.isArray(item) && profundidade > 0) {
      return acc.concat(flatten(item, profundidade - 1));
    }
    return acc.concat(item);
  }, []);
}
const aninhado = [1, [2, [3, [4, [5]]]]];
console.log('flatten():', flatten(aninhado));       // [1,2,3,4,5]
console.log('flatten(1):', flatten(aninhado, 1));   // [1,2,[3,[4,[5]]]]
console.log('flatten(2):', flatten(aninhado, 2));   // [1,2,3,[4,[5]]]

// ── 5. Torre de Hanói ─────────────────────────────────────────────────
function hanoi(n, origem, destino, auxiliar, passos = []) {
  if (n === 1) {
    passos.push(`Disco 1: ${origem} → ${destino}`);
    return passos;
  }
  hanoi(n - 1, origem, auxiliar, destino, passos);
  passos.push(`Disco ${n}: ${origem} → ${destino}`);
  hanoi(n - 1, auxiliar, destino, origem, passos);
  return passos;
}
const movimentos = hanoi(3, 'A', 'C', 'B');
console.log('\nTorre de Hanói (3 discos):');
movimentos.forEach((m, i) => console.log(`  ${i + 1}. ${m}`));
console.log(`Total de movimentos: ${movimentos.length} (mínimo: ${2**3 - 1})`);

// ── 6. Deep Clone ─────────────────────────────────────────────────────
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(deepClone);
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k, deepClone(v)])
  );
}
const original = { a: 1, b: { c: 2, d: [3, 4, { e: 5 }] } };
const clone = deepClone(original);
clone.b.c = 99;
console.log('\nOriginal intacto:', original.b.c);  // 2
console.log('Clone alterado:', clone.b.c);           // 99
