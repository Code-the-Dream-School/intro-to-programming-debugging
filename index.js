const guessInput = document.getElementById("guess"); // Number input
const submitButton = document.getElementById("submit"); // Submit guess button
const resetButton = document.getElementById("reset"); // Reset button
const messages = document.getElementsByClassName("message");
const tooHighMessage = document.getElementById("too-high"); // Response if guess too high
const tooLowMessage = document.getElementById("too-low"); // Response if guess too low
const maxGuessesMessage = document.getElementById("max-guesses"); // Message after max guesses
const numberOfGuessesMessage = document.getElementById("number-of-guesses"); // How many attempts left
const correctMessage = document.getElementById("correct"); // Message for correct guess

let targetNumber;
let attempts = 0;
const maxNumberOfAttempts = 5;

// Returns a random number from min (inclusive) to max (inclusive)
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function checkGuess() {
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);

  // Validate input
  if (isNaN(guess) || guess < 1 || guess > 99) {
    alert("Please enter a number between 1 and 99.");
    guessInput.value = "";
    return;
  }

  attempts++;

  hideAllMessages();

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = "";

    let word;
    if (attempts === 1) {
      word = "guess";
    } else {
      word = "guesses";
    }

    numberOfGuessesMessage.innerHTML = `You made ${attempts} ${word}.`;
    correctMessage.style.display = "";

    submitButton.disabled = true;
    guessInput.disabled = true;
  } else {
    if (guess < targetNumber) {
      tooLowMessage.style.display = "";
    } else {
      tooHighMessage.style.display = "";
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = "";
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} ${
      remainingAttempts === 1 ? "guess" : "guesses"
    } remaining`;

    if (attempts === maxNumberOfAttempts) {
      hideAllMessages();
      maxGuessesMessage.style.display = "";
      numberOfGuessesMessage.style.display = "";
      numberOfGuessesMessage.innerHTML = `0 guesses remaining.`;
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

  // Reset number of attempts
  attempts = 0;

  // Enable the input and submit button
  submitButton.disabled = false;
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = "none";
  guessInput.value = "";
}

submitButton.addEventListener("click", checkGuess);
resetButton.addEventListener("click", setup);

setup();
