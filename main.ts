
//intializing variables
//images
let images: string[] = [
    "assets/images/0.jpg",
    "assets/images/0.jpg",
    "assets/images/1.jpg",
    "assets/images/1.jpg",
    "assets/images/2.jpg",
    "assets/images/2.jpg",
    "assets/images/3.jpg",
    "assets/images/3.jpg",
    "assets/images/5.jpg",
    "assets/images/5.jpg",
    "assets/images/6.jpg",
    "assets/images/6.jpg",
    "assets/images/7.jpg",
    "assets/images/7.jpg",
    "assets/images/8.jpg",
    "assets/images/8.jpg",
    "assets/images/9.jpg",
    "assets/images/9.jpg",
    "assets/images/10.jpg",
    "assets/images/10.jpg",
];

//sounds 
const flipSound = new Audio("assets/audio/flip.mp3");
const matchedSound = new Audio("assets/audio/good.mp3");
const matchFailedSound = new Audio("assets/audio/fail.mp3");
const windowSound = new Audio("assets/audio/fulltrack.mp3");
const gameOverSound = new Audio("assets/audio/game-over.mp3");

let counter: number = 0;
let isLocked: boolean = false; 
const matchedIndices = new Set<number>();

interface FlippedCard {
    index: number;
    imageSrc: string;
}

let flippedCard1: FlippedCard | null = null;
let flippedCard2: FlippedCard | null = null;

const progressBar:HTMLElement = document.querySelector(".progress-bar") as HTMLElement;

const modal = new (window as any).bootstrap.Modal(document.getElementById("winModal"));

///////////////////////////////////////////////////////////////////////////////////////

function shuffleArray(array: string[]): string[] {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = array[i]!;
        array[i] = array[j]!;  
        array[j] = temp;      
    }
    return array;
}

function getCardElements(): NodeListOf<HTMLImageElement> {
    return document.querySelectorAll(".flippingCards"); 
}

function changeImage(imgElement: HTMLImageElement, index: number): void {
    if (isLocked) return;
    if (matchedIndices.has(index)) return;        
    if (flippedCard1 && flippedCard1.index === index) return;

    flipSound.currentTime = 0; 
    flipSound.play();

    imgElement.src = images[index]!;
    imgElement.width = 100;

    if (!flippedCard1) {
        flippedCard1 = { index, imageSrc: images[index]! };
    } else {
        flippedCard2 = { index, imageSrc: images[index]! };
        isLocked = true;
        setTimeout(checkForMatch, 1000);
    }
}

function updateProgressBar(): void {
    const percentage = counter * 10;
    progressBar.style.width = `${percentage}%`;
    progressBar.textContent = `${percentage}%`;
    progressBar.setAttribute("aria-valuenow", `${percentage}`);
}

function checkForMatch(): void {
    if (flippedCard1 && flippedCard2) {
        if (flippedCard1.imageSrc === flippedCard2.imageSrc) {
            matchedIndices.add(flippedCard1.index);   
            matchedIndices.add(flippedCard2.index);
            counter++;
            updateProgressBar();

            matchedSound.currentTime = 0;
            matchedSound.play();

            if (counter === 10) {
                setTimeout(showWinModal, 500); 
            }
        } else {
            const cards = getCardElements();
            matchFailedSound.currentTime = 0;
            matchFailedSound.play();
            cards[flippedCard1.index]!.src = "assets/images/colored_card_back.png";
            cards[flippedCard2.index]!.src = "assets/images/colored_card_back.png";
        }
        flippedCard1 = null;
        flippedCard2 = null;
        isLocked = false;
    }
}


function showWinModal(): void {
    modal.show();
    gameOverSound.currentTime = 0;
    gameOverSound.play();
}

function restartGame(): void {
    //reset variables
    counter = 0;
    flippedCard1 = null;
    flippedCard2 = null;
    isLocked = false;
    matchedIndices.clear();

    // Reset progress bar
    progressBar.style.width = "0%";
    progressBar.textContent = "0%";
    progressBar.setAttribute("aria-valuenow", "0");

    // Shuffle images and reset all cards
    images = shuffleArray(images);
    const cards = getCardElements();
    cards.forEach(card => {
        card.src = "assets/images/colored_card_back.png";
    });

    // Hide the modal
    modal.hide();
}



window.onload = function () {
    //images = shuffleArray(images);
    //windowSound.play();
};