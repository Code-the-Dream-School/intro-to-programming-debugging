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
  return Math.floor(Math.random() * (max - min)) + min; // Rounds integer down from random selection into the range of 1 to 99
} 

// Stretch Goal: Function to validate input and enable/disable button
function validateInput() {
  // Enable only if value is a number between 1 and 99
  const guessValue = parseInt(guessInput.value, 10); 
  if (!isNaN(guessValue) && guessValue >= 1 && guessValue <= 99) {
    submitButton.disabled = false; // Clickable
  } else {
    submitButton.disabled = true; // Not clickable
  }
}
// Listen for input changes
guessInput.addEventListener('input', validateInput);

// Checks the user's guess against the target number and updates the game state accordingly
function checkGuess() {
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10); // Convert string into integer
  attempts = attempts + 1; // Countdown

  hideAllMessages();

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;
    if (attempts === 1) { // 7. Singular form of guess for 1 attempt
      numberOfGuessesMessage.innerHTML = `You made ${attempts} guess`;
    }

    correctMessage.style.display = ''; // Input HTML's element to show text

    submitButton.disabled = true; 
    guessInput.disabled = true;
  }

  if (guess !== targetNumber) {
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      tooHighMessage.style.display = ''; // 6. Origially said tooLowMessage
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
    if (remainingAttempts === 1) { // Stretch goal: singular form of guess
      numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guess remaining`;
    }
  }

  if (attempts === maxNumberOfAttempts) { // 1. Extra = sign too many
    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  guessInput.value = '';

  resetButton.style.display = '';
}

// Hides all messages
function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) { // 5. Deleted = sign and changed <= to <
    messages[elementIndex].style.display = 'none';
  }
}

// Reinitializes the game state for a new game
function setup() { // 2. Missing letter c
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  attempts = 0; // 3. Replaced maxNumberOfAttempts

  // Enable the input and submit button
  submitButton.disabled = false; // 4. Misspelled disabeld
  guessInput.disabled = false; 

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
