// Step 1: Set a maximum value
let maxValue = 10;

// Step 2: Generate a random number (1 to maxValue)
let randomNumber = Math.floor(Math.random() * maxValue) + 1;
console.log("Random Number (for testing):", randomNumber); // Dev purpose

// Step 3: Track guess status
let isCorrect = false;

// Step 4: Predefined guesses
let guesses = [2, 5, 7, 9, 10]; 
let index = 0;

// Step 5: While loop until correct guess
while (!isCorrect && index < guesses.length) {
  let currentGuess = guesses[index];
  console.log("User guessed:", currentGuess);

  // Step 6: Check guess
  if (currentGuess === randomNumber) {
    console.log("🎉 Correct! The number was:", randomNumber);
    isCorrect = true;
  } else if (currentGuess < randomNumber) {
    console.log("Too low!");
  } else {
    console.log("Too high!");
  }

  index++;
}

if (!isCorrect) {
  console.log("😢 Sorry, no correct guess in the list!");
}
