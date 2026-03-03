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

  //Strech goal: check if the given input is between 1 and 99
  if (isNaN(guess) || guess < 1 || guess > 99) {
    alert("Please enter a number between 1 and 99.");
    guessInput.value = ''; // Clear the invalid input
    return; // Exit the function early
  }

  attempts = attempts + 1;
  hideAllMessages();

  if (guess === targetNumber) {
    //Stretch goal: "guess" for singular and "guesses" for plural

    const numberOfGuess = attempts === 1 ? 'guess' : 'guesses';
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} ${numberOfGuess} remaining`;
    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;
  } else {
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      // bug fix3: change from else if to else
      tooHighMessage.style.display = '';
    }// bug fix5:  fixed the message to show the correct number of remaining attempts.

    const remainingAttempts = maxNumberOfAttempts - attempts;
    const guessSingular = remainingAttempts === 1 ? 'guess' : 'guesses'; //for singular 

    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} ${guessSingular} remaining`;
  }
  // bug fix1: change from ==== to ===

  if (attempts === maxNumberOfAttempts) {
    // bug fix6: change from maxNumberOfAttempts after first attempt to maxNumberOfAttempts after the last attempt.
    maxGuessesMessage.style.display = '';
    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  guessInput.value = '';
  resetButton.style.display = '';
}

function hideAllMessages() {
  // bug fix4: change from (elementIndex <= messages.length) to (elementIndex < messages.length) as it causes an error when it tries to access an element that doesn't exist.
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}

// bug fix2: change from funtion to function
function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  attempts = 0;
  // bug fix7: reset the number of attempts

  // Enable the input and submit button
  submitButton.disabled = false;
  guessInput.disabled = false;// bug fix8: change from disabeld to disabled
  guessInput.value = ''; // bug fix9: clear input value on reset

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
