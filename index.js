const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');


// Returns a random number from min (inclusive) to max (exclusive)
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Get random number
let targetNumber = getRandomNumber(1, 100);

let attempts = 0;
const maxNumberOfAttempts = 5;


// The "hideAllMessages" function was called before it was declared, and was declared locally in the "ceheckguess" function. this is a problem because it was also declared locally in another function, hence, it is best to declare the function globally to facilitate reuse

// the "hideAllMessages" function has it for loop <= length of message. with the help of copilot after so many trials, i was guided to remove the "=" after "<" and the game works efficiently.
function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';

  }

}



// I am changing the word "configure" to configure because the former is a reserved word, changed "fuction" to "function"
function configure() {

  hideAllMessages();
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  const maxNumberOfAttempts = 0;

  // Enable the input and submit button
  submitButton.disabled = false; // "disabled" here was misspelt
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', configure);

configure();


function checkGuess() {
  // Get value from guess input element

  hideAllMessages();

  const guess = parseInt(guessInput.value, 10);
  attempts = attempts + 1;


  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  if (guess !== targetNumber) {
   // Because of the function to prevent beyon range and other characters this conditions below are not necessary
    // if (guess < targetNumber) {
    //   tooLowMessage.style.display = '';
    // } else {
    //   tooLowMessage.style.display = '';
    // }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
  }

  if (attempts === maxNumberOfAttempts) {
    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  guessInput.value = '';

  resetButton.style.display = '';


}

checkGuess();

// This function will not all any number outside the target as well as any other charater specified in the pattern, "patt". It however nedds to be called on the input button
function oneToNinetyNine(val) {
  let patt = /^[1-99A-Za-z]+$/;
  if (patt.test(val)) {
    document.getElementById('guess').value = val;
  } else {
    var txt = val.slice(0, -1);
    document.getElementById('guess').value = txt;
  }

}
