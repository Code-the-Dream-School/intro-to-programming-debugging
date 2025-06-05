// Get references to HTML elements
const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

// Initialize variables
let targetNumber;
let attempts = 0;
const maxNumberOfAttempts = 5;

// Generate a random number between min (inclusive) and max (exclusive) 
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11 
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Check user's guess when Submit is clicked
function checkGuess() {
  const guess = parseInt(guessInput.value, 10);
  attempts += 1;

  hideAllMessages(); // Hide all previous messages before showing the current one

  if (guess === targetNumber) {
    // Correct guess
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';
    submitButton.disabled = true;
    guessInput.disabled = true;
  } else {
    // Incorrect guess
    const remainingAttempts = maxNumberOfAttempts - attempts;
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;

    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      tooHighMessage.style.display = '';
    }

    // If max attempts reached and not correct
    if (attempts === maxNumberOfAttempts) {
      submitButton.disabled = true;
      guessInput.disabled = true;
      maxGuessesMessage.style.display = '';
    }
  }

  // Clear input for next attempt
  guessInput.value = '';

  // Show reset button
  resetButton.style.display = '';
}

// Hides all message paragraphs
function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}

// Setup game at the start or when reset is clicked
function setup() {
  targetNumber = getRandomNumber(1, 100); // 1–99 inclusive
  console.log(`target number: ${targetNumber}`); // See target in console

  attempts = 0; // Reset attempts

  // Enable input and submit button
  submitButton.disabled = false;
  guessInput.disabled = false;

  // Hide all messages and the reset button
  hideAllMessages();
  resetButton.style.display = 'none';
}

// Attach event listeners
submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

// Start the game
setup(); 
