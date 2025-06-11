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
let attempts;
const maxNumberOfAttempts = 5;

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function checkGuess() {
  const guess = parseInt(guessInput.value, 10);
  if (isNaN(guess)) return;

  attempts++;

  hideAllMessages();

  const remainingAttempts = maxNumberOfAttempts - attempts;

  numberOfGuessesMessage.style.display = "";
  numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;

  if (guess === targetNumber) {
    correctMessage.style.display = "";
    guessInput.disabled = true;
    submitButton.disabled = true;
  } else if (guess < targetNumber) {
    tooLowMessage.style.display = "";
  } else {
    tooHighMessage.style.display = "";
  }

  if (attempts === maxNumberOfAttempts && guess !== targetNumber) {
    maxGuessesMessage.style.display = "";
    guessInput.disabled = true;
    submitButton.disabled = true;
  }

  guessInput.value = "";
  resetButton.style.display = "";
}

function hideAllMessages() {
  for (let i = 0; i < messages.length; i++) {
    messages[i].style.display = "none";
  }
}

function setup() {
  targetNumber = getRandomNumber(1, 100);
  console.log(`Target number: ${targetNumber}`);
  attempts = 0;

  guessInput.disabled = false;
  submitButton.disabled = false;
  guessInput.value = "";

  hideAllMessages();
  resetButton.style.display = "none";
}

submitButton.addEventListener("click", checkGuess);
resetButton.addEventListener("click", setup);

setup();
