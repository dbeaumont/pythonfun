/* ============================================
   PythonFun - Progress Dashboard Renderer
   ============================================ */

(function() {
    const progress = new ProgressManager();
    const container = document.getElementById('progressContent');

    const completedLessons = progress.getCompletedLessons().length;
    const completedExercises = progress.getCompletedExercises().length;
    const unlockedBadges = progress.getUnlockedBadges().length;
    const pct = progress.getProgressPercentage();

    const levelLabels = {
        beginner: '🌱 Débutant',
        intermediate: '⚡ Intermédiaire',
        advanced: '🏛️ Avancé',
        expert: '👑 Expert'
    };

    container.innerHTML = `
        <div class="progress-overview">
            <div class="progress-stat-card">
                <div class="progress-stat-number">${completedLessons}</div>
                <div class="progress-stat-label">Leçons complétées sur ${LESSONS.length}</div>
            </div>
            <div class="progress-stat-card">
                <div class="progress-stat-number">${completedExercises}</div>
                <div class="progress-stat-label">Exercices réussis sur ${LESSONS.length}</div>
            </div>
            <div class="progress-stat-card">
                <div class="progress-stat-number">${unlockedBadges}</div>
                <div class="progress-stat-label">Badges débloqués sur ${BADGES.length}</div>
            </div>
        </div>

        <div class="progress-bar-container">
            <div class="progress-bar-label">
                <span>Progression globale</span>
                <span>${pct}%</span>
            </div>
            <div class="progress-bar">
                <div class="progress-bar-fill" style="width: ${pct}%"></div>
            </div>
        </div>

        <div class="progress-lessons-list">
            <h2>📋 Détail des leçons</h2>
            ${LESSONS.map(lesson => {
                const lessonDone = progress.isLessonCompleted(lesson.id);
                const exerciseDone = progress.isExerciseCompleted(lesson.id);
                return `
                    <a href="lesson.html?id=${lesson.id}" class="progress-lesson-item" style="text-decoration: none; color: inherit;">
                        <span class="progress-lesson-status">${lessonDone ? '✅' : '⬜'}</span>
                        <div class="progress-lesson-info">
                            <h4>${lesson.emoji} Leçon ${lesson.id} - ${lesson.title}</h4>
                            <span>${levelLabels[lesson.level]} ${exerciseDone ? '| Exercice réussi ✅' : ''}</span>
                        </div>
                    </a>
                `;
            }).join('')}
        </div>

        <div style="text-align: center; margin-top: var(--space-2xl);">
            <button class="btn btn-secondary" onclick="if(confirm('Remettre toute la progression à zéro ?')) { new ProgressManager().reset(); location.reload(); }">
                🗑️ Réinitialiser la progression
            </button>
        </div>
    `;

    // Mini progress bar
    document.getElementById('miniProgress').style.width = pct + '%';
})();
