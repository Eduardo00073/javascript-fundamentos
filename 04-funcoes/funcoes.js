// Funções em JavaScript

// Função declarada
function saudacao(nome) {
  return `Olá, ${nome}! Bem-vindo(a)!`;
}
console.log(saudacao("Eduardo"));

// Arrow function
const quadrado = (n) => n * n;
console.log("Quadrado de 5:", quadrado(5));

// Função com parâmetro padrão
const cumprimentar = (nome, periodo = "dia") => {
  return `Bom ${periodo}, ${nome}!`;
};
console.log(cumprimentar("Maria"));
console.log(cumprimentar("João", "noite"));

// Callback
function executar(callback, valor) {
  return callback(valor);
}
console.log("Callback:", executar(quadrado, 7));

// Closure
function criarContador() {
  let count = 0;
  return {
    incrementar: () => ++count,
    valor: () => count
  };
}
const meuContador = criarContador();
meuContador.incrementar();
meuContador.incrementar();
meuContador.incrementar();
console.log("Contador:", meuContador.valor());
