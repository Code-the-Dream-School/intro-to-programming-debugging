const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const validationMessage=document.getElementById('validation')
const correctMessage = document.getElementById('correct');

let targetNumber;
let attempts = 0;
let maxNumberOfAttempts = 5;

// Returns a random number from min (inclusive) to max (exclusive)
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function hideAllMessages() {
  for (let elementIndex = 0; elementIndex <messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}

function checkGuess() {

  hideAllMessages();
  resetButton.innerText="Reset"
  // Get value from guess input element
  if(guessInput.value>0&&guessInput.value<100){
  
  const guess = parseInt(guessInput.value, 10);
  attempts = attempts + 1;

  

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;

    resetButton.innerText="Play again!"
  }

  if (guess !== targetNumber) {
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      tooLowMessage.style.display = 'none';
    }

     if (guess> targetNumber) {
      tooHighMessage.style.display = '';
    } else {
      tooHighMessage.style.display = 'none';
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';
    if(remainingAttempts===1){
      numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guess remaining`;
    } else numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
  }

  if (attempts === maxNumberOfAttempts) {
    submitButton.disabled = true;
    guessInput.disabled = true;
   tooLowMessage.style.display = 'none';
     tooHighMessage.style.display = 'none';
  }

  guessInput.value = '';

  resetButton.style.display = '';}
  else{  
    hideAllMessages();
    validationMessage.style.display=''}
}



function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);
  
  // Reset number of attempts
  maxNumberOfAttempts = 5;
  attempts=0;

  // Enable the input and submit button
  guessInput.disabled = false;
  submitButton.removeAttribute('disabled');
 
  hideAllMessages();

  resetButton.style.display = 'none';
 
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
