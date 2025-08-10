const quizContainer = document.getElementById("quiz-container");
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");
const submitBtn = document.getElementById("submitBtn");
const feedbackElement = document.getElementById("feedback");
const scoreElement = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

let currentQuestionIndex = 0;
let score = 0;

const quizQuestions = [
    {
        question: "What is the capital of India?",
        options: ["Tokyo", "Paris", "London", "Delhi"],
        correctAnswer: "Delhi"
    },
    {
        question: "What is the capital of France?",
        options: ["Tokyo", "Paris", "London", "Delhi"],
        correctAnswer: "Paris"
    },
    {
        question: "What is the capital of U.S.A?",
        options: ["Tokyo", "Paris", "London", "Washington D.C."],
        correctAnswer: "Washington D.C."
    },
    {
        question: "What is the capital of England?",
        options: ["Tokyo", "Paris", "London", "Washington D.C."],
        correctAnswer: "London"
    },
    {
        question: "What is the capital of Japan?",
        options: ["Tokyo", "Paris", "London", "Washington D.C."],
        correctAnswer: "Tokyo"
    },
    {
        question: "What is the capital of New Zealand?",
        options: ["Tokyo", "Wellington", "London", "Washington D.C."],
        correctAnswer: "Wellington"
    },
    {
        question: "What is the capital of Russia?",
        options: ["Moscow", "Wellington", "London", "Washington D.C."],
        correctAnswer: "Moscow"
    }
];

function loadQuestions() {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    optionsContainer.innerHTML = "";

    currentQuestion.options.forEach((option) => {
        const optionButton = document.createElement("button");
        optionButton.textContent = option;

        optionButton.onclick = function() {
            selectAnswer(option, currentQuestion.correctAnswer);
        };
        optionsContainer.appendChild(optionButton);
    });
}

function selectAnswer(selectedOption, correctAnswer) {
    if (selectedOption === correctAnswer) {
        feedbackElement.textContent = "Correct!";
        score++;
        scoreElement.textContent = `Score: ${score}`;
    } else {
        feedbackElement.textContent = `Incorrect. The correct answer is: ${correctAnswer}`;
    }
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestions();
    } else {
        feedbackElement.textContent = "Quiz complete!";
        restartBtn.style.display = "block"; 
    }
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreElement.textContent = `Score: ${score}`;
    feedbackElement.textContent = "";
    restartBtn.style.display = "none"; 
    loadQuestions();
}



loadQuestions();





  
  



