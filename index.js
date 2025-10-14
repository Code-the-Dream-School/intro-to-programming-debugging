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
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function checkGuess() {
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);

  // If the input is not a number
  if (Number.isNaN(guess)) {
    // Show a simple hint in the numberOfGuessesMessage slot
    hideAllMessages();
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = 'Please enter a valid number between 1 and 99.';
    return;
  }

  // Count this as an attempt
  attempts = attempts + 1;

  hideAllMessages();

  // Correct guess
  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;
    resetButton.style.display = '';
    return;
  }

  // Incorrect guess: show hint whether too low or too high
  if (guess < targetNumber) {
    tooLowMessage.style.display = '';
  } else {
    tooHighMessage.style.display = '';
  }

  const remainingAttempts = maxNumberOfAttempts - attempts;

  numberOfGuessesMessage.style.display = '';
  numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;

  // If no attempts remain, disable input and show max-guesses message
  if (attempts >= maxNumberOfAttempts) {
    maxGuessesMessage.style.display = '';
    submitButton.disabled = true;
    guessInput.disabled = true;
    resetButton.style.display = '';
  } else {
    // Show reset button after first guess as a convenience
    resetButton.style.display = '';
  }

  guessInput.value = '';
}

function hideAllMessages() {
  // messages is an HTMLCollection; iterate with < length
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}
// Initialize or reset the game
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

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
