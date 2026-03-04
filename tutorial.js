// Tutorial1.html
let completedSteps = new Set();
const totalSteps = 3;

function toggleStep(stepNumber) {
    const card = document.querySelector(`.step-card[data-step="${stepNumber}"]`);
    
    if (completedSteps.has(stepNumber)) {
        completedSteps.delete(stepNumber);
        card.classList.remove('completed');
    } else {
        completedSteps.add(stepNumber);
        card.classList.add('completed');
    }

    updateUI();
}

function updateUI() {
    const count = completedSteps.size;
    const percentage = (count / totalSteps) * 100;

    // Update Progress Bar
    document.getElementById('progress-fill').style.width = `${percentage}%`;
    document.getElementById('progress-text').innerText = `${count} / ${totalSteps} steps`;

    // Show Completion Banner
    const banner = document.getElementById('completion-banner');
    if (count === totalSteps) {
        banner.classList.remove('hidden');
    } else {
        banner.classList.add('hidden');
    }
}

// Back Button Navigation
document.getElementById('backBtn').addEventListener('click', () => {
    window.location.href = 'tutorials.html'; 
});

