const game = {
    playerScore: 0,
    computerScore: 0,
    round: 0,
    maxRounds: 3,
    isGameOver: false
};

const rollBtn = document.getElementById('btn-roll');
const resetBtn = document.getElementById('btn-reset');
const statusDisplay = document.getElementById('game-status');

rollBtn.addEventListener('click', playRound);
resetBtn.addEventListener('click', resetGame);

function playRound() {
    if (game.isGameOver) return;

    const pDie1 = Math.floor(Math.random() * 6) + 1;
    const pDie2 = Math.floor(Math.random() * 6) + 1;
    const cDie1 = Math.floor(Math.random() * 6) + 1;
    const cDie2 = Math.floor(Math.random() * 6) + 1;

    const pRoundScore = calculateScore(pDie1, pDie2);
    const cRoundScore = calculateScore(cDie1, cDie2);

    game.playerScore += pRoundScore;
    game.computerScore += cRoundScore;
    game.round++;

    updateUI(pDie1, pDie2, cDie1, cDie2, pRoundScore, cRoundScore);

    if (game.round === game.maxRounds) {
        endGame();
    }
}

function calculateScore(d1, d2) {
    if (d1 === 1 || d2 === 1) {
        return 0;
    } else if (d1 === d2) {
        return (d1 + d2) * 2;
    } else {
        return d1 + d2;
    }
}

function updateUI(p1, p2, c1, c2, pScore, cScore) {

    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.classList.add('fade-animation');
        setTimeout(() => img.classList.remove('fade-animation'), 200);
    });

    document.getElementById('p-die-1').src = `./images/dice-${p1}.png`;
    document.getElementById('p-die-2').src = `./images/dice-${p2}.png`;
    document.getElementById('c-die-1').src = `./images/dice-${c1}.png`;
    document.getElementById('c-die-2').src = `./images/dice-${c2}.png`;

    document.getElementById('p-round-score').textContent = pScore;
    document.getElementById('p-total-score').textContent = game.playerScore;
    document.getElementById('c-round-score').textContent = cScore;
    document.getElementById('c-total-score').textContent = game.computerScore;

    statusDisplay.textContent = `Rolls Left: ${game.maxRounds - game.round}`;
}

function endGame() {
    game.isGameOver = true;
    rollBtn.disabled = true;
    resetBtn.disabled = false;

    let message = "";
    if (game.playerScore > game.computerScore) {
        message = "You Win!";
    } else if (game.computerScore > game.playerScore) {
        message = "Computer Wins!";
    } else {
        message = "It's a Tie!";
    }
    
    statusDisplay.textContent = `Game Over: ${message}`;
}

function resetGame() {

    game.playerScore = 0;
    game.computerScore = 0;
    game.round = 0;
    game.isGameOver = false;

    rollBtn.disabled = false;
    resetBtn.disabled = true;
    statusDisplay.textContent = "Rolls Left: 3";
    
    document.getElementById('p-round-score').textContent = "0";
    document.getElementById('p-total-score').textContent = "0";
    document.getElementById('c-round-score').textContent = "0";
    document.getElementById('c-total-score').textContent = "0";
}