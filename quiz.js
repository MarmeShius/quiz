
const quizData = [
  {
    question: "What is the capital of France?",
    a: "Rome",
    b: "Paris",
    c: "Madrid",
    d: "Berlin",
    correct: "b"
  },
  {
    question: "Which river is known as the longest river in the world?",

    a: "Nile",
    b: "Amazon",
    c: "Yangtze",
    d: "Mississipi",
    correct: "a"
  },
  {
    question: "Which country is known as the rising land of sun?",

    a: "China",
    b: "Japan",
    c: "South korea",
    d: "Thailand",
    correct: "b"
  },
  {
    question: "What is the smallest country in the world?",
    a: "Monaco",
    b: "Vatican city",
    c: "Russia",
    d: "New Zealand",
    correct: "b"
  },
  {
    question: "Which is the only continent without a desert?",
    a: "Asia",
    b: "Europe",
    c: "South america",
    d: "Australia",
    correct: "b"
  }
];


const questionEl = document.getElementById("question");
const aBtn = document.getElementById("a");
const bBtn = document.getElementById("b");
const cBtn = document.getElementById("c");
const dBtn = document.getElementById("d");
const nextBtn = document.getElementById("nextBtn");
const quiz = document.getElementById("quiz");

let currentQuiz = 0;
let score = 0;
let selectedAnswer = null;


function loadQuiz() {
  const currentQuizData = quizData[currentQuiz];
  questionEl.innerText = currentQuizData.question;
  aBtn.innerText = currentQuizData.a;
  bBtn.innerText = currentQuizData.b;
  cBtn.innerText = currentQuizData.c;
  dBtn.innerText = currentQuizData.d;
  selectedAnswer = null;
}


[aBtn, bBtn, cBtn, dBtn].forEach(button => {
  button.addEventListener("click", () => {
    selectedAnswer = button.id;
  });
});


nextBtn.addEventListener("click", () => {
  if (selectedAnswer) {
    if (selectedAnswer === quizData[currentQuiz].correct) {
      score++;
    }

    currentQuiz++;

    if (currentQuiz < quizData.length) {
      loadQuiz();
    } else {
      quiz.innerHTML = `
        <h2>RESULT:You answered  ${score} Questions correctly.🙄
        SCORE: ${score}/${quizData.length}👀</h2>
        
      `;

    }
  } else {
    alert("Please select an answer!");
  }
});


loadQuiz();
