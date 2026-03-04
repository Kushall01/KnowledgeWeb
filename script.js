// Articles.html
document.addEventListener('DOMContentLoaded', () => {
    const backBtn = document.getElementById('backBtn');

    backBtn.addEventListener('click', () => {
        
       
        window.location.href = '/article.html'; 
        
       
    });
});


document.addEventListener('DOMContentLoaded', () => {
    // --- Navigation Links ---
    const navLinks = document.querySelectorAll('.nav-links a, .footer-col ul li a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const text = link.textContent.toLowerCase();
            if (text.includes('home')) {
                window.location.href = 'Body.html';
            } else if (text.includes('article')) {
                window.location.href = 'article.html';
            } else if (text.includes('tutorials')) {
                window.location.href = 'tutorials.html';
            } else if (text.includes('about')) {
                window.location.href = 'about.html';
            } else if (text.includes('contact')) {
                window.location.href = 'contact.html';
            }
        });
    });

    // --- Hero Section Buttons ---
    const exploreBtn = document.querySelector('.explore-btn');
    const learningBtn = document.querySelector('.learning-btn');

    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            window.location.href = 'article.html';
        });
    }

    if (learningBtn) {
        learningBtn.addEventListener('click', () => {
            window.location.href = 'tutorials.html';
        });
    }

    // --- Offer Section Buttons ---
    const readBtn = document.querySelector('.read-btn');
    const viewBtn = document.querySelector('.view-btn');
    const startBtn = document.querySelector('.Start-btn');

    if (readBtn) readBtn.addEventListener('click', () => window.location.href = 'article.html');
    if (viewBtn) viewBtn.addEventListener('click', () => window.location.href = 'tutorials.html');
    if (startBtn) startBtn.addEventListener('click', () => window.location.href = 'Body.html');

    // --- Featured Article Cards ---
    const articleCards = document.querySelectorAll('.Features-card');
    articleCards.forEach((card, index) => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            // Link to specific article pages based on their position
            if (index === 0) window.location.href = 'article1.html';
            if (index === 1) window.location.href = 'article2.html';
            if (index === 2) window.location.href = 'article3.html';
        });
    });

    // --- Popular Tutorial Cards ---
    const tutorialCards = document.querySelectorAll('.Popular-card');
    tutorialCards.forEach((card, index) => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            if (index === 0) window.location.href = 'tutorial1.html';
            if (index === 1) window.location.href = 'tutorial2.html';
        });
    });

    // --- Bottom Call to Action ---
    const joinBtn = document.querySelector('.join-btn');
    if (joinBtn) {
        joinBtn.addEventListener('click', () => {
            window.location.href = 'tutorials.html';
        });
    }
});
