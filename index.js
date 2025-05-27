const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

// game variables
let targetNumber;     //random number to guess
let attempts = 0;     //count of attempts made
const maxNumberOfAttempts = 5; // limit to 5 tries

// function to get a random number between min and max
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min; // will return 1-99
}

//main function that checks the user's guess
function checkGuess(event) {
  event.preventDefault();
  const guess = parseInt(guessInput.value, 10);

  console.log("User guessed:", guess);
  console.log("Target number is:", targetNumber);
  console.log("Attempts so far:", attempts);

  // ! Input validation
  if (guess < 1 || guess > 99 || isNaN(guess)) {
    alert('Please enter a number between 1 and 99.');
    guessInput.value = '';
    return;
  }

  // Increase attempt count and hide previous message
  attempts += 1;
  hideAllMessages();

// correct guess
  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guess${attempts === 1 ? '' : 'es'}.`;
    

    correctMessage.style.display = '';
    submitButton.disabled = true;
    guessInput.disabled = true;


  } else {
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      tooHighMessage.style.display = '';
    }

    
    // show remaining attempts
    const remainingAttempts = maxNumberOfAttempts - attempts;
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guess${remainingAttempts === 1 ? '' : 'es'} remaining`;

    // out of guesses
    if (attempts === maxNumberOfAttempts) {
      maxGuessesMessage.style.display = '';
      submitButton.disabled = true;
      guessInput.disabled = true;
    }
  }

  // clear the input and show reset button
  guessInput.value = '';
  resetButton.style.display = '';
}

// utility function to hide all message elements
function hideAllMessages() {
  for (let i = 0; i < messages.length; i++) {
    messages[i].style.display = 'none';
  }
}

// set up the game(also used reset)
function setup() {
  targetNumber = getRandomNumber(1, 100);
  console.log(`Game started — target number is: ${targetNumber}`);
  attempts = 0;
  submitButton.disabled = false;
  guessInput.disabled = false;
  guessInput.value = '';
  guessInput.focus();
  hideAllMessages();
  resetButton.style.display = 'none';
}

// hooking up button to actions
const form = document.querySelector('form'); // find form element
form.addEventListener('submit', checkGuess); // call chekGuess when the form is summitted
resetButton.addEventListener('click', setup);

// start the game on page loads
setup();


