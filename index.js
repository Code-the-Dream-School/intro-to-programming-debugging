// Number Guessing Game (1..99), 5 tries

// ---- DOM ----
const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');

const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

// ---- State ----
let targetNumber;
let attempts = 0;
const MAX_ATTEMPTS = 5;

// [min, max) -> integer
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function hideAllMessages() {
  // Use i < messages.length, not <=
  for (let i = 0; i < messages.length; i++) {
    messages[i].style.display = 'none';
  }
  // Also make sure both hint messages are hidden
  tooHighMessage.style.display = 'none';
  tooLowMessage.style.display = 'none';
}

function setDisabled(disabled) {
  submitButton.disabled = disabled;
  guessInput.disabled = disabled;
}

function pluralize(n, one, many) {
  return n === 1 ? one : many;
}

function checkGuess() {
  const raw = guessInput.value.trim();
  const guess = parseInt(raw, 10);

  // Hide old messages first
  hideAllMessages();

  // Validate (stretch goals): require 1..99
  if (Number.isNaN(guess)) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.textContent = 'Please enter a number.';
    return;
  }
  if (guess < 1) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.textContent = 'Guess must be at least 1.';
    return;
  }
  if (guess > 99) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.textContent = 'Guess must be at most 99.';
    return;
  }

  // Count only valid attempts
  attempts += 1;

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.textContent = `You made ${attempts} ${pluralize(attempts, 'guess', 'guesses')}`;
    correctMessage.style.display = '';
    setDisabled(true);
    resetButton.style.display = '';
  } else {
    // Show hint (fix: use tooHigh for high, tooLow for low)
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      tooHighMessage.style.display = '';
    }

    const remaining = MAX_ATTEMPTS - attempts;
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remaining} ${pluralize(remaining, 'guess', 'guesses')} remaining`;

    // End when out of tries
    if (remaining === 0) {
      maxGuessesMessage.style.display = '';
      setDisabled(true);
      resetButton.style.display = '';
    }
  }

  // Clear for next entry
  guessInput.value = '';
  guessInput.focus();
}

function setup() {
  // New target in [1, 100) => 1..99
  targetNumber = getRandomNumber(1, 100);
  console.log('Target number:', targetNumber);

  // Reset attempts (fix: don't touch MAX_ATTEMPTS)
  attempts = 0;

  // Enable form, hide messages, hide reset
  setDisabled(false);
  hideAllMessages();
  resetButton.style.display = 'none';

  // Clear and focus input
  guessInput.value = '';
  guessInput.focus();
}

// ---- Events ----
submitButton.addEventListener('click', checkGuess);

guessInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    checkGuess();
  }
});

resetButton.addEventListener('click', setup);

// ---- Init ----
setup();
