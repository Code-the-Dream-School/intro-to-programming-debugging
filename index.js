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

function getRandomNumber(min, max) {

  return Math.floor(Math.random() * (max - min)) + min;

};

function checkAttempts() {
  if (attempts === maxNumberOfAttempts) {
    maxGuessesMessage.style.display = "You reached the max number of guesses";
    submitButton.disabled = true;
    guessInput.disabled = true;
    resetButton.disabled = false;
  }
};

function checkGuess(guessInput) {
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);


    if(isNaN(guess) || guess < 1 || guess > 99)
    {
      alert("Put valid number!");
      return;
    }
  else{

  if (guess === targetNumber) {

    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = 'Congratulations, You guessed correctly! </br> Would you like to play again?';

    submitButton.disabled = false;
    guessInput.disabled = false;
  }

  if (guess !== targetNumber) {

    if (guess < targetNumber) {
      tooLowMessage.style.display = 'You guessed too low. Try again.';
    } else {
      tooHighMessage.style.display = 'You guessed too high. Try again.';
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
  }

  }
};

function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  // Reset number of attempts
  let attempts = 0;
  const maxNumberOfAttempts = 5;

  // Enable the input and submit button
  submitButton.disabeld = false;
  guessInput.disabled = false;
  resetButton.style.display = 'none';
};

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
