// =====================================================================
// MÉTODOS AVANÇADOS DE ARRAY — ES6+
// =====================================================================

// ── 1. Desestruturação Avançada ───────────────────────────────────────
console.log('--- Desestruturação ---');
const [a, b, ...resto] = [1, 2, 3, 4, 5];
console.log({ a, b, resto }); // a:1, b:2, resto:[3,4,5]

// Ignorar elementos
const [, segundo, , quarto] = [10, 20, 30, 40, 50];
console.log({ segundo, quarto }); // 20, 40

// Desestruturação em funções
function processarCoordenada([x, y, z = 0]) {
  return `X:${x} Y:${y} Z:${z}`;
}
console.log(processarCoordenada([10, 20]));
console.log(processarCoordenada([10, 20, 30]));

// ── 2. find, some, every ─────────────────────────────────────────────
console.log('\n--- find / some / every ---');
const produtos = [
  { id: 1, nome: 'Notebook', preco: 3500, estoque: 5 },
  { id: 2, nome: 'Mouse', preco: 80, estoque: 0 },
  { id: 3, nome: 'Teclado', preco: 250, estoque: 12 },
  { id: 4, nome: 'Monitor', preco: 1200, estoque: 3 },
];

const semEstoque = produtos.find(p => p.estoque === 0);
console.log('Sem estoque:', semEstoque?.nome); // Mouse

const algumCaro = produtos.some(p => p.preco > 1000);
console.log('Algum > R$1000?', algumCaro); // true

const todosComEstoque = produtos.every(p => p.estoque > 0);
console.log('Todos com estoque?', todosComEstoque); // false

// ── 3. flat e flatMap ────────────────────────────────────────────────
console.log('\n--- flat / flatMap ---');
const categorias = [
  { categoria: 'Periféricos', items: ['Mouse', 'Teclado', 'Headset'] },
  { categoria: 'Monitores', items: ['Full HD', '4K', 'Ultrawide'] },
  { categoria: 'Armazenamento', items: ['SSD', 'HD'] },
];

const todosItems = categorias.flatMap(c => c.items);
console.log('Todos os itens:', todosItems);

const comCategoria = categorias.flatMap(c => 
  c.items.map(item => `${c.categoria}: ${item}`)
);
console.log('Com categoria:', comCategoria);

// ── 4. reduceRight ────────────────────────────────────────────────────
console.log('\n--- reduceRight ---');
const middleware = [
  (next) => (x) => { console.log('MW1 antes'); const r = next(x); console.log('MW1 depois'); return r; },
  (next) => (x) => { console.log('MW2 antes'); const r = next(x); console.log('MW2 depois'); return r; },
];
const handler = (x) => x * 2;
const pipeline = middleware.reduceRight((next, mw) => mw(next), handler);
console.log('Resultado:', pipeline(5)); // 10

// ── 5. Array.from com Map ─────────────────────────────────────────────
console.log('\n--- Array.from ---');
const matriz = Array.from({ length: 5 }, (_, i) => 
  Array.from({ length: 5 }, (_, j) => (i + 1) * (j + 1))
);
console.log('Matriz 5x5:');
matriz.forEach(row => console.log(row.join('\t')));

// ── 6. Object.entries com arrays ──────────────────────────────────────
console.log('\n--- Object.entries + reduce ---');
const vendas = { jan: 1500, fev: 2300, mar: 1800, abr: 2700, mai: 2100 };
const { melhor, pior } = Object.entries(vendas).reduce((acc, [mes, valor]) => ({
  melhor: valor > acc.melhor.valor ? { mes, valor } : acc.melhor,
  pior: valor < acc.pior.valor ? { mes, valor } : acc.pior,
}), { melhor: { mes: '', valor: -Infinity }, pior: { mes: '', valor: Infinity } });
console.log('Melhor mês:', melhor);
console.log('Pior mês:', pior);
