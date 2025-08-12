let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let timeLeft = 30;
let timerId;

function startTimer() {
  timerId = setInterval(() => {
    timeLeft--;
    document.getElementById('timer').textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerId);
      disableGame();
      display("⏳ Time's up! Number was " + randomNumber);
    }
  }, 1000);
}

function guessing() {
  const input = document.getElementById('guessInput');
  const guess = parseInt(input.value);

  if (isNaN(guess) || guess < 1 || guess > 100) {
    display("⚠️ Enter a number between 1 and 100.");
    return;
  }

  attempts++;
  document.getElementById('attemptCount').textContent = attempts;

  if (guess === randomNumber) {
    clearInterval(timerId);
    disableGame();
    display("🎉 Correct! It took " + attempts + " attempts.");
  } else if (guess < randomNumber) {
    display("📉 Too low!");
  } else {
    display("📈 Too high!");
  }
}

function display(msg) {
  const msgEl = document.getElementById('msg');
  msgEl.textContent = msg;
  msgEl.classList.add('show');
}

function resetGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  timeLeft = 30;

  clearInterval(timerId);
  startTimer();

  document.getElementById('guessInput').value = '';
  document.getElementById('guessInput').disabled = false;
  document.getElementById('btn').disabled = false;
  document.getElementById('attemptCount').textContent = attempts;
  document.getElementById('timer').textContent = timeLeft;
  document.getElementById('msg').textContent = '';
  document.getElementById('msg').classList.remove('show');
  document.getElementById('guessInput').focus();
}

function disableGame() {
  document.getElementById('btn').disabled = true;
  document.getElementById('guessInput').disabled = true;
}

startTimer();
