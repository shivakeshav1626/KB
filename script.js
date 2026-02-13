// ===== PROPOSAL PAGE LOGIC =====
if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const hintText = document.getElementById('hint-text');
    
    let noClickCount = 0;
    const funnyMessages = [
        "Are you sure? 🥺",
        "Really? Think again! 💭",
        "The YES button is right there! 👈",
        "Come on, you know you want to! 😊",
        "I'll ask again... Will you? 🙏",
        "Pretty please? 🥺👉👈",
        "The YES button is getting lonely! 😢",
        "One more chance! ❤️"
    ];
    
    // YES button click
    if (yesBtn) {
        yesBtn.addEventListener('click', function() {
            // Create celebration effect
            createHearts();
            
            setTimeout(() => {
                window.location.href = 'photo.html';
            }, 1500);
        });
    }
    
    // NO button click - make it move away!
    if (noBtn) {
        noBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            noClickCount++;
            
            // Show funny message
            if (noClickCount <= funnyMessages.length) {
                hintText.textContent = funnyMessages[noClickCount - 1];
            }
            
            // Make No button smaller and Yes button bigger
            const currentNoSize = parseInt(window.getComputedStyle(noBtn).fontSize);
            const currentYesSize = parseInt(window.getComputedStyle(yesBtn).fontSize);
            
            noBtn.style.fontSize = (currentNoSize - 2) + 'px';
            noBtn.style.padding = '12px 30px';
            yesBtn.style.fontSize = (currentYesSize + 3) + 'px';
            yesBtn.style.padding = '22px 60px';
            
            // Move No button to random position
            const x = Math.random() * (window.innerWidth - 200);
            const y = Math.random() * (window.innerHeight - 100);
            
            noBtn.style.position = 'fixed';
            noBtn.style.left = x + 'px';
            noBtn.style.top = y + 'px';
            
            // After 5 clicks, hide the NO button
            if (noClickCount >= 5) {
                noBtn.style.display = 'none';
                hintText.textContent = "Okay, only YES is an option now! 😄❤️";
            }
        });
    }
}

// ===== FLOATING HEARTS ANIMATION =====
function createHearts() {
    const colors = ['#ff6b6b', '#ff8787', '#ffa5a5', '#ffb3ba', '#ffdfba'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight + 'px';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.opacity = '1';
            heart.style.zIndex = '1000';
            heart.style.pointerEvents = 'none';
            heart.style.transition = 'all 3s ease-out';
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.style.top = '-100px';
                heart.style.opacity = '0';
                heart.style.transform = 'rotate(360deg)';
            }, 100);
            
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 100);
    }
}

// ===== BACKGROUND HEARTS ANIMATION FOR PROPOSAL PAGE =====
function animateBackgroundHearts() {
    const heartsContainer = document.querySelector('.hearts-background');
    if (!heartsContainer) return;
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '💕';
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '100%';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.opacity = '0.3';
        heart.style.animation = 'floatUp 6s linear';
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 500);
}

// Add floating hearts CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.3;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Start background animation on proposal page
if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
    animateBackgroundHearts();
}
