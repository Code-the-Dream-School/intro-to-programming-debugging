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

guessInput.addEventListener("input", () => {
  if (guessInput.value > 99) guessInput.value = 99;
  if (guessInput.value < 1) guessInput.value = 1;
});

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function checkGuess() {
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);
  attempts++;

  hideAllMessages();

  if (guess === targetNumber) {
    correctMessage.style.display = 'block';
    numberOfGuessesMessage.style.display = 'block';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;
    submitButton.disabled = true;
    guessInput.disabled = true;
    resetButton.style.display = 'block'
    return;
  } else if (guess < targetNumber) {
      tooLowMessage.style.display = 'block';
  } else {
    tooHighMessage.style.display = 'block';
  }
  
  const remainingAttempts = maxNumberOfAttempts - attempts;
  const word = remainingAttempts === 1 ? "guess" : "guesses";

  numberOfGuessesMessage.style.display = 'block';
  numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} ${word} remaining`;
  

if (attempts === maxNumberOfAttempts) {
    submitButton.disabled = true;
    guessInput.style.display = 'none';
    resetButton.style.display = 'block';
    return;
  }
}

function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}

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
  guessInput.style.display = '';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
