

let score = 0;
let timeLeft = 10;
let timerInterval;

window.addEventListener('DOMContentLoaded', () => {
    const scoreSpan = document.getElementById('score');
    const timerP = document.getElementById('timer');
    const clickBtn = document.getElementById('clickBtn');
    const startBtn = document.getElementById('startBtn');
    const divd = document.getElementById('clickmj');
    function startGame() {
        score = 0;
        timeLeft = 5;
        scoreSpan.textContent = score;
        timerP.textContent = "Temps restant : 5s";
        clickBtn.disabled = false;
        clickBtn.textContent = "Clique-moi !";
        startBtn.disabled = true;

        timerInterval = setInterval(() => {
            timeLeft--;
            timerP.textContent = "Temps restant : " + timeLeft + "s";
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                clickBtn.disabled = true;
                clickBtn.textContent = "Terminé !";
                startBtn.disabled = false;
            }
        }, 1000);
    }

    function incrementScore() {
        score++;
        scoreSpan.textContent = score;
let divplanete = document.createElement("div");
divplanete.classList.add("imgplanete");
divplanete.innerHTML="<img src='./planete/p4.png'>";
        divd.appendChild(divplanete);
    divplanete.style.top = Math.round(Math.random()*80)+'%';
    divplanete.style.left = Math.round(Math.random()*80)+'%';

    }

    clickBtn.addEventListener('click', incrementScore);
    startBtn.addEventListener('click', startGame);
});


