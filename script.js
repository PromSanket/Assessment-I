//for quiz questions create array 
const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Tool Multi Language"],
    correct: 0
  },
  {
    question:"Which HTML tag is used to define a hyperlink?",
    options:["<link>","<a>","<href>","<url>"],
    correct :1
  },
  {
    question:"Which CSS property is used to change the background color of an element?",
    options:["text-background","color","background-color","font-color"],
    correct:2
  },
  
  {
    question:"What is the correct syntax to write an HTML comment?",
    options:["<!--checkbox--> ","//checkbox","#checkbox","/* checkbox */"],
    correct:0
  },
  {
    question:"Which of the following methods/operation does JavaScript use instead of == and !=?",
    options:["JavaScript uses === and !== instead","JavaScript uses bitwise checking","JavaScript uses equals() and notequals() instead","JavaScript uses equalto()"],
    correct:0
  }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

// elements
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const progressText = document.getElementById("progress");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreText = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

// Function display current question
function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;
  optionsContainer.innerHTML = "";

  // Create options dynamically
  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.classList.add("option");
    button.textContent = option;
    
    // When clicked, check if correct or wrong
    button.addEventListener("click", () => selectOption(index, button));
    optionsContainer.appendChild(button);
  });

  progressText.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  nextBtn.disabled = true; // Disable Next button if answer is choosen.
}

// user selects the option
function selectOption(index, button) {
  const currentQuestion = questions[currentQuestionIndex];
  const allOptions = document.querySelectorAll(".option");

  // Disable clicks when user selecting  the one option
  allOptions.forEach(opt => (opt.disabled = true));

  //If answer is correct ,colour green and increase score.
  if (index === currentQuestion.correct) {
    button.classList.add("correct");
    score++;
  } else {
    //If answer is wrong, color red and hilighted the correct answer in the green 
    button.classList.add("wrong");
    allOptions[currentQuestion.correct].classList.add("correct");
  }

  nextBtn.disabled = false; // Enable Next button
}

// go to next question
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// Display final score board 
function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreText.textContent = `You scored ${score} out of ${questions.length}!`;
}

// for Restart the quiz
restartBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  showQuestion();
});

//start the question.
showQuestion();

































































