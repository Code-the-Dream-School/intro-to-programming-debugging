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
  
  // ADDED: Prevent invalid inputs (must be between 1 and 99)
  if (guess < 1 || guess > 99 || isNaN(guess)) {
    alert("Please enter a number between 1 and 99.");
    return;
  }

  // ADDED: If attempts have already reached max, do nothing
  if (attempts >= maxNumberOfAttempts) {
    return;
  } 

  attempts += 1;

  hideAllMessages();

  const remainingAttempts = maxNumberOfAttempts - attempts;
  const guessText = remainingAttempts === 1 ? "guess" : "guesses";

  //This was set up to without a display type, so I added 'block' so it would show. 
  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = 'block';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses.`;

    correctMessage.style.display = 'block';

    submitButton.disabled = true;
    guessInput.disabled = true;
  
    // ADDED: Show Reset button since the game is won
     resetButton.style.display = 'block';

  } else {
// adding else statements and correcting the syntax here. Both statements call for too low and there wasn't one for too high
  if (guess < targetNumber) {
      tooLowMessage.style.display = 'block';
    } else {
      tooHighMessage.style.display = 'block';
    }
    numberOfGuessesMessage.style.display = 'block';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining.`;
  }
//corrected syntax here and added max guesses handling
  if (remainingAttempts > 0) {
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} ${guessText} remaining.`;
    } else {
      numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> 0 guesses remaining.`;
      maxGuessesMessage.style.display = 'block';
      submitButton.disabled = true;
      guessInput.disabled = true;
    
   // ADDED: Show Reset button only when all 5 guesses have been used
   resetButton.style.display = 'block';

    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  guessInput.value = '';

 
}

function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}
//function was spelled incorrectly, so it wouldn't run...bug
function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts--corrected this from being set to 0 for the max attempts
  attempts = 0;

  // Enable the input and submit button--corrected spelling of disabled
  submitButton.disabled = false;
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
