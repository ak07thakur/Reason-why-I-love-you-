// --- 💖 CUSTOMIZATION AREA 💖 ---
// 1. EDIT YOUR REASONS HERE (Feel free to use more emojis!)
const reasons = [
    "Because of your laugh... 😂",
    "The way your eyes sparkle ✨",
    "How you always have my back 🤝",
    "You're the kindest person I've ever met 💖",
    "You make me feel safe... 🏡",
    "And... I just do! 🥰" // This last one will glow!
];

// 2. UPDATED: A sequence of questions must be answered!
const questions = [
    "Ready for endless cuddles? 🥰",
    "Am I your favorite person? 😉",
    "Should we plan our next adventure right now? 🗺️",
    "Will you save the last bite for me? 🍕",
    "Do you think about me all day? 🤔",
    "Can I claim your side of the bed? 👑",
    "Are you ready for a lifetime of inside jokes? 😂",
    "Did you smile when you saw this? 😊",
    "Is there anyone else you'd rather be with? 🙈",
    "Should we kiss right now? 😘",
    "Are you stuck with me forever? 😇",
    "Do you love me too? ❤️" // The ultimate final question!
];
// --- 💔 END OF CUSTOMIZATION 💔 ---

// Get all the screens and elements
const introScreen = document.getElementById('intro-screen');
const reasonsScreen = document.getElementById('reasons-screen');
const questionScreen = document.getElementById('question-screen');
const finalMessageScreen = document.getElementById('final-message-screen');

const startHeart = document.getElementById('start-heart');
const reasonsList = document.getElementById('reasons-list');
const questionText = document.getElementById('question-text');
const yesButton = document.getElementById('yes-button');
const noButton = document.getElementById('no-button');
const song = document.getElementById('love-song');
const heartsContainer = document.querySelector('.hearts-container');
const mouseTrailContainer = document.getElementById('mouse-trail-container');

let yesButtonScale = 1; 
let currentQuestionIndex = 0; // NEW: Tracks which question we are on

// --- Functions ---

function startExperience() {
    introScreen.classList.add('hidden');
    reasonsScreen.classList.remove('hidden');
    
    if (song.src && song.src !== window.location.href) {
        song.play().catch(e => console.error("Song play failed:", e));
    }

    createHearts(30);
    displayReasons();
}

function displayReasons() {
    let delay = 1000; 

    reasons.forEach((reason, index) => {
        setTimeout(() => {
            const card = document.createElement('div');
            card.classList.add('reason-card');
            card.textContent = reason;

            if (index === reasons.length - 1) {
                card.classList.add('featured');
            }

            reasonsList.appendChild(card);
        }, index * delay);
    });

    const totalTime = (reasons.length * delay) + 500;
    setTimeout(displayQuestionSequence, totalTime); // Call sequence starter
}

// RENAMED/UPDATED: Displays the current question in the sequence
function displayQuestionSequence() {
    questionScreen.classList.remove('hidden');
    reasonsScreen.classList.add('hidden'); // Ensure reasons are hidden if coming from previous question

    // Update the question number title for context
    const totalQuestions = questions.length;
    document.getElementById('question-screen').querySelector('h2').textContent = 
        `Question ${currentQuestionIndex + 1} of ${totalQuestions}:`;

    // Set the question text
    questionText.textContent = questions[currentQuestionIndex];

    // Reset 'No' button position and 'Yes' button size for the new question
    noButton.style.top = 'unset';
    noButton.style.left = 'unset';
}

// NEW: Handles the 'Yes' click logic
function handleYesClick() {
    if (currentQuestionIndex < questions.length - 1) {
        // Not the last question: advance to the next one
        currentQuestionIndex++;
        
        // Reset the 'Yes' button growth slightly for the new question
        yesButtonScale = 1;
        yesButton.style.transform = `scale(1)`;
        yesButton.style.padding = `15px 30px`;
        yesButton.style.fontSize = `1.5rem`;

        displayQuestionSequence();
    } else {
        // Last question answered: show final message!
        showFinalMessage();
    }
}

function showFinalMessage() {
    questionScreen.classList.add('hidden');
    finalMessageScreen.classList.remove('hidden');
}

// ... (createHearts, moveNoButton, createTrailHeart functions remain the same) ...

// THE MAGIC: Move the 'No' button AND grow the 'Yes' button!
function moveNoButton() {
    // Part A: Move 'No' Button
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const buttonWidth = noButton.clientWidth;
    const buttonHeight = noButton.clientHeight;

    let newX = Math.random() * (screenWidth - buttonWidth);
    let newY = Math.random() * (screenHeight - buttonHeight);

    const yesButtonRect = yesButton.getBoundingClientRect();
    if (newX > yesButtonRect.left - buttonWidth && 
        newX < yesButtonRect.right &&
        newY > yesButtonRect.top - buttonHeight &&
        newY < yesButtonRect.bottom) {
        
        moveNoButton();
        return;
    }
    
    noButton.style.left = `${newX}px`;
    noButton.style.top = `${newY}px`;

    // Part B: Grow the 'Yes' Button
    yesButtonScale += 0.2; 
    yesButton.style.transform = `scale(${yesButtonScale})`;
    
    let currentPaddingX = 30 + (yesButtonScale - 1) * 10;
    let currentPaddingY = 15 + (yesButtonScale - 1) * 5;
    yesButton.style.padding = `${currentPaddingY}px ${currentPaddingX}px`;
    yesButton.style.fontSize = `${1.5 + (yesButtonScale - 1) * 0.2}rem`;
}

function createHearts(count) { /* Function unchanged */
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤';
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.fontSize = `${Math.random() * 1 + 0.5}rem`;
        heart.style.animationDelay = `${Math.random() * 10}s`;
        heart.style.opacity = '0';
        heartsContainer.appendChild(heart);
    }
}

function createTrailHeart(e) { /* Function unchanged */
    const pos = e.pageX ? e : e.touches[0];
    
    const heart = document.createElement('div');
    heart.classList.add('trail-heart');
    heart.innerHTML = '💖';
    
    heart.style.left = `${pos.pageX - 10}px`;
    heart.style.top = `${pos.pageY - 10}px`;
    
    mouseTrailContainer.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 1000);
}


// --- Event Listeners ---
startHeart.addEventListener('click', startExperience); 

// UPDATED: 'Yes' button calls the handler to check the sequence
yesButton.addEventListener('click', handleYesClick); 

noButton.addEventListener('mouseover', moveNoButton);
noButton.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

document.addEventListener('mousemove', createTrailHeart);
document.addEventListener('touchmove', createTrailHeart);
