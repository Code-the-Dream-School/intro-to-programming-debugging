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
//const maxNumberOfAttempts = 5; debug - change const to let
let maxNumberOfAttempts = 5;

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
  attempts = attempts + 1;

  hideAllMessages();
  // debug - include code to validate input
  
  if (isNaN(guess) || guess < 1 || guess > 99) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = 
      "Please enter a number between 1 and 99.";
    guessInput.value = '';
    return; 
  }

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  if (guess !== targetNumber) {
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      tooHighMessage.style.display = ''; // debug - change to the right message
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';
    //numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
    // debug - Display appropriate message for the guesses remaining.
    if (remainingAttempts === 0) {
      numberOfGuessesMessage.innerHTML = 
        `You guessed ${guess}. <br> Maximum attempts reached`;
    } else if (remainingAttempts === 1) {
      numberOfGuessesMessage.innerHTML = 
        `You guessed ${guess}. <br> 1 guess remaining`;
    } else {
      numberOfGuessesMessage.innerHTML = 
        `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
    }
  }
// debug - removed the extra equal sign
  if (attempts === maxNumberOfAttempts) {
    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  guessInput.value = '';

  resetButton.style.display = '';
}
// debug - changed <= to <  in for stt

function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}
// debug - function spelling mistake
function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  maxNumberOfAttempts = 5;
  attempts = 0 // debug - reset attempts

  // Enable the input and submit button
  submitButton.disabled = false; // debug - fixed spelling error
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
