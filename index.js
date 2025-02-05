//This part is calling stuff from the HTML
const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');
//End calling of the HTML


let targetNumber;//Note: this variable does not have an initial value
let attempts = 0;//Number of attempts, could be starting the counting at 0.
let maxNumberOfAttempts = 5;//Maximumn number of attempts


// Returns a random number from min (inclusive) to max (exclusive)
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11


function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}
//console.log(getRandomNumber(1,50));//I added this part to make sure its accurately working --it works




function checkGuess() {
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10); //After testing, this assists with determing the value that was input --is correct
  attempts = attempts + 1;


  //hideAllMessages(); //This part was commented out because it seems random --Error 3 -- error fixed
//This is where the issue is///
  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;


    correctMessage.style.display = '';


    submitButton.disabled = true;
    guessInput.disabled = true;
  }


  if (guess !== targetNumber) {//Checked the math, that is correct
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      tooHighMessage.style.display = ''; // Possible error, used too display tooLowMessage.style.display --Error 8-- Fixed
    }


    const remainingAttempts = maxNumberOfAttempts - attempts;


    numberOfGuessesMessage.style.display = '';
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
  }


  if (attempts === maxNumberOfAttempts) { //Issue here, there was an extra equals --Error 1 --Error fixed
    submitButton.disabled = true;
    guessInput.disabled = true;
  }


  guessInput.value = '';


  resetButton.style.display = '';
}
//This is where the issue is
function hideAllMessages() {
  for (let elementIndex = 0; elementIndex <= messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}


function setup() { //Gramatical error with the spelling of function --Error 2
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);


  // Reset number of attempts
  maxNumberOfAttempts = 0;


  // Enable the input and submit button
  submitButton.disabled = false;//-- Error 5 spelling error of the word disabled --Error fixed
  guessInput.disabled = false;


  //hideAllMessages();//This is another error, Should not be here -- Error 4 -- fixed
  //resetButton.style.display = 'none';
}




//This last part might be a DOM thing, remember to look at DOM docuemnts//
submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);


//setup(); --Error 6--Fixed, there is already a function with that name operating


//Notes:
// As the simulation stands, the code is runing, however, it is noted that the guessing stuff
//isnt working correctly, so the functions for it need to be revised.
//The rest button also isnt working


