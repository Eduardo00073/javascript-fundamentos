// =====================================================================
// MÉTODOS DE ARRAY — JavaScript
// =====================================================================

// ── 1. Criação ────────────────────────────────────────────────────────
const frutas = ['maçã', 'banana', 'laranja', 'uva', 'manga'];
const numeros = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5];

// ── 2. Adicionar e Remover ────────────────────────────────────────────
console.log('--- Mutação ---');
const arr = ['a', 'b', 'c'];
arr.push('d');           // adiciona no final
arr.unshift('z');        // adiciona no início
const ultimo = arr.pop();    // remove do final
const primeiro = arr.shift(); // remove do início
arr.splice(1, 0, 'x');   // insere 'x' na posição 1 sem remover
arr.splice(2, 1);        // remove 1 elemento na posição 2
console.log(arr);

// ── 3. Busca ──────────────────────────────────────────────────────────
console.log('\n--- Busca ---');
console.log('indexOf("banana"):', frutas.indexOf('banana'));       // 1
console.log('includes("uva"):', frutas.includes('uva'));           // true
console.log('find > 5:', numeros.find(n => n > 5));                // 9
console.log('findIndex > 5:', numeros.findIndex(n => n > 5));      // 5
console.log('some > 8:', numeros.some(n => n > 8));                // true
console.log('every > 0:', numeros.every(n => n > 0));              // true

// ── 4. Transformação ─────────────────────────────────────────────────
console.log('\n--- Transformação ---');
const dobros = numeros.map(n => n * 2);
console.log('map (dobro):', dobros);

const pares = numeros.filter(n => n % 2 === 0);
console.log('filter (pares):', pares);

const soma = numeros.reduce((acc, n) => acc + n, 0);
console.log('reduce (soma):', soma);

const nomesMaiusculos = frutas.map(f => f.toUpperCase());
console.log('map (upper):', nomesMaiusculos);

// ── 5. Ordenação ──────────────────────────────────────────────────────
console.log('\n--- Ordenação ---');
const nums = [3, 1, 4, 1, 5, 9, 2, 6];
console.log('sort asc:', [...nums].sort((a, b) => a - b));
console.log('sort desc:', [...nums].sort((a, b) => b - a));

const pessoas = [
  { nome: 'Carlos', idade: 28 },
  { nome: 'Ana', idade: 22 },
  { nome: 'Bruno', idade: 35 },
];
pessoas.sort((a, b) => a.nome.localeCompare(b.nome));
console.log('sort por nome:', pessoas.map(p => p.nome));

// ── 6. Spread e Desestruturação ───────────────────────────────────────
console.log('\n--- Spread e Desestruturação ---');
const a = [1, 2, 3];
const b = [4, 5, 6];
const combinado = [...a, ...b];
console.log('spread:', combinado);

const [primeiro2, segundo, ...resto] = combinado;
console.log('desestruturação:', { primeiro2, segundo, resto });

// ── 7. Flat e FlatMap ────────────────────────────────────────────────
console.log('\n--- Flat e FlatMap ---');
const aninhado = [[1, 2], [3, 4], [5, [6, 7]]];
console.log('flat():', aninhado.flat());
console.log('flat(2):', aninhado.flat(2));

const frases = ['Olá mundo', 'JavaScript é incrível'];
console.log('flatMap:', frases.flatMap(f => f.split(' ')));

// ── 8. Exercício Prático ─────────────────────────────────────────────
console.log('\n--- Exercício: Pipeline de dados ---');
const alunos = [
  { nome: 'Ana', nota: 9.5, turma: 'A' },
  { nome: 'Bruno', nota: 6.0, turma: 'B' },
  { nome: 'Carla', nota: 8.5, turma: 'A' },
  { nome: 'Diego', nota: 4.5, turma: 'B' },
  { nome: 'Elena', nota: 7.5, turma: 'A' },
];

const mediaAprovados = alunos
  .filter(a => a.nota >= 6)
  .map(a => a.nota)
  .reduce((acc, nota, _, arr) => acc + nota / arr.length, 0);

console.log('Média dos aprovados:', mediaAprovados.toFixed(2));

const porTurma = alunos.reduce((acc, a) => {
  if (!acc[a.turma]) acc[a.turma] = [];
  acc[a.turma].push(a.nome);
  return acc;
}, {});
console.log('Por turma:', porTurma);
