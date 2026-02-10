/* ============================================
   PythonFun - Single Lesson Page Renderer
   ============================================ */

(function() {
    const params = new URLSearchParams(window.location.search);
    const lessonId = parseInt(params.get('id'));

    if (!lessonId || lessonId < 1 || lessonId > LESSONS.length) {
        document.querySelector('.lesson-container').innerHTML = '<h1>Leçon introuvable</h1><p><a href="lessons.html">Retour aux leçons</a></p>';
        return;
    }

    const lesson = LESSONS[lessonId - 1];
    const content = LESSONS_CONTENT[lessonId];
    const progress = new ProgressManager();

    if (!content) {
        document.querySelector('.lesson-container').innerHTML = '<h1>Contenu en cours de création...</h1><p><a href="lessons.html">Retour aux leçons</a></p>';
        return;
    }

    // Build breadcrumb
    const levelLabels = { beginner: '🌱 Débutant', intermediate: '⚡ Intermédiaire', advanced: '🏛️ Avancé', expert: '👑 Expert' };

    const container = document.querySelector('.lesson-container');
    container.innerHTML = `
        <div class="lesson-breadcrumb">
            <a href="lessons.html">📚 Leçons</a>
            <span>›</span>
            <span>${levelLabels[lesson.level]}</span>
            <span>›</span>
            <span>Leçon ${lesson.id}</span>
        </div>

        <div class="lesson-title-section">
            <h1>${lesson.emoji} ${lesson.title}</h1>
            <div class="lesson-meta">
                <span>${levelLabels[lesson.level]}</span>
                <span>Leçon ${lesson.id} / ${LESSONS.length}</span>
                ${progress.isLessonCompleted(lessonId) ? '<span style="color: var(--color-success);">✅ Complétée</span>' : ''}
            </div>
        </div>

        <div class="lesson-content">
            ${content.html}
        </div>

        <div class="exercise-section" id="exerciseSection">
            <div class="exercise-header">
                <h2>🏋️ Exercice pratique</h2>
                ${progress.isExerciseCompleted(lessonId) ? '<span class="btn btn-sm btn-success">✅ Réussi</span>' : ''}
            </div>
            <div class="exercise-description">
                ${content.exercise.description}
            </div>
            <div class="code-editor-wrapper">
                <textarea class="code-editor" id="codeEditor" spellcheck="false" placeholder="Écris ton code Python ici...">${content.exercise.starterCode}</textarea>
            </div>
            <div class="editor-actions">
                <button class="btn btn-primary" id="btnRun" onclick="runCode()">
                    ▶️ Exécuter
                </button>
                <button class="btn btn-success" id="btnValidate" onclick="validateCode()">
                    ✅ Valider
                </button>
                <button class="btn btn-secondary" id="btnHint" onclick="showHint()">
                    💡 Indice
                </button>
                <button class="btn btn-secondary" id="btnReset" onclick="resetCode()">
                    🔄 Réinitialiser
                </button>
            </div>
            <div class="output-console" id="outputConsole">
                <div class="output-header">
                    <span>📺 Console de sortie</span>
                    <span id="outputStatus"></span>
                </div>
                <div class="output-body" id="outputBody"></div>
            </div>
            <div class="validation-result" id="validationResult"></div>
            <div class="validation-result" id="hintBox" style="background: rgba(59, 130, 246, 0.1); border: 1px solid rgba(59, 130, 246, 0.3); color: var(--text-secondary);"></div>
        </div>

        <div class="lesson-nav">
            ${lessonId > 1 ? `<a href="lesson.html?id=${lessonId - 1}">⬅️ Leçon ${lessonId - 1}: ${LESSONS[lessonId - 2].title}</a>` : '<span></span>'}
            ${lessonId < LESSONS.length ? `<a href="lesson.html?id=${lessonId + 1}">Leçon ${lessonId + 1}: ${LESSONS[lessonId].title} ➡️</a>` : '<span></span>'}
        </div>
    `;

    // Update page title
    document.title = `${lesson.emoji} ${lesson.title} - PythonFun`;

    // Mini progress bar
    const pct = progress.getProgressPercentage();
    document.getElementById('miniProgress').style.width = pct + '%';

    // Tab key support in editor
    const editor = document.getElementById('codeEditor');
    editor.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = this.selectionStart;
            const end = this.selectionEnd;
            this.value = this.value.substring(0, start) + '    ' + this.value.substring(end);
            this.selectionStart = this.selectionEnd = start + 4;
        }
    });

    // --- Code Execution ---
    window.runCode = function() {
        const code = document.getElementById('codeEditor').value;
        const console_el = document.getElementById('outputConsole');
        const body = document.getElementById('outputBody');
        const status = document.getElementById('outputStatus');

        console_el.classList.add('visible');

        try {
            const result = pythonRunner.run(code);
            if (result.success) {
                body.className = 'output-body success';
                body.textContent = result.output || '(Aucune sortie)';
                status.textContent = '✅ Exécution réussie';
            } else {
                body.className = 'output-body error';
                body.textContent = result.error + (result.output ? '\n\nSortie avant erreur:\n' + result.output : '');
                status.textContent = '❌ Erreur';
            }
        } catch (e) {
            body.className = 'output-body error';
            body.textContent = 'Erreur: ' + e.message;
            status.textContent = '❌ Erreur';
        }
    };

    // --- Code Validation ---
    window.validateCode = function() {
        const code = document.getElementById('codeEditor').value;
        const resultDiv = document.getElementById('validationResult');

        // First run the code to check for errors
        const runResult = pythonRunner.run(code);

        // Show output
        const console_el = document.getElementById('outputConsole');
        const body = document.getElementById('outputBody');
        const status = document.getElementById('outputStatus');
        console_el.classList.add('visible');

        if (runResult.success) {
            body.className = 'output-body success';
            body.textContent = runResult.output || '(Aucune sortie)';
            status.textContent = '✅ Exécution réussie';
        } else {
            body.className = 'output-body error';
            body.textContent = runResult.error;
            status.textContent = '❌ Erreur';
        }

        // Then validate with pattern matching
        const validation = content.exercise.validate(code, runResult.output || '');

        resultDiv.classList.add('visible');

        if (validation.success) {
            resultDiv.className = 'validation-result visible success';
            resultDiv.innerHTML = `<span class="validation-icon">🎉</span> ${validation.message}`;

            // Save progress
            const newBadges = progress.completeExercise(lessonId);

            // Update mini progress
            document.getElementById('miniProgress').style.width = progress.getProgressPercentage() + '%';

            // Show confetti for new badges
            if (newBadges.length > 0 && typeof launchConfetti === 'function') {
                launchConfetti();
                setTimeout(() => {
                    alert('🏆 Nouveau badge débloqué !\n\n' + newBadges.map(b => `${b.emoji} ${b.name} - ${b.description}`).join('\n'));
                }, 500);
            }
        } else {
            resultDiv.className = 'validation-result visible failure';
            resultDiv.innerHTML = `<span class="validation-icon">💪</span> ${validation.message}`;
        }
    };

    // --- Hint ---
    window.showHint = function() {
        const hintBox = document.getElementById('hintBox');
        if (hintBox.classList.contains('visible')) {
            hintBox.classList.remove('visible');
        } else {
            hintBox.classList.add('visible');
            hintBox.innerHTML = `<strong>💡 Indice :</strong><br>${content.exercise.hint}`;
        }
    };

    // --- Reset ---
    window.resetCode = function() {
        document.getElementById('codeEditor').value = content.exercise.starterCode;
        document.getElementById('outputConsole').classList.remove('visible');
        document.getElementById('validationResult').classList.remove('visible');
        document.getElementById('hintBox').classList.remove('visible');
    };
})();
