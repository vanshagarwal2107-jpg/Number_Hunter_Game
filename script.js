// ==========================
// GAME VARIABLES
// ==========================

let targetNumber;
let score;
let hintsLeft;
let deduction;
let attempts;

let previousDirection = "";
let streak = 0;

// ==========================
// ELEMENTS
// ==========================

const menuScreen = document.getElementById("menuScreen");
const gameScreen = document.getElementById("gameScreen");
const winScreen = document.getElementById("winScreen");
const loseScreen = document.getElementById("loseScreen");

const scoreValue = document.getElementById("scoreValue");
const hintValue = document.getElementById("hintValue");
const attemptValue = document.getElementById("attemptValue");

const scoreBar = document.getElementById("scoreBar");

const messageBox = document.getElementById("messageBox");
const feedbackBox = document.getElementById("feedbackBox");
const hintText = document.getElementById("hintText");

const guessInput = document.getElementById("guessInput");
const hintBtn = document.getElementById("hintBtn");

const rulesBtn = document.getElementById("rulesBtn");
const closeRules = document.getElementById("closeRules");
const closeRulesBtn = document.getElementById("closeRulesBtn");
const rulesModal = document.getElementById("rulesModal");

const themeBtn = document.getElementById("themeBtn");

const divisors = [2, 3, 5, 7, 11];

// ==========================
// THEME HANDLING
// ==========================

function loadTheme() {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {

        document.body.classList.remove("dark");
        document.body.classList.add("light");

        themeBtn.textContent = "☀️ Light";

    } else {

        document.body.classList.remove("light");
        document.body.classList.add("dark");

        themeBtn.textContent = "🌙 Dark";
    }
}

themeBtn.addEventListener("click", () => {

    if (document.body.classList.contains("light")) {

        document.body.classList.remove("light");
        document.body.classList.add("dark");

        localStorage.setItem("theme", "dark");

        themeBtn.textContent = "🌙 Dark";

    } else {

        document.body.classList.remove("dark");
        document.body.classList.add("light");

        localStorage.setItem("theme", "light");

        themeBtn.textContent = "☀️ Light";
    }
});

loadTheme();

// ==========================
// RULES MODAL
// ==========================

rulesBtn.addEventListener("click", () => {
    rulesModal.classList.remove("hidden");
});

function closeModal() {
    rulesModal.classList.add("hidden");
}

closeRules.addEventListener("click", closeModal);
closeRulesBtn.addEventListener("click", closeModal);

window.addEventListener("click", (e) => {

    if (e.target === rulesModal) {
        closeModal();
    }
});

// ==========================
// START GAME
// ==========================

function startGame(level) {

    targetNumber = Math.floor(Math.random() * 100) + 1;

    score = 120;
    attempts = 0;

    previousDirection = "";
    streak = 0;

    feedbackBox.textContent = "";
    hintText.textContent = "";

    hintBtn.disabled = false;

    switch(level) {

        case "easy":
            deduction = 10;
            hintsLeft = 3;
            break;

        case "medium":
            deduction = 15;
            hintsLeft = 2;
            break;

        case "hard":
            deduction = 20;
            hintsLeft = 1;
            break;
    }

    menuScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    updateUI();

    messageBox.textContent =
        "🎯 Guess a number between 1 and 100";

    guessInput.focus();
}

// ==========================
// UPDATE UI
// ==========================

function updateUI() {

    scoreValue.textContent = score;
    hintValue.textContent = hintsLeft;
    attemptValue.textContent = attempts;

    let percentage = (score / 120) * 100;

    if (percentage < 0) {
        percentage = 0;
    }

    scoreBar.style.width = percentage + "%";

    if (percentage > 60) {

        scoreBar.style.background =
            "var(--score-high)";

    } else if (percentage > 30) {

        scoreBar.style.background =
            "var(--score-mid)";

    } else {

        scoreBar.style.background =
            "var(--score-low)";
    }

    if (hintsLeft <= 0) {

        hintBtn.disabled = true;
    }
}

// ==========================
// EFFECTS
// ==========================

function shakeMessage() {

    messageBox.classList.remove("shake");

    void messageBox.offsetWidth;

    messageBox.classList.add("shake");
}

function glowMessage() {

    messageBox.classList.add("glow");

    setTimeout(() => {

        messageBox.classList.remove("glow");

    }, 1500);
}

// ==========================
// CHECK GUESS
// ==========================

function checkGuess() {

    const guess = Number(guessInput.value);

    if (!guess || guess < 1 || guess > 100) {

        messageBox.textContent =
            "⚠️ Enter a number between 1 and 100";

        return;
    }

    attempts++;

    let direction = "";

    if (guess < targetNumber) {

        direction = "low";

        messageBox.textContent =
            "📉 Too Low";

        shakeMessage();

    } else if (guess > targetNumber) {

        direction = "high";

        messageBox.textContent =
            "📈 Too High";

        shakeMessage();

    } else {

        showWinScreen();
        return;
    }

    // Consecutive high/low detection

    if (direction === previousDirection) {

        streak++;

    } else {

        streak = 1;
    }

    previousDirection = direction;

    if (streak >= 2) {

        if (direction === "low") {

            feedbackBox.textContent =
                "🤔 You're consistently guessing lower. Try larger numbers.";

        } else {

            feedbackBox.textContent =
                "🤔 You're staying too high. Try smaller numbers.";
        }
    }

    // Very close detection

    let difference =
        Math.abs(targetNumber - guess);

    if (difference <= 5) {

        feedbackBox.textContent =
            "🔥 You're extremely close!";

        glowMessage();
    }

    score -= deduction;

    updateUI();

    if (score < deduction) {

        showLoseScreen();
    }

    guessInput.value = "";
    guessInput.focus();
}

// ==========================
// HINT SYSTEM
// ==========================

function getHint() {

    if (hintsLeft <= 0) {

        hintText.textContent =
            "❌ No hints remaining.";

        hintBtn.disabled = true;

        return;
    }

    hintsLeft--;

    updateUI();

    hintText.textContent =
        "🧠 Generating Hint...";

    setTimeout(() => {

        const divisor =
            divisors[Math.floor(Math.random() * divisors.length)];

        if (targetNumber % divisor === 0) {

            hintText.textContent =
                `✅ The number is a multiple of ${divisor}`;

        } else {

            hintText.textContent =
                `❌ The number is not a multiple of ${divisor}`;
        }

    }, 1000);
}

// ==========================
// WIN SCREEN
// ==========================

function showWinScreen() {

    gameScreen.classList.add("hidden");

    document.getElementById("winNumber").textContent =
        `Number Found: ${targetNumber}`;

    document.getElementById("winScore").textContent =
        `Final Score: ${score}`;

    document.getElementById("winAttempts").textContent =
        `Attempts: ${attempts}`;

    winScreen.classList.remove("hidden");
}

// ==========================
// LOSE SCREEN
// ==========================

function showLoseScreen() {

    gameScreen.classList.add("hidden");

    document.getElementById("loseNumber").textContent =
        `The Number Was: ${targetNumber}`;

    document.getElementById("loseAttempts").textContent =
        `Attempts: ${attempts}`;

    loseScreen.classList.remove("hidden");
}

// ==========================
// RESET GAME
// ==========================

function resetGame() {

    winScreen.classList.add("hidden");
    loseScreen.classList.add("hidden");

    menuScreen.classList.remove("hidden");

    guessInput.value = "";

    feedbackBox.textContent = "";
    hintText.textContent = "";

    previousDirection = "";
    streak = 0;
}

// ==========================
// ENTER KEY SUPPORT
// ==========================

guessInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        checkGuess();
    }
});