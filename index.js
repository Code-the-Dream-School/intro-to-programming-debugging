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
/*error 1 const maxNumberOfAttempts = 5;*/
let maxNumberOfAttempts = 5;

/*erro 2. Logical error: all messages were displayed from the beginning */
hideAllMessages();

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

  attempts = attempts + 1;

  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = "";
    /* error 3. spelling error
        numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;
     */
    numberOfGuessesMessage.innerHTML = `You made ${attempts} guesse`;

    correctMessage.style.display = "";
    /* error 4 added enabled messages */
    tooLowMessage.style.display = "none";
    tooHighMessage.style.display = "none";

    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  if (guess !== targetNumber) {
    if (guess < targetNumber) {
      tooLowMessage.style.display = "";
      /*erro 5  tooLowMessage.style.display = "";
      added:  tooHighMessage.style.display = "none";
      */
      tooHighMessage.style.display = "none";
    } else {
      /*erro 6  tooLowMessage.style.display = "";
      added: tooLowMessage.style.display = "none";
      */
      tooHighMessage.style.display = "";
      tooLowMessage.style.display = "none";
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = "";
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
  }

  /*error 7
  if (attempts ==== maxNumberOfAttempts) {
   */
  if (attempts === maxNumberOfAttempts) {
    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  guessInput.value = "";

  resetButton.style.display = "";
}

function hideAllMessages() {
  /*error 8.   for (let elementIndex = 0; elementIndex <= messages.length; elementIndex++) {  */
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = "none";
  }
}

/*error 9 
funtion setup() {
*/
function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  maxNumberOfAttempts = 0;

  // Enable the input and submit button
  submitButton.disabeld = false;
  guessInput.disabled = false;
  /*error 10  added :   submitButton.disabled = false;*/
  submitButton.disabled = false;

  hideAllMessages();
  resetButton.style.display = "none";
}

submitButton.addEventListener("click", checkGuess);
resetButton.addEventListener("click", setup);

setup();
