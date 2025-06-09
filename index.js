const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

/*let targetNumber;*/
let attempts = 0;
const maxNumberOfAttempts = 5;

function setup() {
  // Get random number
  let targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  
  // Enable the input and submit button
  submitButton.disabled = false;
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
  
}

// Returns a random number from min (inclusive) to max (exclusive)
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  const maxNumberOfAttempts = 5;
  // Enable the input and submit button
  submitButton.disabled = false;
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
  
}
function hideAllMessages() {
  const messages = document.getElementsByClassName('message'); 
    for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {    
    messages[elementIndex].style.display = 'none';
  }
};
hideAllMessages();

function checkGuess() {
  // Reset number of attempts
  let maxNumberOfAttempts = 5;
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);
  attempts = attempts + 1;

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;
    } else if 
    (guess !== targetNumber) {
      if (guess < targetNumber) {
        tooLowMessage.style.display = '';
        } else if (guess > targetNumber) {
          tooHighMessage.style.display = '';
          }
    }

    let remainingAttempts = maxNumberOfAttempts - attempts;
    
    if(attempts !== maxNumberOfAttempts) {
      remainingAttempts = maxNumberOfAttempts - attempts;
    } else
    if (attempts === maxNumberOfAttempts) {
      attempts = 0;
      submitButton.disabled = true;
      guessInput.disabled = true;
      resetButton.style.display = '';
      }
    
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
  
  };
  
  guessInput.value = '';

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
