const guessInput = document.getElementById("guess");
const submitButton = document.getElementById("submit");
const resetButton = document.getElementById("reset");
const messages = document.getElementsByClassName("message");

const tooHighMessage = document.getElementById("too-high");
const tooLowMessage = document.getElementById("too-low");
const maxGuessesMessage = document.getElementById("max-guesses");
const numberOfGuessesMessage = document.getElementById("number-of-guesses");
const correctMessage = document.getElementById("correct");

let targetNumber;
let attempts = 0;
correctMessage.style.display = "none";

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
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);
  //Verifying that the inpur are greater than 0 or less and equal than 100
  if (guess <= 0) {
    alert(`Number need to be greater than 0, you entered ${guess}! Try Again!`);
  } else if (guess > 100) {
    alert(
      `Number need to be less or equal to 100, you entered ${guess}! Try Again!`
    );
  } else {
    if (guess === targetNumber) {
      numberOfGuessesMessage.style.display = "";
      numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;
      attempts = attempts + 1;

      correctMessage.style.display = "";

      submitButton.disabled = true;
      guessInput.disabled = true;
      hideAllMessages();
    }

    if (guess !== targetNumber) {
      if (guess < targetNumber) {
        tooLowMessage.style.display = "";
        tooHighMessage.style.display = "none";
        attempts = attempts + 1;
      } else {
        tooHighMessage.style.display = "";
        tooLowMessage.style.display = "none"; //Error: tooLowMessage repeated, instead it should call tooHighMessage
        attempts = attempts + 1;
      }

      const remainingAttempts = maxNumberOfAttempts - attempts;

      numberOfGuessesMessage.style.display = "";
      numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts}  ${
        remainingAttempts === 1 ? "guess" : "guesses"
      } remaining`;
    }
    //Error - There was four ==== instead of ===
    if (attempts === maxNumberOfAttempts) {
      submitButton.disabled = true;
      guessInput.disabled = true;
    }

    guessInput.value = "";

    resetButton.style.display = "";
  }
}

function hideAllMessages() {
  //Error : it said <= instead of < , this was adding a extra element that doesnt exist
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = "none";
    console.log(messages[elementIndex]);
  }
}
//Error - funtion instead of function
function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  //Error: this should not be here

  // Enable the input and submit button
  submitButton.disabled = false; //Error: it says disabeld instead of disabled
  guessInput.disabled = false;
  attempts = 0; //Error : I added attempts = 0 to reset the attempts
  hideAllMessages();
  resetButton.style.display = "none";
  correctMessage.style.display = "none";
}

submitButton.addEventListener("click", checkGuess);
resetButton.addEventListener("click", setup);

setup();
