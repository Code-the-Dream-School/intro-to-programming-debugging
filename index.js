const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

const negativeNum = document.getElementById('negative-num');
const more_Than99 = document.getElementById('morethan99');



let targetNumber;
let attempts = 0;
const maxNumberOfAttempts = 5;

// Returns a random number from min (inclusive) to max (exclusive)
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11

resetButton.style.display = 'none';


function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function checkGuess() {
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);
  if (guess <= -1) {
    negativeNum.style.display = ""
    return
  }

  if (guess >= 100) {
    more_Than99.style.display = ""
    return
  }




  attempts = attempts + 1;

  //hideAllMessages();




  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';
    //Too low and high messages needed to be hidden 
    tooLowMessage.style.display = 'none';
    tooHighMessage.style.display = 'none';
    negativeNum.style.display = "none"
    more_Than99.style.display = "none"

    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  if (guess !== targetNumber) {




    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
      tooHighMessage.style.display = 'none';
      negativeNum.style.display = "none"
      more_Than99.style.display = "none"



    } else {
      ///4th mistake this needed to be tooHighMessage not tooLowMessage///
      tooHighMessage.style.display = '';
      tooLowMessage.style.display = 'none';
    }





    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';

    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
    resetButton.style.display = 'none';

    
    if (attempts === 4) {
      numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guess remaining`;
      return
    }


  }




  //1st mistake, 4 equal signs //
  if (attempts === maxNumberOfAttempts) {
    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  guessInput.value = '';

  resetButton.style.display = '';
  negativeNum.style.display = "none"
  more_Than99.style.display = "none"
}

function hideAllMessages() {
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}
//2nd mistake function is missing a c//

function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  /// 5th ERROR The variable here needed to be attempts not maxNumberofAttempts//
  attempts = 0;

  // Enable the input and submit button
  ///3rd mistake submitButton disabled has a spelling mistake//
  submitButton.disabled = false;
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
