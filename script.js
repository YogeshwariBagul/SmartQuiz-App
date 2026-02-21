// const questions = [
//     {
//         question: "What is the capital of France?",
//         options: [
//             { text: "Berlin", isCorrect: false },
//             { text: "Madrid", isCorrect: false },
//             { text: "Paris", isCorrect: true },
//             { text: "Rome", isCorrect: false }
//         ]
//     },
//     {
//         question: "Which planet is known as the Red Planet?",
//         options: [
//             { text: "Earth", isCorrect: false },
//             { text: "Mars", isCorrect: true },
//             { text: "Jupiter", isCorrect: false },
//             { text: "Saturn", isCorrect: false }
//         ]
//     },
//     {
//         question: "What is the largest ocean on Earth?",
//         options: [
//             { text: "Atlantic Ocean", isCorrect: false },
//             { text: "Indian Ocean", isCorrect: false },
//             { text: "Arctic Ocean", isCorrect: false },
//             { text: "Pacific Ocean", isCorrect: true }
//         ]
//     },
//     {
//         question: "What is the smallest country in the world?",
//         options: [
//             { text: "Monaco", isCorrect: false },
//             { text: "Vatican City", isCorrect: true },
//             { text: "San Marino", isCorrect: false },
//             { text: "Nauru", isCorrect: false }
//         ]
//     },
//     {
//         question: "Who wrote the play 'Romeo and Juliet'?",
//         options: [
//             { text: "Charles Dickens", isCorrect: false },
//             { text: "William Shakespeare", isCorrect: true },
//             { text: "J.K. Rowling", isCorrect: false },
//             { text: "Jane Austen", isCorrect: false }
//         ]
//     }
// ];

// let currentQuestionIndex = 0;
// let score = 0;
// let timer;
// let timeLeft = 10;

// // Select DOM elements
// const startScreen = document.getElementById("start-screen");
// const quizScreen = document.getElementById("quiz-screen");
// const resultScreen = document.getElementById("result-screen");
// const startBtn = document.getElementById("start-btn");
// const nextBtn = document.getElementById("next-btn");
// const restartBtn = document.getElementById("restart-btn");
// const questionText = document.getElementById("question-text");
// const optionsContainer = document.getElementById("options-container");
// const scoreText = document.getElementById("score-text");
// const timeLeftDisplay = document.getElementById("time-left");
// const progressBar = document.getElementById("progress-bar");

// // Load sound effects
// const correctSound = new Audio("https://www.soundjay.com/button/beep-07.wav");
// const incorrectSound = new Audio("https://www.soundjay.com/button/beep-10.wav");

// // Start Quiz
// startBtn.addEventListener("click", () => {
//     startScreen.classList.add("hidden");
//     quizScreen.classList.remove("hidden");
//     currentQuestionIndex = 0;
//     score = 0;
//     showQuestion();
// });

// // Show Question
// function showQuestion() {
//     clearInterval(timer);
//     timeLeft = 10;
//     timeLeftDisplay.textContent = timeLeft;
//     nextBtn.classList.add("hidden");

//     const question = questions[currentQuestionIndex];
//     questionText.textContent = question.question;
//     optionsContainer.innerHTML = "";

//     // Update progress bar
//     progressBar.style.width = ((currentQuestionIndex / questions.length) * 100) + "%";

//     question.options.forEach(option => {
//         const button = document.createElement("button");
//         button.textContent = option.text;
//         button.addEventListener("click", () => selectAnswer(option, button));
//         optionsContainer.appendChild(button);
//     });

//     // Start countdown timer
//     timer = setInterval(() => {
//         timeLeft--;
//         timeLeftDisplay.textContent = timeLeft;

//         if (timeLeft <= 0) {
//             clearInterval(timer);
//             autoSkipQuestion();
//         }
//     }, 1000);
// }

// // Select Answer
// function selectAnswer(option, button) {
//     clearInterval(timer);

//     if (option.isCorrect) {
//         score++;
//         button.classList.add("correct");
//         correctSound.play();
//     } else {
//         button.classList.add("incorrect");
//         incorrectSound.play();
//     }

//     nextBtn.classList.remove("hidden");
// }

// // Auto Skip Question if Time Runs Out
// function autoSkipQuestion() {
//     const buttons = optionsContainer.children;
//     for (let btn of buttons) {
//         if (questions[currentQuestionIndex].options.find(o => o.text === btn.textContent && o.isCorrect)) {
//             btn.classList.add("correct");
//         }
//     }
    
//     nextBtn.classList.remove("hidden");
// }

// // Next Question or Show Result
// nextBtn.addEventListener("click", () => {
//     currentQuestionIndex++;
//     if (currentQuestionIndex < questions.length) {
//         showQuestion();
//     } else {
//         showResult();
//     }
// });

// // Show Result
// function showResult() {
//     quizScreen.classList.add("hidden");
//     resultScreen.classList.remove("hidden");
//     scoreText.textContent = `Your Score: ${score} / ${questions.length}`;
//     progressBar.style.width = "100%";
// }

// // Restart Quiz
// restartBtn.addEventListener("click", () => {
//     resultScreen.classList.add("hidden");
//     startScreen.classList.remove("hidden");
// });
