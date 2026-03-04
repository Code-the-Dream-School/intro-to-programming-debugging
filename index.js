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
  
  hideAllMessages();

  if ( guess < 1 || guess > 99 || isNaN(guess) ) {            // Stretch Goals: Input validation
    console.log('Invalid guess');
    return;
  }
  attempts = attempts + 1;

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} ${attempts === 1 ? 'guess' : 'guesses'}`; // Stretch Goals: If there is only one guess left, it should say "guess" (singular) instead of "guesses" (plural)

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  if (guess !== targetNumber) {
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      tooHighMessage.style.display = '';                      // Was an error here, should be tooHighMessage not tooLowMessage
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} ${remainingAttempts === 1 ? 'guess' : 'guesses'} remaining`; // Stretch Goals: If there is only one guess left, it should say "guess" (singular) instead of "guesses" (plural)
  }

  if (attempts === maxNumberOfAttempts) {                     // Was an error here, should be === not ====
    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  guessInput.value = '';

  resetButton.style.display = '';
}

function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) { // Was an error here, should be elementIndex < messages.length not elementIndex <= messages.length
    messages[elementIndex].style.display = 'none';
  }
}

function setup() {                                            // Was an error here, should be function not funtion
  // Get random number
  targetNumber = getRandomNumber(1, 99);                      // Was an error here, should be 99 not 100
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  attempts = 0;                                               // Was an error here, should be attempts not maxNumberOfAttempts

  // Enable the input and submit button
  submitButton.disabled = false;                              // Was an error here, should be disabled not disabeld
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
