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
let targetNumber = getRandomNumber(1, 100);
let attempts = 0;
const maxNumberOfAttempts = 5;

function setup() {
  // Get random number
  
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
    for (let elementIndex = 0; elementIndex < messages.length; elementIndex++){messages[elementIndex].style.display = 'none';
    }};
//to not show the displays
hideAllMessages();

function checkGuess() {
  // Reset number of attempts
  let maxNumberOfAttempts = 5;
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);
  attempts = attempts + 1;

  if (guess === targetNumber) {
    correctMessage.style.display = '';
    submitButton.disabled = true;
    guessInput.disabled = true;
    tooHighMessage.style.display = 'none';
    tooLowMessage.style.display = 'none';
    resetButton.style.display = '';
    guessInput.value = '';
    } else if (guess !== targetNumber) {
      if (guess < targetNumber) {
        tooLowMessage.style.display = '';
        tooHighMessage.style.display = 'none';
        numberOfGuessesMessage.style.display = '';
        numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;
        } else if (guess > targetNumber) {
          tooLowMessage.style.display = 'none';
          tooHighMessage.style.display = '';
          numberOfGuessesMessage.style.display = '';
          numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;
          }
        }
    let remainingAttempts = maxNumberOfAttempts - attempts;
    
    if(attempts !== maxNumberOfAttempts) {
      remainingAttempts = maxNumberOfAttempts - attempts;
    } else
    if (attempts === maxNumberOfAttempts) {
      attempts = 0;
      tooLowMessage.style.display = 'none';
      tooHighMessage.style.display = 'none';
      submitButton.disabled = true;
      guessInput.disabled = true;
      numberOfGuessesMessage.style.display = '';
      numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
      guessInput.value = '';
      resetButton.style.display = '';
      }; 
    }

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

