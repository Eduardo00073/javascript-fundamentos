// =====================================================================
// OPERADORES LÓGICOS E TERNÁRIO — JavaScript
// =====================================================================

// ── 1. AND (&&), OR (||), NOT (!) ────────────────────────────────────
console.log('--- Operadores Básicos ---');
const logado = true;
const admin = false;
const premium = true;

console.log('logado && admin:', logado && admin);    // false
console.log('logado || admin:', logado || admin);    // true
console.log('!admin:', !admin);                      // true
console.log('logado && premium:', logado && premium);// true

// Short-circuit evaluation
const usuario = null;
const nome = usuario && usuario.nome;  // usuario é falsy → retorna null sem acessar .nome
console.log('Short-circuit AND:', nome); // null

const config = null;
const porta = config || 3000;  // config é falsy → retorna 3000
console.log('Short-circuit OR:', porta); // 3000

// ── 2. Ternário ───────────────────────────────────────────────────────
console.log('\n--- Operador Ternário ---');
const nota = 7.5;
const resultado = nota >= 6 ? '✅ Aprovado' : '❌ Reprovado';
console.log(resultado); // Aprovado

// Ternário aninhado (use com moderação!)
const conceito = nota >= 9 ? 'A'
               : nota >= 7 ? 'B'
               : nota >= 5 ? 'C'
               : 'D';
console.log('Conceito:', conceito); // B

// ── 3. Logical Assignment (ES2021) ────────────────────────────────────
console.log('\n--- Logical Assignment ---');
let a = null;
let b = 'valor';
let c = 0;

a ??= 'padrão';  // a = a ?? 'padrão' → atribui se null/undefined
b ??= 'padrão';  // b já tem valor → não altera
c ||= 'fallback'; // c = c || 'fallback' → 0 é falsy → atribui
console.log({ a, b, c }); // { a: 'padrão', b: 'valor', c: 'fallback' }

let x = 5;
x &&= x * 2;  // x = x && x*2 → x não é falsy → x = 10
console.log('x &&= x*2:', x); // 10

// ── 4. Exemplos Práticos ─────────────────────────────────────────────
console.log('\n--- Exemplos Práticos ---');

// Verificação de permissão
function podeAcessar(usuario, recurso) {
  return (usuario.ativo && usuario.nivel >= recurso.nivelMinimo) 
    || usuario.admin;
}
const user = { ativo: true, nivel: 3, admin: false };
const recurso = { nome: 'Relatório', nivelMinimo: 2 };
console.log('Pode acessar?', podeAcessar(user, recurso)); // true

// Valor padrão seguro
function saudar(nome, saudacao) {
  nome = nome?.trim() || 'Visitante';
  saudacao = saudacao ?? 'Olá';
  return `${saudacao}, ${nome}!`;
}
console.log(saudar('   Eduardo   '));   // Olá, Eduardo!
console.log(saudar(null, 'Bem-vindo')); // Bem-vindo, Visitante!
console.log(saudar('', ''));           //  (string vazia → usa fallback? Veja abaixo)

// Guard clauses (modern pattern)
function processarPedido(pedido) {
  if (!pedido) return 'Pedido inválido';
  if (!pedido.itens?.length) return 'Pedido sem itens';
  if (pedido.total <= 0) return 'Valor inválido';
  return `Pedido #${pedido.id} processado — R$ ${pedido.total.toFixed(2)}`;
}
console.log(processarPedido(null));
console.log(processarPedido({ itens: [] }));
console.log(processarPedido({ id: 42, itens: ['Item A'], total: 99.90 }));
