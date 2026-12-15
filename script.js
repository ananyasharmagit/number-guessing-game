
// Game settings
const minNum = 1;
const maxNum = 100;

// Generate a random number
let answer = Math.floor(
    Math.random() * (maxNum - minNum + 1)
) + minNum;

// Game variables
let attempts = 0;
let running = true;

// Select HTML elements
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const restartButton = document.getElementById("restartButton");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");

// Listen for the submit button click
guessButton.addEventListener("click", checkGuess);

// Also allow Enter key to submit
guessInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

// Game logic
function checkGuess() {

    if (!running) return;

    const guess = Number(guessInput.value);

    // Validate input
    if (guessInput.value.trim() === "") {
        message.textContent = "Please enter a number! 💗";
        return;
    }

    if (!Number.isInteger(guess) || guess < minNum || guess > maxNum) {
        message.textContent = "Enter a whole number between 1 and 100!";
        return;
    }

    attempts++;

    attemptsDisplay.textContent = `Attempts: ${attempts}`;

    // Compare guess with answer
    if (guess < answer) {
        message.textContent = "Too low! Try a higher number.";
    }
    else if (guess > answer) {
        message.textContent = "Too high! Try a lower number.";
    }
    else {
        message.textContent = `You got it! The answer was ${answer}.`;
        message.textContent += ` You won in ${attempts} attempts!`;

        running = false;
        guessButton.disabled = true;
    }

    guessInput.value = "";
    guessInput.focus();
}

// Restart game
restartButton.addEventListener("click", function() {

    answer = Math.floor(
        Math.random() * (maxNum - minNum + 1)
    ) + minNum;

    attempts = 0;
    running = true;

    message.textContent = "Good luck! 💗";
    attemptsDisplay.textContent = "Attempts: 0";

    guessButton.disabled = false;

    guessInput.value = "";
    guessInput.focus();
});
