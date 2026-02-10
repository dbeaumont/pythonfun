/* ============================================
   PythonFun - Core Application Logic
   ============================================ */

// --- Lessons Metadata ---
const LESSONS = [
    { id: 1, title: "Hello World", emoji: "👋", description: "Ton premier programme Python", level: "beginner" },
    { id: 2, title: "Variables", emoji: "📦", description: "Stocker des données dans des boîtes", level: "beginner" },
    { id: 3, title: "Types de données", emoji: "🏷️", description: "int, float, str, bool et plus", level: "beginner" },
    { id: 4, title: "Opérateurs", emoji: "🔢", description: "Calculs et comparaisons", level: "beginner" },
    { id: 5, title: "Conditions", emoji: "🔀", description: "if, elif, else - prendre des décisions", level: "beginner" },
    { id: 6, title: "Boucles", emoji: "🔁", description: "for et while - répéter des actions", level: "intermediate" },
    { id: 7, title: "Listes", emoji: "📋", description: "Collections ordonnées de données", level: "intermediate" },
    { id: 8, title: "Fonctions", emoji: "⚙️", description: "Organiser et réutiliser ton code", level: "intermediate" },
    { id: 9, title: "Chaînes de caractères", emoji: "✂️", description: "Manipuler du texte comme un pro", level: "intermediate" },
    { id: 10, title: "Entrées utilisateur", emoji: "⌨️", description: "Interagir avec l'utilisateur", level: "intermediate" },
    { id: 11, title: "Introduction à la POO", emoji: "🧱", description: "Découvrir la programmation objet", level: "advanced" },
    { id: 12, title: "Classes et Objets", emoji: "🏗️", description: "Créer tes propres types", level: "advanced" },
    { id: 13, title: "Constructeurs et self", emoji: "🔧", description: "Initialiser tes objets", level: "advanced" },
    { id: 14, title: "Héritage", emoji: "🌳", description: "Réutiliser du code entre classes", level: "advanced" },
    { id: 15, title: "Polymorphisme", emoji: "🎭", description: "Un même nom, plusieurs comportements", level: "advanced" },
    { id: 16, title: "Encapsulation", emoji: "🔒", description: "Protéger les données de tes objets", level: "expert" },
    { id: 17, title: "Dictionnaires", emoji: "📖", description: "Associer clés et valeurs", level: "expert" },
    { id: 18, title: "Exceptions", emoji: "🛡️", description: "Gérer les erreurs avec élégance", level: "expert" },
    { id: 19, title: "Modules et imports", emoji: "📦", description: "Organiser un vrai projet Python", level: "expert" },
    { id: 20, title: "Projet Final", emoji: "🏆", description: "Un jeu d'aventure complet !", level: "expert" }
];

// --- Badges ---
const BADGES = [
    { id: "first_step", name: "Premier Pas", emoji: "👣", description: "Complète ta première leçon", condition: p => p.completedLessons.length >= 1 },
    { id: "beginner", name: "Apprenti Python", emoji: "🌱", description: "Complète les 5 leçons débutant", condition: p => [1,2,3,4,5].every(id => p.completedLessons.includes(id)) },
    { id: "intermediate", name: "Développeur en herbe", emoji: "⚡", description: "Complète les 5 leçons intermédiaire", condition: p => [6,7,8,9,10].every(id => p.completedLessons.includes(id)) },
    { id: "advanced", name: "Architecte Objet", emoji: "🏛️", description: "Complète les 5 leçons avancé", condition: p => [11,12,13,14,15].every(id => p.completedLessons.includes(id)) },
    { id: "expert", name: "Maître Python", emoji: "👑", description: "Complète les 5 leçons expert", condition: p => [16,17,18,19,20].every(id => p.completedLessons.includes(id)) },
    { id: "first_exercise", name: "Code Runner", emoji: "🏃", description: "Réussis ton premier exercice", condition: p => p.completedExercises.length >= 1 },
    { id: "five_exercises", name: "Codeur Assidu", emoji: "💪", description: "Réussis 5 exercices", condition: p => p.completedExercises.length >= 5 },
    { id: "ten_exercises", name: "Machine à coder", emoji: "🤖", description: "Réussis 10 exercices", condition: p => p.completedExercises.length >= 10 },
    { id: "loop_master", name: "Maître des boucles", emoji: "🔄", description: "Complète la leçon sur les boucles", condition: p => p.completedExercises.includes(6) },
    { id: "list_ninja", name: "Ninja des listes", emoji: "🥷", description: "Complète la leçon sur les listes", condition: p => p.completedExercises.includes(7) },
    { id: "oop_explorer", name: "Explorateur POO", emoji: "🧭", description: "Complète l'intro à la POO", condition: p => p.completedExercises.includes(11) },
    { id: "bug_hunter", name: "Chasseur de bugs", emoji: "🐛", description: "Complète la leçon sur les exceptions", condition: p => p.completedExercises.includes(18) },
    { id: "halfway", name: "Mi-parcours", emoji: "🏁", description: "Complète 10 leçons", condition: p => p.completedLessons.length >= 10 },
    { id: "completionist", name: "Complétionniste", emoji: "🌟", description: "Complète les 20 leçons", condition: p => p.completedLessons.length >= 20 },
    { id: "python_master", name: "Pythonista", emoji: "🐍", description: "Réussis les 20 exercices", condition: p => p.completedExercises.length >= 20 }
];

// --- Progress Manager ---
class ProgressManager {
    constructor() {
        this.data = this.load();
    }

    load() {
        try {
            const saved = localStorage.getItem('pythonfun_progress');
            if (saved) return JSON.parse(saved);
        } catch (e) { /* ignore */ }
        return { completedLessons: [], completedExercises: [], unlockedBadges: [] };
    }

    save() {
        localStorage.setItem('pythonfun_progress', JSON.stringify(this.data));
    }

    completeLesson(id) {
        if (!this.data.completedLessons.includes(id)) {
            this.data.completedLessons.push(id);
            this.save();
        }
        return this.checkBadges();
    }

    completeExercise(id) {
        if (!this.data.completedExercises.includes(id)) {
            this.data.completedExercises.push(id);
            this.save();
        }
        this.completeLesson(id);
        return this.checkBadges();
    }

    checkBadges() {
        const newBadges = [];
        for (const badge of BADGES) {
            if (!this.data.unlockedBadges.includes(badge.id) && badge.condition(this.data)) {
                this.data.unlockedBadges.push(badge.id);
                newBadges.push(badge);
            }
        }
        if (newBadges.length > 0) this.save();
        return newBadges;
    }

    isLessonCompleted(id) {
        return this.data.completedLessons.includes(id);
    }

    isExerciseCompleted(id) {
        return this.data.completedExercises.includes(id);
    }

    getCompletedLessons() {
        return this.data.completedLessons;
    }

    getCompletedExercises() {
        return this.data.completedExercises;
    }

    getUnlockedBadges() {
        return this.data.unlockedBadges;
    }

    getProgressPercentage() {
        return Math.round((this.data.completedLessons.length / LESSONS.length) * 100);
    }

    reset() {
        this.data = { completedLessons: [], completedExercises: [], unlockedBadges: [] };
        this.save();
    }
}

// --- Lessons Content Container ---
const LESSONS_CONTENT = {};
