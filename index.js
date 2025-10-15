const guessInput = document.getElementById("guess");
const submitButton = document.getElementById("submit");
const resetButton = document.getElementById("reset");
const messages = document.getElementsByClassName("message");
const tooHighMessage = document.getElementById("too-high");
const tooLowMessage = document.getElementById("too-low");
const maxGuessesMessage = document.getElementById("max-guesses");
const numberOfGuessesMessage = document.getElementById("number-of-guesses");
const correctMessage = document.getElementById("correct");
const InvalidNumberMessage = document.getElementById("Invalid-number");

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
function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = "none";
  }
}

function checkGuess() {
  //Get value from guess input element
  const guess = parseInt(guessInput.value, 10);

  attempts = attempts + 1;
  hideAllMessages();
  //the user should not be able to submit a guessed number less than 1 or greater than 99.
  if (guess < 1 || guess > 99) {
    InvalidNumberMessage.style.display = "";
    submitButton.disabled = true;
    guessInput.disabled = true;
    resetButton.disabled = false;
  } else {
    if (guess == targetNumber) {
      /* == not "===" */
      numberOfGuessesMessage.style.display = "";
      numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

      correctMessage.style.display = "";

      submitButton.disabled = true;
      guessInput.disabled = false;
    }

    if (guess !== targetNumber) {
      if (guess < targetNumber) {
        tooLowMessage.style.display = "";
      } else {
        tooHighMessage.style.display = ""; /* tooHighMessagenot tooLowMessage */
      }

      const remainingAttempts = maxNumberOfAttempts - attempts;

      numberOfGuessesMessage.style.display = "";
      if (remainingAttempts == 1) {
        numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guess remaining`;
      } else {
        numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
      }
    }
    if (attempts == maxNumberOfAttempts) {
      /* == not "===" */
      maxGuessesMessage.style.display = "";
      submitButton.disabled = true;
      guessInput.disabled = true;
      resetButton.disabled = false;
    }
  }
  guessInput.value = "";
}

function setup() {
  // function and not funtion
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  attempts = 0;

  // Enable the input and submit button
  submitButton.disabled = false;
  guessInput.disabled = false;
  resetButton.disabled = false;
  hideAllMessages();
}

submitButton.addEventListener("click", checkGuess);
resetButton.addEventListener("click", setup);

setup();
