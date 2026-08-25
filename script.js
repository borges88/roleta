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
    "5 Agachamentos",
    "Mandar um áudio comprometedor pro noivo"
];

let currentRotation = 0;
let isSpinning = false;

spinBtn.addEventListener('click', () => {
    if (isSpinning) return;
    
    isSpinning = true;
    spinBtn.disabled = true;
    
    // Calculate random spin
    const spinSpins = Math.floor(Math.random() * 5) + 5; // 5 to 9 full spins
    
    // Choose a random winning option beforehand
    const winningIndex = Math.floor(Math.random() * options.length);
    
    // We want the center of the winning slice to end up exactly at the 90-degree pointer.
    // Each slice is 40 degrees, so the center is winningIndex * 40 + 20.
    const targetAngle = winningIndex * 40 + 20;
    
    // Calculate how many degrees we need to add to reach that target
    const targetRotationMod = (targetAngle - 90 + 360) % 360;
    const currentMod = currentRotation % 360;
    
    let spinDegrees = targetRotationMod - currentMod;
    if (spinDegrees <= 0) {
        spinDegrees += 360;
    }
    
    // The total rotation added this time
    const rotationToAdd = (spinSpins * 360) + spinDegrees;
    currentRotation += rotationToAdd;
    
    // Apply rotation
    wheel.style.transform = `rotate(-${currentRotation}deg)`; // Spin counter-clockwise
    
    // The pointer is now on the right side (90 degrees relative to top).
    const normalizedRotation = (currentRotation + 90) % 360;
    
    // Determine the index. Each slice is 40 degrees.
    const sliceIndex = Math.floor(normalizedRotation / 40);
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
