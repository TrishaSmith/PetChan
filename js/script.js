
// PET STATS
let hunger = 50;
let happiness = 50;

// PET ELEMENTS
const petFace = document.getElementById("petFace");
const petMessage = document.getElementById("petMessage");

const hungerDisplay = document.getElementById("hunger");
const happinessDisplay = document.getElementById("happiness");


// UPDATE THE GAME DISPLAY
function updatePet() {

    // Check if the hunger between 0 and 100
    if (hunger <= 0) {
        hunger = 0;
    }
    if (hunger >= 100) {
        hunger = 100;
    }

    // Check if the happiness between 0 and 100
    if (happiness <= 0) {
        happiness = 0;
    }
    if (happiness >= 100) {
        happiness = 100;
    }

    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
}

// Death?? 
function deathPet() {

    if (hunger <= 0) {
        petFace.textContent =
            "□□■■■■■■□□\n" +
            "□■■■■■■■■□\n" +
            "■■■■■■□□■■\n" +
            "■■□□■■□□■■\n" +
            "■■□□■■■□■■\n" +
            "■■□■■■■■■■\n" +
            "■■■■□□□■■■\n" +
            "■■■□■■■□■■\n" +
            "□■■■■■■■■□\n" +
            "□□■■■■■■□□";
    }
}

// FEED YOUR PET
function feedPet() {

    // Increase hunger by 10
    hunger = hunger + 10;

    // Change the pet's face to:
    // (ᵔᴥᵔ)
    petFace.textContent = "(ᵔᴥᵔ)";

    // Display a feeding message
    petMessage.textContent = "Nom Noms Good";

    // Update the game display
    updatePet();
}


// PLAY WITH YOUR PET
function playPet() {

    // Increase hunger by 5
    hunger = hunger + 5;

    // Increase happiness by 10
    happiness = happiness + 10;

    // Change the pet's face to:
    // (✧ω✧)
    petFace.textContent = "(✧ω✧)";

    // Display a pet message
    petMessage.textContent = "Yay!";

    // Update the game display
    updatePet();
}

// GIVE YOUR PET LOVE
function lovePet() {

    // Increase happiness by 10
    happiness = happiness + 10;

    // Change the pet's face to:
    // (♥ω♥)
    petFace.textContent = "(♥ω♥)";

    // Display a pet message
    petMessage.textContent = "OwO";

    // Update the game display
    updatePet();
}


// CONNECT BUTTONS TO FUNCTIONS
document.getElementById("feedBtn").addEventListener("click", feedPet);
document.getElementById("playBtn").addEventListener("click", playPet);
document.getElementById("loveBtn").addEventListener("click", lovePet);

// DECREASE FOOD and LOVE OVER TIME
setInterval(function () {

    // Decrease hunger overtime
    hunger = hunger - 1;

    // Decrease happiness overtime
    happiness = happiness - 1;

    // Decrease happiness based on hunger
    if (hunger >= 60) {
        happiness = happiness;
    }
    else if (hunger >= 40) {
        happiness = happiness - 5;
    }
    else {
        happiness = happiness - 10;
    }

    // Check if dead
    deathPet();

    // Update the game display
    updatePet();

}, 1000);// 1000 == 1 Sec

// START THE GAME
updatePet();
