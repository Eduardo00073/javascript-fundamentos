const perguntas = [
  { q: "Qual é o resultado de typeof null em JavaScript?", opts: ["null","object","undefined","string"], c: 1 },
  { q: "O que faz o operador '===' (estritamente igual)?", opts: ["Compara valor e tipo","Compara apenas valor","Atribui valor","Converte tipos antes de comparar"], c: 0 },
  { q: "Qual método de array não altera o array original?", opts: ["push()","splice()","map()","sort()"], c: 2 },
  { q: "O que é um closure em JavaScript?", opts: ["Um tipo de loop","Uma função com acesso ao escopo externo","Um método de objeto","Um operador aritmético"], c: 1 },
  { q: "Qual é a saída de: console.log(0.1 + 0.2 === 0.3)?", opts: ["true","false","undefined","NaN"], c: 1 },
  { q: "O que faz o método Array.prototype.reduce()?", opts: ["Filtra elementos","Mapeia elementos","Acumula valores em um único resultado","Remove elementos duplicados"], c: 2 },
  { q: "Qual keyword cria uma variável imutável (bloco-scoped)?", opts: ["var","let","const","final"], c: 2 },
  { q: "O que é uma Promise em JavaScript?", opts: ["Um loop assíncrono","Um objeto que representa uma operação futura","Uma variável global","Um tipo de evento"], c: 1 },
  { q: "Qual é a diferença entre null e undefined?", opts: ["São idênticos","null = ausência intencional; undefined = não atribuído","undefined = ausência intencional; null = não atribuído","Nenhuma diferença prática"], c: 1 },
  { q: "O que faz o operador spread (...) em arrays?", opts: ["Remove duplicatas","Expande os elementos do array","Inverte a ordem","Ordena os elementos"], c: 1 },
];

let currentQ = 0, score = 0, timer = null, timeLeft = 30;

function startQuiz() {
  showScreen('quiz-screen');
  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 30;
  const q = perguntas[currentQ];
  document.getElementById('questionText').textContent = q.q;
  document.getElementById('questionNum').textContent = `${currentQ + 1}/${perguntas.length}`;
  document.getElementById('progress').style.width = `${(currentQ / perguntas.length) * 100}%`;
  document.getElementById('options').innerHTML = q.opts.map((opt, i) =>
    `<button class="option" onclick="selectAnswer(${i})">${opt}</button>`
  ).join('');
  updateTimer();
  timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
  const el = document.getElementById('timer');
  el.textContent = timeLeft;
  el.className = 'timer' + (timeLeft <= 10 ? (timeLeft <= 5 ? ' danger' : ' warning') : '');
  if (timeLeft-- < 0) { clearInterval(timer); nextQuestion(); }
}

function selectAnswer(idx) {
  clearInterval(timer);
  const options = document.querySelectorAll('.option');
  options.forEach(o => o.disabled = true);
  const correct = perguntas[currentQ].c;
  options[correct].classList.add('correct');
  if (idx === correct) score++;
  else options[idx].classList.add('wrong');
  setTimeout(nextQuestion, 1200);
}

function nextQuestion() {
  currentQ++;
  if (currentQ >= perguntas.length) showResult();
  else loadQuestion();
}

function showResult() {
  showScreen('result-screen');
  document.getElementById('scoreNum').textContent = score;
  const pct = score / perguntas.length;
  const [icon, title, msg] =
    pct === 1 ? ['🏆','Perfeito!','Parabéns! Você é um expert em JavaScript!'] :
    pct >= 0.8 ? ['🥇','Excelente!','Ótimo desempenho! Apenas poucos detalhes a revisar.'] :
    pct >= 0.6 ? ['🥈','Muito Bom!','Bom resultado! Continue praticando.'] :
    pct >= 0.4 ? ['🥉','Continue!','Você está no caminho certo. Revise os conceitos.'] :
    ['📚','Pratique Mais!','Não desanime! Revise o material e tente novamente.'];
  document.getElementById('resultIcon').textContent = icon;
  document.getElementById('resultTitle').textContent = title;
  document.getElementById('resultMsg').textContent = msg;
}

function restartQuiz() {
  currentQ = 0; score = 0;
  showScreen('quiz-screen');
  loadQuestion();
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}
