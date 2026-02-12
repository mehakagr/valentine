const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const questionSection = document.getElementById('question-section');
const successSection = document.getElementById('success-section');

const moveButton = () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
};

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButton();
});

yesBtn.addEventListener('click', () => {
    questionSection.classList.add('hidden');
    successSection.classList.remove('hidden');
    for(let i=0; i<80; i++) {
        setTimeout(createHeart, i * 40);
    }
});

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    const types = ['❤️', '💖', '💕', '💗', '💓'];
    heart.innerHTML = types[Math.floor(Math.random() * types.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 15 + 'px';
    const duration = Math.random() * 3 + 2;
    heart.style.animationDuration = duration + 's';
    document.getElementById('bgHearts').appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
}

setInterval(createHeart, 300);