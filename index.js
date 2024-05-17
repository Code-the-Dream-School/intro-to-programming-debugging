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

// resetButton.style.display = 'none'; NO NEED??

function checkGuess() {

  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);
  attempts = attempts + 1;

  // Calculate the attempts
  const remainingAttempts = maxNumberOfAttempts - attempts;

  // Display reamining attempts
  numberOfGuessesMessage.style.display = '';
  numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;

 
  if (guess < targetNumber) {  
      tooLowMessage.style.display = '';
      tooLowMessage.innerHTML = "You guessed too low. Try again.";
      tooHighMessage.textContent = '';
      correctMessage.textContent = '';
  } else if (guess > targetNumber) {
      tooHighMessage.style.display = '';
      tooHighMessage.innerHTML = "You guessed too high. Try again.";
      tooLowMessage.textContent = '';
      correctMessage.textContent = '';
  } else if (guess === targetNumber) {
      correctMessage.style.display = '';
      correctMessage.innerHTML = "Congratulations, You guessed correctly! <br> Would you like to play again?";
      tooHighMessage.textContent = '';
      tooLowMessage.textContent = '';
      submitButton.disabled = true; 
      guessInput.disabled = true;
      resetButton.style.display = '';
    }

  if (attempts === maxNumberOfAttempts) {
    maxGuessesMessage.style.display = '';
    maxGuessesMessage.innerHTML = 'You reached the max <br> number of guesses';
;
    submitButton.disabled = true;
    guessInput.disabled = true;
    resetButton.style.display = '';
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

  maxNumberOfAttempts = 5;

  // Enable the input and submit button
  submitButton.disabled = false;
  guessInput.disabled = false;

  // If reset button clicked, hideAllMessages and dont display reset button
  hideAllMessages();
  resetButton.style.display = 'none';
  guessInput.value = '';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();