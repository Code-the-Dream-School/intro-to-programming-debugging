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
let maxNumberOfAttempts = 5; // Bug 7 const instead of let

// Returns a random number from min (inclusive) to max (exclusive)
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function checkGuess() { // Bug function spell wrong
   
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);
  attempts = attempts + 1;

  hideAllMessages();

  if (guess === targetNumber) { //Bug 1 too many equal sign 
    
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;
    guessInput.value = '';             //Bug 2 move this code into the if statement to clear the input out after attempt
    resetButton.style.display = '';    //Bug 3 move this code into the if statement to have the reset button appear to start over
  } else // Bug change from if to else
    
    if (guess < targetNumber) {        
      tooLowMessage.style.display = '';
    } else {
      tooHighMessage.style.display = '';
    }
    
    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;

  if (attempts === maxNumberOfAttempts) {
    submitButton.disabled = true;   //Bug 4 wrong disable spelling
    guessInput.disabled = true;
    guessInput.value = '';         //Bug 5 move this code into the if statement to clear the input out after attempt
    resetButton.style.display = '';//Bug 6 move this code into the if statement to have the reset button appear to start over
  }
}

//console.log(messages)
function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
    
  }
}

function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  //maxNumberOfAttempts = 0;
  attempts = 0;

  // Enable the input and submit button
  submitButton.disabled = false; 
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
