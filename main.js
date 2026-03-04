// Tutorials.js

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. GLOBAL NAVIGATION (Navbar & Footer) ---
    const navLinks = document.querySelectorAll('.nav-links a, .footer-col ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const text = link.textContent.toLowerCase().trim();
            if (text.includes('home')) window.location.href = 'Body.html';
            else if (text.includes('articles')) window.location.href = 'article.html';
            else if (text.includes('tutorials')) window.location.href = 'tutorials.html';
            // Add paths for About/Contact if you have those files
        });
    });

    // --- 2. HERO & OFFER SECTION BUTTONS (From Body.html) ---
    const setupButton = (selector, path) => {
        const btn = document.querySelector(selector);
        if (btn) btn.onclick = () => window.location.href = path;
    };

    setupButton('.explore-btn', 'article.html');
    setupButton('.learning-btn', 'tutorials.html');
    setupButton('.read-btn', 'article.html');
    setupButton('.view-btn', 'tutorials.html');
    setupButton('.join-btn', 'tutorials.html'); // Footer CTA

    // --- 3. FEATURED ARTICLES (From Body.html) ---
    const featuredCards = document.querySelectorAll('.Features-card');
    const featuredPaths = ['article1.html', 'article2.html', 'article3.html'];
    featuredCards.forEach((card, i) => {
        card.style.cursor = 'pointer';
        card.onclick = () => window.location.href = featuredPaths[i];
    });

    // --- 4. ARTICLE LIST CARDS (From article.html) ---
    const articleCards = document.querySelectorAll('.article-card');
    const articlePaths = [
        'article1.html', 'article2.html', 'article3.html', 
        'article4.html', 'article5.html', 'article6.html'
    ];
    articleCards.forEach((card, i) => {
        card.style.cursor = 'pointer';
        card.onclick = () => window.location.href = articlePaths[i];
    });

    // --- 5. POPULAR TUTORIALS (From Body.html & tutorials.html) ---
    // Works for both the homepage cards and the tutorials page cards
    const tutorialCards = document.querySelectorAll('.Popular-card, .tutorial-card');
    const tutorialPaths = ['tutorial1.html', 'tutorial2.html', 'tutorial3.html'];
    tutorialCards.forEach((card, i) => {
        card.style.cursor = 'pointer';
        card.onclick = () => window.location.href = tutorialPaths[i];
    });
});