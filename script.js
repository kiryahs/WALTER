// Copy token address to clipboard
function copyAddress() {
    const addressElement = document.getElementById('tokenAddress');
    const address = addressElement.value;

    // Try modern clipboard API first
    if (navigator.clipboard) {
        navigator.clipboard.writeText(address).then(() => {
            showCopyFeedback();
        }).catch(() => {
            fallbackCopy(address);
        });
    } else {
        fallbackCopy(address);
    }
}

function fallbackCopy(text) {
    const addressElement = document.getElementById('tokenAddress');
    addressElement.select();
    addressElement.setSelectionRange(0, 99999); // For mobile

    try {
        document.execCommand('copy');
        showCopyFeedback();
    } catch (err) {
        alert('Failed to copy. Please copy manually.');
    }
}

function showCopyFeedback() {
    const btn = event.target;
    const originalHTML = btn.innerHTML;
    btn.innerHTML = 'Copied!';
    btn.style.background = 'linear-gradient(to bottom, #00cc66 0%, #009944 100%)';

    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = 'linear-gradient(to bottom, #cc0066 0%, #990033 100%)';
    }, 2000);
}

function scrollToToken() {
    const tokenSection = document.querySelector('.token-section');
    tokenSection.scrollIntoView({ behavior: 'smooth' });
}

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Fade in animation
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    setTimeout(() => {
        container.style.transition = 'opacity 1s';
        container.style.opacity = '1';
    }, 100);

    // Add click to select on address input
    const addressInput = document.getElementById('tokenAddress');
    addressInput.addEventListener('click', function() {
        this.select();
    });

    // Generate more stars dynamically
    createStars();
});

function createStars() {
    const starsContainer = document.querySelector('.stars');
    const starCount = 80;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.textContent = '+';
        star.style.position = 'absolute';
        star.style.fontSize = Math.random() * 10 + 15 + 'px';
        star.style.color = '#ffff00';
        star.style.textShadow = '0 0 5px #ffff00';
        star.style.fontWeight = 'bold';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animation = `sparkle ${2 + Math.random() * 3}s infinite`;
        star.style.animationDelay = Math.random() * 2 + 's';
        starsContainer.appendChild(star);
    }
}
