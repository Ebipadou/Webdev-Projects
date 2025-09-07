// QUESTIONS
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: ["Berlin", "London", "Paris", "Rome"],
    correct: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: ["Venus", "Mars", "Jupiter", "Saturn"],
    correct: "Mars"
  },
  {
    question: "What is 5 + 7?",
    answers: ["10", "11", "12", "13"],
    correct: "12"
  },
  {
    question: "Who painted the Mona Lisa?",
    answers: ["Van Gogh", "Picasso", "Da Vinci", "Rembrandt"],
    correct: "Da Vinci"
  },
  {
    question: "What is the boiling point of water?",
    answers: ["90°C", "100°C", "120°C", "80°C"],
    correct: "100°C"
  }
];

// ELEMENTS
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-btn");
const restartButton = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const scoreSpan = document.getElementById("score");
const totalQuestionSpan = document.getElementById("total-questions");
const currentQuestionSpan = document.querySelector(".current-question");
const maxScoreSpan = document.getElementById("max-score");
const finalScoreSpan = document.getElementById("initial-score");
const resultMessage = document.getElementById("result-message");
const progressBar = document.getElementById("progress");

// QUIZ STATE
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// EVENT LISTENERS
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;
  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");
  progressBar.style.width = "0%";
  showQuestion();
}

function showQuestion() {
  answersDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  questionText.textContent = currentQuestion.question;

  // Clear old answers
  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.classList.add("answer-btn");
    btn.dataset.correct = answer === currentQuestion.correct;
    btn.addEventListener("click", selectAnswer);
    answersContainer.appendChild(btn);
  });

  // Update progress
  const progressPercent = ((currentQuestionIndex) / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";
}

function selectAnswer(event) {
  if (answersDisabled) return;
  answersDisabled = true;

  const selectedBtn = event.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  // Mark the selected button
  selectedBtn.classList.add(isCorrect ? "correct" : "wrong");

  // Show correct/wrong for all answers & disable them
  Array.from(answersContainer.children).forEach(btn => {
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    } else {
      btn.classList.add("wrong");
    }
    btn.disabled = true;
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResult();
    }
  }, 1000);
}

function showResult() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScoreSpan.textContent = score;
  maxScoreSpan.textContent = quizQuestions.length;
  progressBar.style.width = "100%";

  if (score === quizQuestions.length) {
    resultMessage.textContent = "Perfect! 🎉";
  } else if (score >= quizQuestions.length / 2) {
    resultMessage.textContent = "Well done!";
  } else {
    resultMessage.textContent = "Better luck next time!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
  progressBar.style.width = "0%";
}
