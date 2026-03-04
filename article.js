document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Redirects for Article Buttons
    const articleNavLinks = document.querySelectorAll('.nav-links a');
    articleNavLinks.forEach(link => {
        if (link.textContent === 'Articles') {
            link.href = 'article.html';
        }
    });

    // 2. Homepage Hero & Feature Buttons
    const exploreBtn = document.querySelector('.explore-btn');
    const readBtn = document.querySelector('.read-btn');
    
    if (exploreBtn) exploreBtn.onclick = () => window.location.href = 'article.html';
    if (readBtn) readBtn.onclick = () => window.location.href = 'article.html';

    // 3. Homepage "Featured Articles" Cards
    const featuredCards = document.querySelectorAll('.Features-card');
    const featuredLinks = ['article1.html', 'article2.html', 'article3.html'];

    featuredCards.forEach((card, index) => {
        card.style.cursor = 'pointer';
        card.onclick = () => {
            if (featuredLinks[index]) {
                window.location.href = featuredLinks[index];
            }
        };
    });

    // 4. Article List Page Cards (article.html)
    const articleListCards = document.querySelectorAll('.article-card');
    const listLinks = [
        'article1.html', 
        'article2.html', 
        'article3.html', 
        'article4.html', 
        'article5.html', 
        'article6.html'  
    ];

    articleListCards.forEach((card, index) => {
        card.style.cursor = 'pointer';
        card.onclick = () => {
            if (listLinks[index]) {
                window.location.href = listLinks[index];
            }
        };
    });

    // 5. Category Buttons (article.html)
    
    const categoryButtons = document.querySelectorAll('.Article-btn');
    categoryButtons.forEach(btn => {
        btn.onclick = () => {
            console.log("Filtering by category:", btn.textContent);
            
        };
    });
});