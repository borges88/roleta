const wheel = document.getElementById('wheel');
const spinBtn = document.getElementById('spin-btn');
const modal = document.getElementById('result-modal');
const resultText = document.getElementById('result-text');
const closeModalBtn = document.getElementById('close-modal-btn');

// Define the options based on the wheel slices (in clockwise order starting from top)
const options = [
    "Selfie com as convidadas",
    "Beba um shot",
    "Faz o quadradinho de 8",
    "Canta uma música",
    "Verdade ou consequência",
    "Spoiler sobre o casamento",
    "Duas verdades e uma mentira",
    "5 Agachamentos"
];

let currentRotation = 0;
let isSpinning = false;

spinBtn.addEventListener('click', () => {
    if (isSpinning) return;
    
    isSpinning = true;
    spinBtn.disabled = true;
    
    // Calculate random spin
    const spinSpins = Math.floor(Math.random() * 5) + 5; // 5 to 9 full spins
    const spinDegrees = Math.floor(Math.random() * 360);
    
    // The total rotation added this time
    const rotationToAdd = (spinSpins * 360) + spinDegrees;
    currentRotation += rotationToAdd;
    
    // Apply rotation
    wheel.style.transform = `rotate(-${currentRotation}deg)`; // Spin counter-clockwise so options pass under pointer naturally
    
    // Calculate which option wins
    // Because we rotate the wheel *counter-clockwise* by X degrees,
    // the pointer (at 0 degrees, top) effectively moves *clockwise* around the wheel.
    // The top of the wheel (slice 0) starts at 0 to 45 deg.
    // Since pointer is at top (-90deg in standard math, but in our CSS slice 0 is at 0-45 relative to center right).
    // Wait, in CSS conic-gradient, 0deg starts at the TOP (12 o'clock) and goes clockwise.
    // Slice 0 (Selfie) is 0-45deg. 
    // If we rotate wheel by -X deg, slice 0 moves left. The pointer is fixed at top (0deg).
    // To find what's at 0deg now:
    // Normalize current rotation to 0-359
    const normalizedRotation = currentRotation % 360;
    
    // Determine the index. Each slice is 45 degrees.
    const sliceIndex = Math.floor(normalizedRotation / 45);
    const winningOption = options[sliceIndex];
    
    // Wait for the animation to finish (5 seconds as defined in CSS)
    setTimeout(() => {
        isSpinning = false;
        spinBtn.disabled = false;
        showResult(winningOption);
    }, 5000);
});

function showResult(option) {
    resultText.textContent = option;
    modal.classList.remove('hidden');
    
    // Trigger confetti
    fireConfetti();
}

closeModalBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
});

function fireConfetti() {
    var duration = 3000;
    var end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#169b62', '#ffffff', '#69d5a3']
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#169b62', '#ffffff', '#69d5a3']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}
