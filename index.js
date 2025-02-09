const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

let targetNumber = 0; // fix, set target number = 0, so it a number not a string
let attempts = 0; // set attempts to 0
let maxNumberOfAttempts = 5; // change const to let to be able to reasign values

// Returns a random number from min (inclusive) to max (exclusive)
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11
function getRandomNumber(min, max) { // function to get random number
  return Math.floor(Math.random() * (max - min)) + min; // max-min generates the range of number, so Math number(generates random num between 0-1) * (max-min)(for example 10-5) would give any randon number between 0-5 including decimal numbers. Math.floor round number to nearest whole num; + min at the end adds to the num given min value; Math.floor(Math.random() * (10-5) + 5) == possible values: 5, 6, 7, 8, 9
}

function checkGuess() {
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10); // change a string to number

  // create a condition, so if the num is lower that 1 or greater than 99 it gives a message to input a valid number
  if(guess < 1) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = "Please enter a number greater than 0"
    guessInput.value = ''; // clear the input field
    return
  } else if(guess > 99) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = "Please enter a number lower than 100" 
    guessInput.value = ''; // clear the input field
    return
  }
  attempts = attempts + 1; // count attempts

  hideAllMessages(); 

  if (guess === targetNumber) { 
    numberOfGuessesMessage.style.display = ''; // make a num of guesses visible
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`; // display a message w num of attempts
    correctMessage.style.display = ''; // makes a correctMessage visible

    submitButton.disabled = true; // disables submit button
    guessInput.disabled = true; // disables input 
    resetButton.style.display = ''; // if user guessed correct num in less than 5 attempts make a reset button visible
  }

  if (guess !== targetNumber) {
    if (guess < targetNumber) {
      tooLowMessage.style.display = ''; 
    } else {
      tooHighMessage.style.display = ''; // fix the logic,  tooLowMessage to tooHighMessage
    }

    const remainingAttempts = maxNumberOfAttempts - attempts; 

    numberOfGuessesMessage.style.display = '';
    // condition to fix grammar if 1 attempt left
    if(remainingAttempts === 1) {
      numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guess remaining`;
    } else {
      numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
    }
  }

  if (attempts === maxNumberOfAttempts) { // 1 extra = sign
    submitButton.disabled = true;
    guessInput.disabled = true;
    tooLowMessage.style.display = 'none'
    tooHighMessage.style.display = 'none'
    resetButton.style.display = ''; // move reset button here, so it apears after all attempts is
  }
  
  guessInput.value = '';
}

function hideAllMessages() { // hides messages
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) { // removes = sign so it loops until the last possible value, cause we haave 0-4, 5 == undefined
    messages[elementIndex].style.display = 'none';
  }
}

function setup() { // fix the word funCtion
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  maxNumberOfAttempts = 5; // it should be 5, as 5 max num of attempts

  // Enable the input and submit button
  submitButton.disabled = false; // typo in disabled
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
