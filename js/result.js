const resultUser = document.getElementById("resultUser");
const scoreText = document.getElementById("scoreText");
const percentageText = document.getElementById("percentageText");
const restartBtn = document.getElementById("restartBtn");


const username = localStorage.getItem("quizUser");
const score = localStorage.getItem("quizScore");
const total = localStorage.getItem("totalQuestions");


resultUser.textContent = "Well done, " + username + "!";
scoreText.textContent = "Your Score: " + score + " / " + total;

const percentage = Math.round((score / total) * 100);
percentageText.textContent = "Percentage: " + percentage + "%";


restartBtn.addEventListener("click", function () {
    window.location.href = "index.html";
});
