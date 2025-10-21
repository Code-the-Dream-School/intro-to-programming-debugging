/* Some of the coding  isnt well formmatted , I fixed some bugs but I would like to rearrange the code to make it more readable */

/*Button and input element references*/
const guessInput = document.getElementById("guess");
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
/*Message element references*/
/*Chnage 'message' to '.message' to select by class name as well as change it from getElementById to querySelectorAll*/
const messages = document.querySelectorAll('.message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');




let targetNumber = 0;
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
  hideAllMessages();
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);
  attempts = attempts + 1;

  // If guess is not a number, show a helpful message and return
  if (Number.isNaN(guess)) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = 'Please enter a valid number';
    // Do not consume an attempt for invalid input (optional); if you prefer to count, remove the next line
    attempts = Math.max(0, attempts - 1);
    return;
  }

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;
  } else {
    // Wrong guess: show hint
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      tooHighMessage.style.display = '';
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;

    if (attempts === maxNumberOfAttempts) {
      // Reached max attempts: disable controls and show max guesses message if desired
      submitButton.disabled = true;
      guessInput.disabled = true;
      maxGuessesMessage.style.display = '';
    }
  }

  guessInput.value = '';

  resetButton.style.display = '';
}

/* Had to commment out as there is no elementIndex ,incorrect loop condition
function hideAllMessages() {
  for (let elementIndex = 0; elementIndex <= messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}    */

/*Corrected hideAllMessages function using forEach loop*/
function hideAllMessages() {
  messages.forEach(m => (m.style.display = 'none'));
}


/*Function was missed spelled incorrectly
function setup()*/
function resetGame() {
  attempts = 0;
  // Get random number
  /* targetNumber = getRandomNumber(1, 100); change 100 to 51 to make it inclusive of 50 */
  targetNumber = getRandomNumber(1, 51);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts (attempts already set to 0 above)

  // Enable the input and submit button
  submitButton.disabled = false;
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
  // Ensure messages reflecting game end are hidden
  maxGuessesMessage.style.display = 'none';
  numberOfGuessesMessage.style.display = 'none';
  correctMessage.style.display = 'none';
  tooHighMessage.style.display = 'none';
  tooLowMessage.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
/* resetButton.addEventListener('click', setup); change to resetGame to match function name */
resetButton.addEventListener('click', resetGame);

// Initialize the game

/* setup();  Changed to resetGame() to match function name */
resetGame();

