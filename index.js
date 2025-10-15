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

function hideAllMessages() {
  // HTMLCollection -> iterate with index < length
  for (let i = 0; i < messages.length; i++) {
    messages[i].style.display = 'none';
  }
}

function checkGuess() {
  // parseInt may return NaN if input is empty or invalid
  const guess = parseInt(guessInput.value, 10);

  // ignore invalid input
  if (Number.isNaN(guess)) {
    hideAllMessages();
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.textContent = 'Please enter a valid number between 1 and 99.';
    resetButton.style.display = '';
    return;
  }

  // increment attempts for a valid submitted guess
  attempts = attempts + 1;

  hideAllMessages();

  // If guessed correctly
  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> You made ${attempts} ${attempts === 1 ? 'guess' : 'guesses'}.`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;

    resetButton.style.display = '';
    return;
  }

  // Not correct — tell high or low
  if (guess < targetNumber) {
    tooLowMessage.style.display = '';
  } else {
    tooHighMessage.style.display = '';
  }

  const remainingAttempts = maxNumberOfAttempts - attempts;

  numberOfGuessesMessage.style.display = '';
  numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} ${remainingAttempts === 1 ? 'guess' : 'guesses'} remaining`;

  // If used all attempts, disable input and show final state
  if (attempts === maxNumberOfAttempts) {
    // Show 0 guesses remaining explicitly per requirements
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> 0 guesses remaining`;
    submitButton.disabled = true;
    guessInput.disabled = true;

    // Optionally show the "max guesses reached" message
    maxGuessesMessage.style.display = '';
  }

  // clear the input for the next round (UX)
  guessInput.value = '';

  // Always make reset available after at least one guess
  resetButton.style.display = '';
}

function setup() {
  // Get random number between 1 and 99
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  attempts = 0;

  // Enable the input and submit button
  submitButton.disabled = false;
  guessInput.disabled = false;
  guessInput.value = '';

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

// initialize
setup();
