// Generate random number between 1–99
let randomNumber = Math.floor(Math.random() * 99) + 1;
console.log("Target Number:", randomNumber);

let guessesRemaining = 5;

// Select elements
const form = document.getElementById("guess-form");
const input = document.getElementById("guess-input");
const previousGuess = document.getElementById("previous-guess");
const guessesLeft = document.getElementById("guesses-remaining");
const resultMessage = document.getElementById("result-message");
const resetButton = document.getElementById("reset-btn");

// Hide messages at start
previousGuess.classList.add("hidden");
guessesLeft.classList.add("hidden");
resultMessage.classList.add("hidden");
resetButton.classList.add("hidden");

// Handle form submission
form.addEventListener("submit", function (event) {
  event.preventDefault();

  let guess = Number(input.value);

  // Validate input
  if (guess < 1 || guess > 99 || isNaN(guess)) {
    alert("Please enter a number between 1 and 99.");
    return;
  }

  guessesRemaining--;

  // Show messages
  previousGuess.classList.remove("hidden");
  guessesLeft.classList.remove("hidden");
  resultMessage.classList.remove("hidden");
  resetButton.classList.remove("hidden");

  previousGuess.textContent = `You guessed: ${guess}`;

  // Proper grammar
  if (guessesRemaining === 1) {
    guessesLeft.textContent = "1 guess remaining";
  } else {
    guessesLeft.textContent = `${guessesRemaining} guesses remaining`;
  }

  // Compare guess
  if (guess < randomNumber) {
    resultMessage.textContent = "Too low";
  } else if (guess > randomNumber) {
    resultMessage.textContent = "Too high";
  } else {
    resultMessage.textContent = "Guessed correctly!";
    endGame();
    return;
  }

  // If out of guesses //
  if (guessesRemaining === 0) {
    resultMessage.textContent = "Game Over!";
    endGame();
  }

  input.value = "";
});

// Reset game
resetButton.addEventListener("click", function () {
  randomNumber = Math.floor(Math.random() * 99) + 1;
  console.log("New Target Number:", randomNumber);

  guessesRemaining = 5;

  previousGuess.classList.add("hidden");
  guessesLeft.classList.add("hidden");
  resultMessage.classList.add("hidden");
  resetButton.classList.add("hidden");

  input.disabled = false;
  form.querySelector("button").disabled = false;

  input.value = "";
});

// Disable input when game ends
function endGame() {
  input.disabled = true;
  form.querySelector("button").disabled = true;
}