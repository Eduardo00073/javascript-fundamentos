// =====================================================================
// SWITCH / CASE E OPERADORES AVANÇADOS — JavaScript
// =====================================================================

// ── 1. Switch básico: dias da semana ─────────────────────────────────
function nomeDia(numero) {
  switch (numero) {
    case 0: return '☀️ Domingo';
    case 1: return '💼 Segunda-feira';
    case 2: return '💼 Terça-feira';
    case 3: return '💼 Quarta-feira';
    case 4: return '💼 Quinta-feira';
    case 5: return '🎉 Sexta-feira';
    case 6: return '🎊 Sábado';
    default: return '⚠️ Dia inválido';
  }
}
const hoje = new Date().getDay();
console.log('Hoje é:', nomeDia(hoje));

// ── 2. Switch com fall-through ────────────────────────────────────────
function tipoDeTrabalho(dia) {
  switch (dia) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
      return 'Dia útil — trabalho normal';
    case 0:
    case 6:
      return 'Fim de semana — descanso merecido!';
    default:
      return 'Dia inválido';
  }
}
console.log(tipoDeTrabalho(3));  // Dia útil
console.log(tipoDeTrabalho(6));  // Fim de semana

// ── 3. Calculadora com switch ─────────────────────────────────────────
function calcular(a, operador, b) {
  switch (operador) {
    case '+': return `${a} + ${b} = ${a + b}`;
    case '-': return `${a} - ${b} = ${a - b}`;
    case '*': return `${a} * ${b} = ${a * b}`;
    case '/':
      if (b === 0) return 'Erro: divisão por zero!';
      return `${a} / ${b} = ${(a / b).toFixed(2)}`;
    case '%': return `${a} % ${b} = ${a % b}`;
    case '**': return `${a} ** ${b} = ${a ** b}`;
    default: return `Operador "${operador}" desconhecido`;
  }
}
console.log('\n--- Calculadora ---');
console.log(calcular(10, '+', 5));
console.log(calcular(10, '/', 3));
console.log(calcular(10, '/', 0));
console.log(calcular(2, '**', 10));

// ── 4. Nullish Coalescing (??) vs OR (||) ─────────────────────────────
console.log('\n--- Nullish Coalescing (??) ---');
// || retorna o lado direito se o esquerdo for FALSY (0, '', false, null, undefined)
// ?? retorna o lado direito apenas se o esquerdo for NULL ou UNDEFINED
const contagem = 0;
console.log('contagem || 10:', contagem || 10);  // 10 (problema: 0 é falsy!)
console.log('contagem ?? 10:', contagem ?? 10);  // 0  (correto!)

const config = { timeout: null, porta: 0, nome: '' };
const timeout = config.timeout ?? 3000;   // 3000 (null → usa padrão)
const porta = config.porta ?? 8080;       // 0    (0 não é null!)
const nome = config.nome ?? 'Anônimo';    // ''   ('' não é null!)
console.log({ timeout, porta, nome });

// ── 5. Optional Chaining (?.) ─────────────────────────────────────────
console.log('\n--- Optional Chaining (?.) ---');
const usuario = {
  nome: 'Eduardo',
  endereco: {
    cidade: 'Jales',
    estado: 'SP',
  },
  perfil: null,
};

// Sem optional chaining → crash se endereco for undefined
// console.log(usuario.contato.telefone); // TypeError!

// Com optional chaining → retorna undefined com segurança
console.log(usuario?.endereco?.cidade);         // Jales
console.log(usuario?.contato?.telefone);        // undefined (sem erro!)
console.log(usuario?.perfil?.bio);              // undefined
console.log(usuario?.getEmail?.());             // undefined (método opcional)
console.log(usuario?.tags?.[0]);                // undefined (index opcional)

// Combinando com ?? 
const cidade = usuario?.endereco?.cidade ?? 'Cidade não informada';
console.log('Cidade:', cidade);
