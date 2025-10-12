// Select page elements
const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

// Game variables
let targetNumber;
let attempts = 0;
const maxNumberOfAttempts = 5;

// Function to generate a random number between min and max
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Function that checks the player's guess
function checkGuess() {
  const guess = parseInt(guessInput.value, 10);
  attempts++;

  hideAllMessages();

  // When the guess is correct
  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = 'block';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;
    correctMessage.style.display = 'block';
    submitButton.disabled = true;
    guessInput.disabled = true;
  } else {
    // When the guess is too low or too high
    if (guess < targetNumber) {
      tooLowMessage.style.display = 'block';
    } else {
      tooHighMessage.style.display = 'block';
    }

    // Show remaining attempts
    const remainingAttempts = maxNumberOfAttempts - attempts;
    numberOfGuessesMessage.style.display = 'block';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;

    // If player runs out of guesses
    if (attempts === maxNumberOfAttempts) {
      submitButton.disabled = true;
      guessInput.disabled = true;
      maxGuessesMessage.style.display = 'block';
    }
  }

  // Clear input for next try
  guessInput.value = '';
  resetButton.style.display = 'block';
}

// Function to hide all message elements
function hideAllMessages() {
  for (let i = 0; i < messages.length; i++) {
    messages[i].style.display = 'none';
  }
}

// Function to start or reset the game
function setup() {
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`); // for testing

  attempts = 0;
  submitButton.disabled = false;
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

// Event listeners for buttons
submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

// Start the game when the page loads
setup();