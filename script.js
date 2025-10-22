const questions = [
  { q: "O que significa a sigla 'HTML'?", a: ["HyperText Markup Language", "Hyper Transfer Machine Language", "HighText Machine Learning", "Home Tool Markup Language"], correct: 0 },
  { q: "Qual linguagem é usada para estilizar páginas web?", a: ["Python", "CSS", "C++", "HTML"], correct: 1 },
  { q: "Qual é a principal função do JavaScript?", a: ["Criar banco de dados", "Definir estilos", "Adicionar interatividade ao site", "Hospedar arquivos"], correct: 2 },
  { q: "O que é um sistema operacional?", a: ["Um tipo de hardware", "Um conjunto de programas que gerencia o computador", "Um antivírus", "Um navegador"], correct: 1 },
  { q: "Qual empresa desenvolveu o sistema Android?", a: ["Apple", "Microsoft", "Google", "IBM"], correct: 2 },
  { q: "O que é 'nuvem' na computação?", a: ["Armazenamento de dados na internet", "Um novo tipo de processador", "Um vírus de rede", "Um sistema de resfriamento"], correct: 0 },
  { q: "O que é um algoritmo?", a: ["Um tipo de vírus", "Uma sequência de instruções para resolver um problema", "Um tipo de linguagem de programação", "Um programa de edição de imagem"], correct: 1 },
  { q: "Qual destas é uma linguagem de programação?", a: ["Linux", "Java", "Windows", "Android"], correct: 1 },
  { q: "O que significa 'CPU'?", a: ["Central Processing Unit", "Computer Power User", "Central Program Utility", "Core Programming Unit"], correct: 0 },
  { q: "O que é um navegador de internet?", a: ["Um tipo de servidor", "Um software para acessar sites", "Um antivírus", "Um editor de texto"], correct: 1 },
  { q: "O que é um endereço IP?", a: ["Identificador de Protocolo da Internet", "Programa de Instalação", "Interface de Processamento", "Nenhuma das anteriores"], correct: 0 },
  { q: "O que é um 'bug' em programação?", a: ["Um erro no código", "Um tipo de algoritmo", "Uma atualização de software", "Um antivírus"], correct: 0 },
  { q: "O que é o GitHub?", a: ["Um jogo", "Um editor de texto", "Uma plataforma para hospedagem e controle de código", "Um sistema operacional"], correct: 2 },
  { q: "O que é a linguagem Python conhecida por ser?", a: ["Difícil de aprender", "Voltada apenas para jogos", "Simples e legível", "Usada apenas para design"], correct: 2 },
  { q: "Qual dessas tecnologias é usada para criar aplicações web interativas?", a: ["CSS", "JavaScript", "Photoshop", "Excel"], correct: 1 },
];

let currentQuestion = 0;
let score = 0;
let userName = "";

const startBtn = document.getElementById("start-btn");
const quizContainer = document.getElementById("quiz-container");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultPage = document.getElementById("result-page");
const scoreEl = document.getElementById("score");
const messageEl = document.getElementById("message");
const restartBtn = document.getElementById("restart-btn");

const soundCorrect = document.getElementById("soundCorrect");
const soundWrong = document.getElementById("soundWrong");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", () => location.reload());

function startQuiz() {
  const nameInput = document.getElementById("username").value.trim();
  if (!nameInput) {
    alert("Por favor, insira seu nome.");
    return;
  }
  userName = nameInput;
  document.getElementById("start-container").classList.add("hide");
  quizContainer.classList.remove("hide");
  showQuestion();
}

function showQuestion() {
  const question = questions[currentQuestion];
  questionEl.textContent = question.q;
  answersEl.innerHTML = "";
  nextBtn.classList.add("hide");

  question.a.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.classList.add("btn");
    btn.addEventListener("click", () => selectAnswer(btn, index));
    answersEl.appendChild(btn);
  });
}

function selectAnswer(button, selected) {
  const question = questions[currentQuestion];
  const allButtons = document.querySelectorAll(".btn");

  // Destaca a alternativa selecionada
  allButtons.forEach(b => b.classList.remove("selected"));
  button.classList.add("selected");

  // Desativa todos os botões
  allButtons.forEach(b => b.disabled = true);

  // Destaca correta/errada
  if (selected === question.correct) {
    score++;
    button.classList.add("correct");
    soundCorrect.play();
  } else {
    button.classList.add("wrong");
    allButtons[question.correct].classList.add("correct");
    soundWrong.play();
  }

  nextBtn.classList.remove("hide");
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizContainer.classList.add("hide");
  resultPage.classList.remove("hide");

  const total = questions.length;
  const errors = total - score;
  const percent = Math.round((score / total) * 100);

  let message = "";
  if (percent >= 80) message = "Excelente! 🚀";
  else if (percent >= 50) message = "Bom desempenho 💡";
  else message = "Precisa melhorar 🔧";

  scoreEl.innerHTML = `${userName}, você acertou <b>${score}</b> de <b>${total}</b> questões.<br>Erros: <b>${errors}</b><br>Percentual: <b>${percent}%</b>`;
  messageEl.textContent = message;

  const ctx = document.getElementById("chart").getContext("2d");
  new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Acertos", "Erros"],
      datasets: [{
        data: [score, errors],
        backgroundColor: ["#00ff88", "#ff4444"]
      }]
    }
  });
}
