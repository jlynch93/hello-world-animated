// Fancy animated Hello World script
const hello = document.querySelector('.hello');
const world = document.querySelector('.world');
const glow = document.querySelector('.glow');

// Random sparkle positions
function createSparkles() {
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'absolute';
        sparkle.style.width = '4px';
        sparkle.style.height = '4px';
        sparkle.style.backgroundColor = '#fff';
        sparkle.style.borderRadius = '50%';
        sparkle.style.opacity = '0';
        sparkle.style.animation = `sparkle ${Math.random() * 2 + 1}s ease-in-out infinite`; 
        
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        
        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;
        
        document.body.appendChild(sparkle);
    }
}

// Mouse trail effect
const trail = [];
hello.addEventListener('mouseenter', () => {
    hello.style.cursor = 'pointer';
    const originalText = hello.textContent;
    let count = 0;
    
    const interval = setInterval(() => {
        hello.textContent = originalText + '!'.repeat(count % 5 + 1);
        count++;
        if (count > 20) {
            hello.textContent = originalText;
            clearInterval(interval);
        }
    }, 100);
});

// Click animation
window.addEventListener('click', (e) => {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'absolute';
    sparkle.style.left = `${e.clientX - 2}px`;
    sparkle.style.top = `${e.clientY - 2}px`;
    sparkle.style.width = '8px';
    sparkle.style.height = '8px';
    sparkle.style.backgroundColor = '#ff6b6b';
    sparkle.style.borderRadius = '50%';
    sparkle.style.boxShadow = '0 0 10px #ff6b6b';
    sparkle.style.opacity = '1';
    sparkle.style.transition = 'all 0.5s ease';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.style.opacity = '0';
        sparkle.style.transform = 'scale(0.5)';
        sparkle.style.filter = 'blur(5px)';
    }, 0);
    
    setTimeout(() => {
        sparkle.remove();
    }, 500);
});

// Initialize
createSparkles();
