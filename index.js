const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.querySelectorAll('.message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

let targetNumber;
let attempts;
const maxNumberOfAttempts = 5;

// Returns a random number from min (inclusive) to max (exclusive)
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function checkGuess() {
  const guess = parseInt(guessInput.value, 10);
  if (isNaN(guess) || guess < 1 || guess > 99) {
    alert("Please enter a valid number between 1 and 99.");
    return;
  }

  attempts++;
  hideAllMessages();

  if (guess === targetNumber) {
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;
    numberOfGuessesMessage.style.display = 'block';

    correctMessage.style.display = 'block';

    submitButton.disabled = true;
    guessInput.disabled = true;
  } else {
    if (guess < targetNumber) {
      tooLowMessage.style.display = 'block';
    } else {
      tooHighMessage.style.display = 'block';
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
    numberOfGuessesMessage.style.display = 'block';

    if (attempts === maxNumberOfAttempts) {
      maxGuessesMessage.style.display = 'block';
      submitButton.disabled = true;
      guessInput.disabled = true;
    }
  }

  guessInput.value = '';
  resetButton.style.display = 'block';
}

function hideAllMessages() {
  messages.forEach((message) => {
    message.style.display = 'none';
  });
}

function setup() {
  targetNumber = getRandomNumber(1, 100);
  console.log(`Target number: ${targetNumber}`);

  attempts = 0;

  submitButton.disabled = false;
  guessInput.disabled = false;
  guessInput.value = '';

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
