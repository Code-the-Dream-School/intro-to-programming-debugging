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

  //Start with lclean slate
  hideAllMessages();

  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);

  //Validate Input
  // You should not be able to submit a guessed number lower than 1
  // You should not be able to submit a guessed number higher than 99
  if (Number.isNaN(guess) || guess < 1 || guess > 99) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `Please enter a whole number between 1 and 99.`;
    return; 
  }

  attempts += 1;

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    //guess, guesses fixed
    numberOfGuessesMessage.innerHTML = `You made ${attempts} ${attempts === 1? 'guess' : 'guesses'}.`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;

    resetButton.style.display = '';

  } else { 

    //Fixed 'Too Low' , 'Too High' messages
    if (guess < targetNumber) {
      tooLowMessage.style.display = ''; 
    } else {
      tooHighMessage.style.display = '';
    }


  
    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} ${remainingAttempts===1? 'guess' : 'guesses'} remaining`;
  

  if (attempts >= maxNumberOfAttempts) {
    submitButton.disabled = true;
    guessInput.disabled = true;
  
    maxGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML =
        `You guessed <strong>${guess}</strong>.<br>` +
        `0 guesses remaining.`;

      // Offer reset
      resetButton.style.display = '';
    } else {
      // Early reset - so user can restart early if they want to
      resetButton.style.display = '';
    }
  }

  guessInput.value = '';
  guessInput.focus();

  
}

//Changed this '<=' to '<' ---> At the start, the "reset" button should be hidden
function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}

//function typo
function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  //maxNumberOfAttempts = 0;  -> maxNumberOfAttempts is always the same.

  // Enable the input and submit button
  submitButton.disabled = false; //typo
  guessInput.disabled = false;
  guessInput.value='';
  attempts = 0;

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
