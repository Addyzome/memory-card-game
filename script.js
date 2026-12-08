
// Variables
const cards = document.querySelectorAll(".cards .card");
const timeTag = document.querySelector(".time b");
const flipsTag = document.querySelector(".flips b");
const refreshBtn = document.querySelector(".details button");

let maxTime = 20;
let timeLeft = maxTime;
let flips = 0;
let matchedCard = 0;
let disableDeck = false;
let isPlaying = false;
let cardOne, cardTwo, timer;

// Initialize timer
function initTimer() {
    if (timeLeft <= 0) {
        clearInterval(timer);
        timer = null;
        disableDeck = true;
        return;
    }

    timeLeft--;
    timeTag.innerText = timeLeft;

    if (timeLeft === 0) {
        clearInterval(timer);
        timer = null;
        disableDeck = true;
    }
}

// Flip card function
function flipCard(event) {
    const clickedCard = event.currentTarget;

    if (
        disableDeck ||
        clickedCard === cardOne ||
        clickedCard.classList.contains("matched") ||
        timeLeft <= 0
    ) {
        return;
    }

    if (!isPlaying) {
        isPlaying = true;
        timer = setInterval(initTimer, 1000);
    }

    flips++;
    flipsTag.innerText = flips;

    clickedCard.classList.add("flip");

    if (!cardOne) {
        cardOne = clickedCard;
        return;
    }

    cardTwo = clickedCard;
    disableDeck = true;

    let img1 = cardOne.querySelector(".back-view img").src;
    let img2 = cardTwo.querySelector(".back-view img").src;

    matchCards(img1, img2);
}

// Check if cards match
function matchCards(img1, img2) {
    if (img1 === img2) {
        matchedCard++;

        cardOne.classList.add("matched");
        cardTwo.classList.add("matched");

        cardOne = null;
        cardTwo = null;
        disableDeck = false;

        // Check if all 6 pairs are matched
        if (matchedCard === 6) {
            clearInterval(timer);
            timer = null;
            disableDeck = true;

            setTimeout(() => {
                alert("Congratulations! You won!");
            }, 300);
        }

        return;
    }

    // Shake cards if they don't match
    setTimeout(() => {
        cardOne.classList.add("shake");
        cardTwo.classList.add("shake");
    }, 400);

    // Flip cards back over
    setTimeout(() => {
        cardOne.classList.remove("shake", "flip");
        cardTwo.classList.remove("shake", "flip");

        cardOne = null;
        cardTwo = null;
        disableDeck = false;
    }, 1200);
}

// Shuffle and reset game
function shuffleCard() {
    clearInterval(timer);
    timer = null;

    timeLeft = maxTime;
    flips = 0;
    matchedCard = 0;
    disableDeck = false;
    isPlaying = false;

    cardOne = null;
    cardTwo = null;

    timeTag.innerText = timeLeft;
    flipsTag.innerText = flips;

    // Create 6 pairs
    let arr = [1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6];

    // Shuffle cards randomly
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    // Change card images
    cards.forEach((card, index) => {
        card.classList.remove("flip", "shake", "matched");

        let imgTag = card.querySelector(".back-view img");
        imgTag.src = `images/img-${arr[index]}.png`;
    });
}

// Add click events to cards
cards.forEach(card => {
    card.addEventListener("click", flipCard);
});

// Refresh button
refreshBtn.addEventListener("click", shuffleCard);

// Start game
shuffleCard();
