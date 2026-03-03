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
  if (guess < 1 || guess > 99 || isNaN(guess)) {
    alert('Please enter a number between 1 and 99');
    guessInput.value = '';
    return;
  }

  attempts++;
  const remainingAttempts = maxNumberOfAttempts - attempts;

  hideAllMessages();

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed it in ${attempts} guess${attempts === 1 ? '' : 'es'}!`;
    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;

    resetButton.style.display = '';
} else {
  
  if (attempts === maxNumberOfAttempts) {
    submitButton.disabled = true;
    guessInput.disabled = true;
    maxGuessesMessage.style.display = '';
    maxGuessesMessage.innerHTML = '0 guesses remaining!';
  
  resetButton.style.display = '';
} else {
  if (guess < targetNumber) {
    tooLowMessage.style.display = '';
  }else {
    tooHighMessage.style.display = '';
  }
  
  numberOfGuessesMessage.style.display = '';
  numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guess${remainingAttempts === 1 ? '' : 'es'} remaining!`;
  }
}
 guessInput.value = '';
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
}
function hideAllMessages() {
  for (let i = 0; i < messages.length; i++) {
    messages[i].style.display = 'none';
  }
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
