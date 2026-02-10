/* ============================================
   PythonFun - Badges Page Renderer
   ============================================ */

(function() {
    const progress = new ProgressManager();
    const grid = document.getElementById('badgesGrid');

    grid.innerHTML = BADGES.map(badge => {
        const unlocked = progress.getUnlockedBadges().includes(badge.id);
        return `
            <div class="badge-card ${unlocked ? 'unlocked' : 'locked'}">
                <span class="badge-icon">${badge.emoji}</span>
                <h3>${badge.name}</h3>
                <p>${badge.description}</p>
                <span class="badge-status">${unlocked ? '🔓 Débloqué !' : '🔒 Verrouillé'}</span>
            </div>
        `;
    }).join('');

    // Mini progress bar
    document.getElementById('miniProgress').style.width = progress.getProgressPercentage() + '%';
})();
