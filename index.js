const guessInput = document.getElementById("guess");
const submitButton = document.getElementById("submit");
const resetButton = document.getElementById("reset");
const messages = document.getElementsByClassName("message");

const tooHighMessage = document.getElementById("too-high");
const tooLowMessage = document.getElementById("too-low");
const maxGuessesMessage = document.getElementById("max-guesses");
const numberOfGuessesMessage = document.getElementById("number-of-guesses");
const correctMessage = document.getElementById("correct");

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

  hideAllMessages();

  if (isNaN(guess)) {
    numberOfGuessesMessage.style.display = "";
    numberOfGuessesMessage.innerHTML = "Please enter a valid number.";
    return;
  }

  attempts++;
  // numberOfGuessesMessage.style.display = '';
  // numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;
  if (guess === targetNumber) {
    correctMessage.style.display = "";
    submitButton.disabled = true;
    guessInput.disabled = true;
    resetButton.disabled = false;
  } else {
    if (guess < targetNumber) {
      tooLowMessage.style.display = "";

      resetButton.disabled = false;
    } else {
      tooHighMessage.style.display = "";

      resetButton.disabled = false;
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = "";
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining.`;
  }

  if (guess !== targetNumber) {
    if (attempts === maxNumberOfAttempts) {
      maxGuessesMessage.style.display = "";
      submitButton.disabled = true;
      guessInput.disabled = true;
    }
  }

  guessInput.value = "";

  resetButton.style.display = "";
}

function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = "none";
  }
}

function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 99);
  console.log(`target number: ${targetNumber}`);
  attempts = 0;

  // Reset number of attempts
  // maxNumberOfAttempts = 5;

  // Enable the input and submit button
  submitButton.disabled = false;
  guessInput.disabled = false;
  guessInput.value = "";

  hideAllMessages();
  resetButton.style.display = "none";
}

submitButton.addEventListener("click", checkGuess);
resetButton.addEventListener("click", setup);

setup();
