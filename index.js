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

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
};

function checkGuess() {

  const guess = parseInt(guessInput.value, 10);
  console.log(guess);

  resetButton.style.display = '';

  if (isNaN(guess) || guess < 1 || guess > 9) {
    alert("Please enter a valid number between 1 and 9!");
    return;
  }

  attempts++;

  if (guess === targetNumber) {
    console.log("Correct guess!");

    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;
    correctMessage.innerHTML = 'Congratulations, You guessed correctly!<br> Would you like to play again?';

    submitButton.disabled = true;
    guessInput.disabled = true;

    maxGuessesMessage.innerHTML = '';
    tooHighMessage.innerHTML = '';
    tooLowMessage.innerHTML = '';

    return; 
  }

  if (attempts === maxNumberOfAttempts) {

    maxGuessesMessage.innerHTML = "You reached the max number of guesses";
    submitButton.disabled = true;
    guessInput.disabled = true;
    resetButton.style.display = '';
    tooHighMessage.innerHTML = '';
    tooLowMessage.innerHTML = '';
    numberOfGuessesMessage.innerHTML = '';
    
  } else {

    const remainingAttempts = maxNumberOfAttempts - attempts;
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;

    if (guess < targetNumber) {
      tooLowMessage.innerHTML = 'You guessed too low. Try again.';
      tooHighMessage.innerHTML = ''; 
    } else {
      tooHighMessage.innerHTML = 'You guessed too high. Try again.';
      tooLowMessage.innerHTML = ''; 
    }
  }
}

function Reset() {
  submitButton.disabled = false;
  guessInput.disabled = false;
  resetButton.style.display = 'none';
  guessInput.value = '';
  correctMessage.innerHTML = '';
  numberOfGuessesMessage.innerHTML = '';
  maxGuessesMessage.innerHTML = '';
  tooHighMessage.innerHTML = '';
  tooLowMessage.innerHTML = '';
}

function setup() {
  targetNumber = getRandomNumber(1, 10);
  console.log(targetNumber);
  attempts = 0;
  Reset();
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
