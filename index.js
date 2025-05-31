const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');

const userGuessDisplay = document.getElementById('userGuess');
const triesLeftDisplay = document.getElementById('triesLeft');
const feedback = document.getElementById('feedback');

let targetNumber;
let attempts;
const maxAttempts = 5;

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function setup() {
  targetNumber = getRandomNumber(1, 99);
  attempts = 0;

  guessInput.disabled = false;
  submitButton.disabled = false;
  guessInput.value = '';
  userGuessDisplay.textContent = '-';
  triesLeftDisplay.textContent = maxAttempts;
  feedback.textContent = '';
  feedback.className = 'message';

  resetButton.style.display = 'none';

  console.log(`Game started — target number is: ${targetNumber}`);
}

function checkGuess(event) {
  event.preventDefault();
  const guess = parseInt(guessInput.value, 10);

  if (isNaN(guess) || guess < 1 || guess > 99) {
    alert('Please enter a number between 1 and 99.');
    guessInput.value = '';
    return;
  }

  attempts++;
  const guessesLeft = maxAttempts - attempts;

  userGuessDisplay.textContent = guess;
  triesLeftDisplay.textContent = guessesLeft;

  if (guess === targetNumber) {
    feedback.textContent = "🎉 Guessed correctly!";
    feedback.className = 'message success';
    guessInput.disabled = true;
    submitButton.disabled = true;
    resetButton.style.display = '';
  } else if (attempts >= maxAttempts) {
    feedback.innerHTML = `❌ 0 guesses remaining. The number was ${targetNumber}.`;
    feedback.className = 'message error';
    guessInput.disabled = true;
    submitButton.disabled = true;
    resetButton.style.display = '';
  } else {
    feedback.textContent = guess < targetNumber ? "Too low!" : "Too high!";
    feedback.className = 'message hint';
    resetButton.style.display = '';
  }

  guessInput.value = '';
  guessInput.focus();

  console.log("User guessed:", guess);
  console.log("Target number is:", targetNumber);
  console.log("Attempts so far:", attempts);
}

document.getElementById('guessForm').addEventListener('submit', checkGuess);
resetButton.addEventListener('click', setup);

setup();
