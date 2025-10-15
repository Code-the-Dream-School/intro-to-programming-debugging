const guessInput = document.getElementById("guess")
const submitButton = document.getElementById("submit")
const resetButton = document.getElementById("reset")
const messages = document.getElementsByClassName("message")
const tooHighMessage = document.getElementById("too-high")
const tooLowMessage = document.getElementById("too-low")
const maxGuessesMessage = document.getElementById("max-guesses")
const numberOfGuessesMessage = document.getElementById("number-of-guesses")
const correctMessage = document.getElementById("correct")

let targetNumber // random number to guess
let attempts = 0 // counter for guesses
const maxNumberOfAttempts = 5 // max numbers of try

// Returns a random number from min (inclusive) to max (exclusive)
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11

// Function to generate random number
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min
}

// Function to check user's guess
function checkGuess() {
  const guess = parseInt(guessInput.value, 10) // Get value from guess input element

  // Input validation: must be 1–99
  if (isNaN(guess) || guess < 1 || guess > 99) {
    alert("Please enter a number between 1 and 99.")
    guessInput.value = ""
    return
  }

  attempts += 1 // Increment attempts
  hideAllMessages() // Hide previous messages

  const remainingAttempts = maxNumberOfAttempts - attempts

  // User guessed correctly
  if (guess === targetNumber) {
    numberOfGuessesMessage.style.display = ""
    numberOfGuessesMessage.innerHTML = `You made ${
      attempts === 1 ? "guess" : "guesses"
    }.`
    correctMessage.style.display = ""

    submitButton.disabled = true
    guessInput.disabled = true
  }

  // User guessed incorrectly
  if (guess !== targetNumber) {
    if (guess < targetNumber) {
      tooLowMessage.style.display = ""
    } else {
      tooHighMessage.style.display = ""
    }

    numberOfGuessesMessage.style.display = ""
    numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} ${
      remainingAttempts === 1 ? "guess" : "guesses"
    } remaining`

    // If no attempts left, disable input
    if (attempts >= maxNumberOfAttempts) {
      maxGuessesMessage.style.display = ""
      submitButton.disabled = true
      guessInput.disabled = true
    }
  }

  guessInput.value = "" // Clear input
  resetButton.style.display = "" // Show reset button
}

// Function to reset/setup the game
function setup() {
  targetNumber = getRandomNumber(1, 99) //Get random number
  console.log(`Target number: ${targetNumber}`) // For debugging

  attempts = 0 // Reset attempts
  submitButton.disabled = false
  guessInput.disabled = false
  guessInput.value = ""

  hideAllMessages()
  resetButton.style.display = "none" // Hide reset button
}

// Function: Hide all message elements
function hideAllMessages() {
  for (let i = 0; i < messages.length; i++) {
    messages[i].style.display = "none" // Hide each message
  }
}

submitButton.addEventListener("click", checkGuess)
resetButton.addEventListener("click", setup)

setup()
