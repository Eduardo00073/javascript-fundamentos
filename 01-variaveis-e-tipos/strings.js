// =====================================================================
// MÉTODOS DE STRING — JavaScript
// =====================================================================

// ── 1. Criação e Template Literals ────────────────────────────────────
const nome = 'Eduardo';
const sobrenome = 'Junior';
const idade = 35;

// Concatenação tradicional
const saudacao1 = 'Olá, ' + nome + ' ' + sobrenome + '! Você tem ' + idade + ' anos.';
// Template Literal (ES6+) — preferir sempre
const saudacao2 = `Olá, ${nome} ${sobrenome}! Você tem ${idade} anos.`;
// Template com expressão
const saudacao3 = `Você é ${idade >= 18 ? 'maior' : 'menor'} de idade.`;
console.log(saudacao1);
console.log(saudacao2);
console.log(saudacao3);

// ── 2. Propriedades e Informação ──────────────────────────────────────
const texto = '  Aprender JavaScript é incrível!  ';
console.log('\n--- Propriedades ---');
console.log('length:', texto.length);          // 37
console.log('trim:', texto.trim());            // remove espaços

// ── 3. Busca e Verificação ────────────────────────────────────────────
const frase = 'JavaScript é uma linguagem de programação';
console.log('\n--- Busca ---');
console.log('includes("JavaScript"):', frase.includes('JavaScript'));   // true
console.log('startsWith("Java"):', frase.startsWith('Java'));           // true
console.log('endsWith("ção"):', frase.endsWith('ção'));                 // true
console.log('indexOf("é"):', frase.indexOf('é'));                       // 11
console.log('lastIndexOf("a"):', frase.lastIndexOf('a'));               // 40

// ── 4. Transformação ─────────────────────────────────────────────────
console.log('\n--- Transformação ---');
console.log('toUpperCase:', frase.toUpperCase());
console.log('toLowerCase:', frase.toLowerCase());
console.log('replace:', frase.replace('JavaScript', 'TypeScript'));
console.log('replaceAll:', 'a-b-c-d'.replaceAll('-', '/'));  // a/b/c/d

// ── 5. Extração ───────────────────────────────────────────────────────
const linguagem = 'JavaScript';
console.log('\n--- Extração ---');
console.log('slice(0, 4):', linguagem.slice(0, 4));      // Java
console.log('slice(-6):', linguagem.slice(-6));           // Script
console.log('substring(4, 10):', linguagem.substring(4, 10)); // Script
console.log('at(0):', linguagem.at(0));                   // J
console.log('at(-1):', linguagem.at(-1));                 // t

// ── 6. Divisão e União ────────────────────────────────────────────────
console.log('\n--- Divisão e União ---');
const csv = 'Ana,Bruno,Carla,Diego,Eduardo';
const nomes = csv.split(',');
console.log('split:', nomes);                             // ['Ana','Bruno',...]
console.log('join:', nomes.join(' | '));                  // Ana | Bruno | ...

// ── 7. Preenchimento e Repetição ──────────────────────────────────────
console.log('\n--- Padding e Repeat ---');
console.log('padStart(8, "0"):', '42'.padStart(8, '0')); // 00000042
console.log('padEnd(10, "-"):', 'OK'.padEnd(10, '-'));   // OK--------
console.log('repeat(3):', 'abc'.repeat(3));              // abcabcabc

// ── 8. Exercício Prático ─────────────────────────────────────────────
console.log('\n--- Exercício: Formatação de CPF ---');
function formatarCPF(cpf) {
  const numeros = cpf.replace(/\D/g, ''); // remove não-dígitos
  return numeros.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}
console.log(formatarCPF('12345678901'));  // 123.456.789-01

console.log('\n--- Exercício: Slug de URL ---');
function toSlug(texto) {
  return texto
    .toLowerCase()
    .trim()
    .replace(/[àáâãäå]/g, 'a')
    .replace(/[èéêë]/g, 'e')
    .replace(/[ìíîï]/g, 'i')
    .replace(/[òóôõö]/g, 'o')
    .replace(/[ùúûü]/g, 'u')
    .replace(/ç/g, 'c')
    .replace(/ñ/g, 'n')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}
console.log(toSlug('Aprenda JavaScript do Zero!'));  // aprenda-javascript-do-zero
console.log(toSlug('Programação Orientada a Objetos'));  // programacao-orientada-a-objetos
