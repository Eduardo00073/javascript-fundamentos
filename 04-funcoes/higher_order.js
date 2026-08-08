// =====================================================================
// FUNÇÕES DE ALTA ORDEM, CURRYING E COMPOSIÇÃO — JavaScript
// =====================================================================

// ── 1. Higher-Order Functions ─────────────────────────────────────────
console.log('--- Higher-Order Functions ---');

// Função que recebe outra função como argumento
function executarNVezes(fn, n, valor) {
  let resultado = valor;
  for (let i = 0; i < n; i++) resultado = fn(resultado);
  return resultado;
}

const dobrar = x => x * 2;
console.log('Dobrar 3x desde 1:', executarNVezes(dobrar, 3, 1)); // 8

// Função que retorna outra função (closure)
function criarMultiplicador(fator) {
  return (numero) => numero * fator;  // closure sobre 'fator'
}
const triplicar = criarMultiplicador(3);
const dez = criarMultiplicador(10);
console.log('Triplicar 7:', triplicar(7));   // 21
console.log('Dez * 5:', dez(5));              // 50

// ── 2. Currying ───────────────────────────────────────────────────────
console.log('\n--- Currying ---');

// Currying manual
function somar(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}
console.log('Curry somar(1)(2)(3):', somar(1)(2)(3)); // 6

// Curry automático (generalizado)
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn(...args);
    return (...moreArgs) => curried(...args, ...moreArgs);
  };
}

const add = curry((a, b, c) => a + b + c);
console.log('curry add(1)(2)(3):', add(1)(2)(3));     // 6
console.log('curry add(1, 2)(3):', add(1, 2)(3));     // 6
console.log('curry add(1)(2, 3):', add(1)(2, 3));     // 6

// Currying para reutilização
const filtrar = curry((predicado, lista) => lista.filter(predicado));
const maioresQue5 = filtrar(x => x > 5);
const pares = filtrar(x => x % 2 === 0);
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log('> 5:', maioresQue5(nums));   // [6,7,8,9,10]
console.log('pares:', pares(nums));        // [2,4,6,8,10]

// ── 3. Composição de Funções ──────────────────────────────────────────
console.log('\n--- Composição ---');

// compose: executa da direita para esquerda (matemático)
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);

// pipe: executa da esquerda para direita (mais intuitivo)
const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);

const trim = str => str.trim();
const toLower = str => str.toLowerCase();
const removeAcentos = str => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const toSlug = str => str.replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

const gerarSlug = pipe(trim, toLower, removeAcentos, toSlug);
console.log('Slug 1:', gerarSlug('  Olá Mundo! Como vai?  '));
console.log('Slug 2:', gerarSlug('Programação Orientada a Objetos'));

// ── 4. Memoização ─────────────────────────────────────────────────────
console.log('\n--- Memoização ---');

function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      console.log(`  [cache hit] ${fn.name}(${args})`);
      return cache.get(key);
    }
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

const fibLento = (n) => n <= 1 ? n : fibLento(n-1) + fibLento(n-2);
const fibRapido = memoize(function fib(n) {
  return n <= 1 ? n : fibRapido(n-1) + fibRapido(n-2);
});

console.time('sem memo');
fibLento(35);
console.timeEnd('sem memo');

console.time('com memo');
fibRapido(35);
console.timeEnd('com memo');
