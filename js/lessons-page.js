/* ============================================
   PythonFun - Lessons Grid Page Renderer
   ============================================ */

(function() {
    const progress = new ProgressManager();
    const grid = document.getElementById('lessonsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    const levelLabels = {
        beginner: '🌱 Débutant',
        intermediate: '⚡ Intermédiaire',
        advanced: '🏛️ Avancé',
        expert: '👑 Expert'
    };

    function renderLessons(filter = 'all') {
        const filtered = filter === 'all' ? LESSONS : LESSONS.filter(l => l.level === filter);
        grid.innerHTML = filtered.map((lesson, idx) => `
            <a href="lesson.html?id=${lesson.id}" class="lesson-card ${progress.isLessonCompleted(lesson.id) ? 'completed' : ''}" style="--delay: ${idx}">
                <span class="lesson-number level-${lesson.level}">${lesson.id}</span>
                <h3>${lesson.emoji} ${lesson.title}</h3>
                <p>${lesson.description}</p>
                <div class="lesson-card-footer">
                    <span class="lesson-level-tag level-${lesson.level}">${levelLabels[lesson.level]}</span>
                    ${progress.isExerciseCompleted(lesson.id) ? '<span style="color: var(--color-success); font-size: 0.85rem;">Exercice réussi ✅</span>' : ''}
                </div>
            </a>
        `).join('');
    }

    renderLessons();

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderLessons(btn.dataset.filter);
        });
    });

    // Mini progress bar
    document.getElementById('miniProgress').style.width = progress.getProgressPercentage() + '%';
})();
