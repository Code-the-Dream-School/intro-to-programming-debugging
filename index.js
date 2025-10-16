// ===== DOM refs =====
const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');

const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

// ===== Game state =====
let targetNumber;
let attempts = 0;
const maxNumberOfAttempts = 5;

// Returns a random number from min (inclusive) to max (exclusive)
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Hide all message elements
function hideAllMessages() {
  
  for (let i = 0; i < messages.length; i++) {
    messages[i].style.display = 'none';
  }
}

// Initialize/reset the game
function setup() {
  // Get random number 1..99
  targetNumber = getRandomNumber(1, 100);
  console.clear();
  console.log(`target number: ${targetNumber}`);

  // Reset attempts (were resetting maxNumberOfAttempts incorrectly before.)
  attempts = 0;

  // Enable inputs (corrected "disabeld" -> "disabled")
  submitButton.disabled = false;
  guessInput.disabled = false;
  guessInput.value = '';
  guessInput.focus();

  // UI: hide messages and reset button
  hideAllMessages();
  resetButton.style.display = 'none';
  numberOfGuessesMessage.innerHTML = '';
}

// Handle a guess
function checkGuess() {
  // Get value from input (number)
  const guess = parseInt(guessInput.value, 10);

  // Stretch: validate bounds and NaN 
  if (Number.isNaN(guess)) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `Please enter a valid number.`;
    return;
  }
  if (guess < 1 || guess > 99) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `Enter a number between 1 and 99.`;
    return;
  }

  // Count attempt
  attempts = attempts + 1;

  // Always start by hiding all messages, then show what applies
  hideAllMessages();

  // Show the “reset” button after the first interaction
  resetButton.style.display = '';

  // Correct guess
  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    const madePlural = attempts === 1 ? 'guess' : 'guesses';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} ${madePlural}`;

    correctMessage.style.display = '';

    // Disable further input
    submitButton.disabled = true;
    guessInput.disabled = true;
    guessInput.value = '';
    return;
  }

  // Wrong guess: show low/high message
  if (guess < targetNumber) {
    tooLowMessage.style.display = '';
    tooHighMessage.style.display = 'none';
  } else {
    tooHighMessage.style.display = '';
    tooLowMessage.style.display = 'none';
  }

  // Remaining tries
  const remainingAttempts = maxNumberOfAttempts - attempts;
  const plural = remainingAttempts === 1 ? 'guess' : 'guesses';
  numberOfGuessesMessage.style.display = '';
  numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} ${plural} remaining`;

  // If out of tries, lock controls and show max message
  if (attempts === maxNumberOfAttempts) { // corrected ==== -> ===
    submitButton.disabled = true;
    guessInput.disabled = true;
    maxGuessesMessage.style.display = '';
  }

  // Clear input for next try
  guessInput.value = '';
  guessInput.focus();
}

// Events
submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

// Boot
setup();

