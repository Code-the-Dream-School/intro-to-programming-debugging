const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

let targetNumber;
let attempts = 0;
const maxNumberOfAttempts = 5;

// Returns a random number from min (inclusive) to max (exclusive)
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function checkGuess() {
  const guess = parseInt(guessInput.value, 10);
  attempts += 1;

  hideAllMessages();

  // BUG FIX #9: handle invalid input (non-numbers)
  if (isNaN(guess)) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `Please enter a valid number.`;
    attempts -= 1; // don't count invalid input as attempt
    return;
  }

  // BUG FIX #10: enforce guess range 1–99
  if (guess < 1 || guess > 99) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `Guess must be between 1 and 99.`;
    attempts -= 1; // don't count out-of-range as attempt
    return;
  }

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';
    submitButton.disabled = true;
    guessInput.disabled = true;
  } else {
    // BUG FIX #2: wrong message shown for high guess
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      tooHighMessage.style.display = '';
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';

    // BUG FIX #11: use singular/plural correctly
    const guessWord = remainingAttempts === 1 ? 'guess' : 'guesses';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} ${guessWord} remaining`;

    // BUG FIX #8: show maxGuessesMessage when attempts are used up
    if (remainingAttempts === 0) {
      maxGuessesMessage.style.display = '';
      submitButton.disabled = true;
      guessInput.disabled = true;
    }
  }

  guessInput.value = '';
  resetButton.style.display = '';
}

function hideAllMessages() {
  // BUG FIX #6: correct loop boundary (<= → <)
  for (let i = 0; i < messages.length; i++) {
    messages[i].style.display = 'none';
  }
}

// BUG FIX #3: typo in "function"
function setup() {
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  attempts = 0; // BUG FIX #4: reset attempts

  // BUG FIX #5: typo in "disabled"
  submitButton.disabled = false;
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
