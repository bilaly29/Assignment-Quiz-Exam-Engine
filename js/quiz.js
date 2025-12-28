const startBtn = document.getElementById("startBtn");
const usernameInput = document.getElementById("username"); 

if (startBtn) {
    startBtn.addEventListener("click", function () {
        const username = usernameInput.value.trim();

        if (username === "") {
            alert("Please enter your name before starting the quiz.");
            return;
        }

        localStorage.setItem("quizUser", username);
        window.location.href = "quiz.html";
    });
}


const welcomeText = document.getElementById("welcomeText");

if (welcomeText) {
    const storedUser = localStorage.getItem("quizUser"); // checks entered username then displays text
    welcomeText.textContent = "Welcome, " + storedUser;
}


let currentQuestionIndex = 0;
let selectedOptionIndex = null;


let userAnswers = [];


const timerDisplay = document.getElementById("timer");
let totalTime = 5 * 60;
let timerInterval;
let quizEnded = false;


const questionText = document.getElementById("questionText");
const optionsBox = document.getElementById("optionsBox");
const nextBtn = document.getElementById("nextBtn");


function loadQuestion() {
    optionsBox.innerHTML = "";

    const currentQuestion = questions[currentQuestionIndex];

    
    questionText.textContent = (currentQuestionIndex + 1) + ") " + currentQuestion.question;

    currentQuestion.options.forEach(function (option, index) {
        const optionBtn = document.createElement("button");
        optionBtn.textContent = option;
        optionBtn.classList.add("optionBtn");

        optionBtn.addEventListener("click", function () {
            const allOptions = document.querySelectorAll(".optionBtn");
            allOptions.forEach(btn => btn.classList.remove("selected"));

            optionBtn.classList.add("selected");
            selectedOptionIndex = index;
        });

        optionsBox.appendChild(optionBtn);
    });
}


function startTimer() {
    timerInterval = setInterval(function () {
        if (quizEnded) {
            clearInterval(timerInterval);
            return;
        }

        let minutes = Math.floor(totalTime / 60);
        let seconds = totalTime % 60;

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        timerDisplay.textContent = minutes + ":" + seconds;
        totalTime--;

        if (totalTime < 0) {
            clearInterval(timerInterval);
            endQuiz();
        }
    }, 1000);
}


if (nextBtn) {
    nextBtn.addEventListener("click", function () {
        if (selectedOptionIndex === null) {
            alert("Please select an option before continuing.");
            return;
        }

        
        userAnswers[currentQuestionIndex] = selectedOptionIndex;

        currentQuestionIndex++;
        selectedOptionIndex = null;

        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            endQuiz();
        }
    });
}


function calculateScore() {
    let score = 0;

    for (let i = 0; i < questions.length; i++) {
        if (userAnswers[i] === questions[i].correctAnswer) {
            score++;
        }
    }

    return score;
}


function endQuiz() {
    quizEnded = true;

    const finalScore = calculateScore();

    localStorage.setItem("quizScore", finalScore);
    localStorage.setItem("totalQuestions", questions.length);

    alert("Quiz finished! Your score has been saved.");
    window.location.href = "result.html";
}


if (questionText) {
    loadQuestion();
    startTimer();
}
