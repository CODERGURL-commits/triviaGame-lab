const questions = [
  {
    question: "What is 2 + 3?",
    choices: ["3", "4", "5"],
    correct: "5"
  },
  {
    question: "What is √8 * √8 * 2?",
    choices: ["12", "14", "16", "18"],
    correct: "16"
  },
  {
    question: "Which language runs in the browser?",
    choices: ["Python", "Java", "JavaScript"],
    correct: "JavaScript"
  },
  {
    question: "Who is considered the first computer programmer?",
    choices: ["Alan Turing", "Ada Lovelace", "John von Neumann"],
    correct: "Ada Lovelace"
  },
  {
    question: "In which decade was the C programming language developed?",
    choices: ["1950s", "1970s", "1990s"],
    correct: "1970s"
  }
];

let currentQuestionIndex = 0;
let score = 0;
let timer;
const TIME_LIMIT = 10;

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const timerEl = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", startGame);

function startGame() {
  score = 0;
  currentQuestionIndex = 0;
  startBtn.style.display = "none";
  showQuestion();
}

function showQuestion() {
  clearInterval(timer);
  feedbackEl.textContent = "";
  let timeLeft = TIME_LIMIT;
  timerEl.textContent = `Time Left: ${timeLeft}s`;

  const q = questions[currentQuestionIndex];
  questionEl.textContent = q.question;
  choicesEl.innerHTML = "";

  q.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.addEventListener("click", () => handleAnswer(choice));
    choicesEl.appendChild(btn);
  });

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft === 0) {
      clearInterval(timer);
      showFeedback(false, "Time's up!");
    }
  }, 1000);
}

function handleAnswer(answer) {
  clearInterval(timer);
  const q = questions[currentQuestionIndex];
  const isCorrect = answer === q.correct;

  if (isCorrect) score++;
  showFeedback(isCorrect, isCorrect ? "Correct!" : ` Incorrect! The correct answer was "${q.correct}".`);
}

function showFeedback(isCorrect, message) {
  feedbackEl.textContent = message;

  const buttons = choicesEl.querySelectorAll("button");
  buttons.forEach(btn => btn.disabled = true);

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      endGame();
    }
  }, 1500);
}

function endGame() {
  questionEl.textContent = "Game Over!";
  choicesEl.innerHTML = "";
  timerEl.textContent = "";
  feedbackEl.textContent = `Your final score: ${score} / ${questions.length}`;
  startBtn.style.display = "inline-block";
}
