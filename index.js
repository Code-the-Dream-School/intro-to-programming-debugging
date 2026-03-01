// =======================
// DOM ELEMENT SELECTION
// =======================
// Grab elements from the HTML so we can interact with them

const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');

// All message elements (used to hide/show messages together)
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

// =======================
// GAME STATE VARIABLES
// =======================

let targetNumber;
let attempts = 0;
const maxNumberOfAttempts = 5;

// Returns a random number from min (inclusive) to max (exclusive)
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11

// =======================
// RANDOM NUMBER FUNCTION
// =======================

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}


// =======================
// CHECK GUESS FUNCTION
// =======================
function checkGuess() {
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);

  if (guess < 1 || guess > 99) {
    return;
  }

  attempts = attempts + 1;
  hideAllMessages();

// =======================
// IF GUESS IS CORRECT
// =======================

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;
  }

// =======================
// IF GUESS IS WRONG
// =======================
  if (guess !== targetNumber) {
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      tooHighMessage.style.display = '';
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
  }

// ================================
// IF USER USER RUNS OUT OF GUESSES
// ================================

  if (attempts === maxNumberOfAttempts) {
    maxGuessesMessage.style.display='';
    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  guessInput.value = '';

  resetButton.style.display = '';
}

// ===========================
// HIDE ALL MESSAGES FUNCTION
// ===========================
function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}

// =======================
// SETUP/RESET FUNCTION
// =======================

function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  attempts = 0;

  // Enable the input and submit button
  submitButton.disabled = false;
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

// =======================
// EVENT LISTENERS
// =======================

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
