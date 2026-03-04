const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');

//event listener to validate input data
guessInput.addEventListener("input", () => {
  const value = guessInput.valueAsNumber;

  submitButton.disabled =
    isNaN(value) || value < 1 || value > 99;
});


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

  attempts = attempts + 1;

  hideAllMessages();

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;
  } else {
    //was 2 if instead if/else
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      //wrong message was displayed - tooLowMessage
      tooHighMessage.style.display = '';
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;
  
  //additing of output with quontity of remain guesses
  numberOfGuessesMessage.style.display = '';

  if (remainingAttempts === 1) {
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> 1 guess left`;
  } else {
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
  }
}
// was additional '=' in row below
  if (attempts === maxNumberOfAttempts) {
    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  guessInput.value = '';

  resetButton.style.display = '';
}
//<= massages.length can give result undefined
function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}
//misspelling in "function"
function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  // Does not valid out of this function on global level: const maxNumberOfAttempts = 0; we need attempts
  attempts = 0;

  // Enable the input and submit button
  // we need to turn off submitButton before input check
  submitButton.disabled = true;
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
