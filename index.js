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

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function hideAllMessages() {
  for (
    let elementIndex = 0;
    elementIndex < messages.length;
    elementIndex += 1
  ) {
    messages[elementIndex].style.display = "none";
  }
}

function disableGame() {
  submitButton.disabled = true;
  guessInput.disabled = true;
}

function checkGuess() {
  const guess = parseInt(guessInput.value, 10);

  hideAllMessages();

  if (Number.isNaN(guess) || guess < 1 || guess > 99) {
    numberOfGuessesMessage.style.display = "";
    numberOfGuessesMessage.textContent = "Please enter a number from 1 to 99.";
    return;
  }

  attempts += 1;
  const remainingAttempts = maxNumberOfAttempts - attempts;
  const guessWord = remainingAttempts === 1 ? "guess" : "guesses";

  numberOfGuessesMessage.style.display = "";
  numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} ${guessWord} remaining`;

  if (guess === targetNumber) {
    correctMessage.style.display = "";
    disableGame();
  } else if (guess < targetNumber) {
    tooLowMessage.style.display = "";
  } else {
    tooHighMessage.style.display = "";
  }

  if (guess !== targetNumber && attempts === maxNumberOfAttempts) {
    maxGuessesMessage.style.display = "";
    maxGuessesMessage.textContent = "0 guesses remaining";
    disableGame();
  }

  guessInput.value = "";
  resetButton.style.display = "";
}

function setup() {
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  attempts = 0;

  submitButton.disabled = false;
  guessInput.disabled = false;
  guessInput.value = "";

  hideAllMessages();
  resetButton.style.display = "none";
}

submitButton.addEventListener("click", checkGuess);
resetButton.addEventListener("click", setup);

setup();
