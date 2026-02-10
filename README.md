# 🐍 PythonFun - Apprends Python en t'amusant !

Une plateforme web interactive et ludique pour apprendre Python, pensée pour les ados. 20 leçons progressives avec des exercices à code exécutable, des badges à débloquer et un suivi de progression.

## Fonctionnalités

- **20 leçons progressives** : de "Hello World" au projet final (jeu d'aventure)
- **Code exécutable** : un interpréteur Python intégré au navigateur (pas besoin d'installer Python !)
- **Exercices interactifs** : écris du code, exécute-le et valide tes solutions
- **15 badges** à débloquer pour rester motivé
- **Sauvegarde automatique** de la progression (localStorage)
- **100% responsive** : fonctionne sur ordi, tablette et mobile
- **Zéro dépendance** : vanilla HTML/CSS/JS, aucun framework

## Programme des leçons

| # | Leçon | Niveau | Concepts |
|---|-------|--------|----------|
| 1 | Hello World | 🌱 Débutant | `print()`, commentaires |
| 2 | Variables | 🌱 Débutant | Affectation, nommage |
| 3 | Types de données | 🌱 Débutant | `int`, `float`, `str`, `bool`, `type()` |
| 4 | Opérateurs | 🌱 Débutant | Arithmétique, comparaison, logique |
| 5 | Conditions | 🌱 Débutant | `if`, `elif`, `else`, indentation |
| 6 | Boucles | ⚡ Intermédiaire | `for`, `while`, `break`, `continue` |
| 7 | Listes | ⚡ Intermédiaire | Indexation, slicing, méthodes |
| 8 | Fonctions | ⚡ Intermédiaire | `def`, paramètres, `return`, docstrings |
| 9 | Chaînes de caractères | ⚡ Intermédiaire | f-strings, méthodes, `split()`/`join()` |
| 10 | Entrées utilisateur | ⚡ Intermédiaire | `input()`, conversion, validation |
| 11 | Introduction à la POO | 🏛️ Avancé | Concepts objet, classes vs procédural |
| 12 | Classes et Objets | 🏛️ Avancé | `class`, attributs, méthodes |
| 13 | Constructeurs et self | 🏛️ Avancé | `__init__`, `self`, attributs d'instance |
| 14 | Héritage | 🏛️ Avancé | `super()`, surcharge de méthodes |
| 15 | Polymorphisme | 🏛️ Avancé | Duck typing, interfaces implicites |
| 16 | Encapsulation | 👑 Expert | `@property`, attributs privés |
| 17 | Dictionnaires | 👑 Expert | Clés/valeurs, méthodes, imbrication |
| 18 | Exceptions | 👑 Expert | `try`/`except`/`finally`, `raise` |
| 19 | Modules et imports | 👑 Expert | `import`, bibliothèque standard, `__name__` |
| 20 | Projet Final | 👑 Expert | Jeu d'aventure combinant tous les concepts |

## Lancement

Aucune installation requise. Ouvrir `index.html` dans un navigateur web.

```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Ou via un serveur local
python3 -m http.server 8000
```

## Structure du projet

```
pythonfun/
├── index.html              # Page d'accueil
├── lessons.html            # Grille des 20 leçons
├── lesson.html             # Page de leçon dynamique
├── badges.html             # Collection de badges
├── progress.html           # Tableau de bord progression
├── css/
│   └── style.css           # Design system complet
└── js/
    ├── app.js              # Métadonnées, badges, ProgressManager
    ├── python-runner.js    # Interpréteur Python en JS
    ├── confetti.js         # Animation de célébration
    ├── lessons-data.js     # Init du conteneur de leçons
    ├── lessons-1-5.js      # Leçons débutant
    ├── lessons-6-10.js     # Leçons intermédiaire
    ├── lessons-11-15.js    # Leçons avancé
    ├── lessons-16-20.js    # Leçons expert
    ├── lesson-page.js      # Rendu page leçon + éditeur
    ├── lessons-page.js     # Rendu grille des leçons
    ├── badges-page.js      # Rendu page badges
    └── progress-page.js    # Rendu tableau de bord
```

## Technologies

- **HTML5** / **CSS3** / **JavaScript** (vanilla, aucun framework)
- **Interpréteur Python** intégré en JavaScript (supporte `print`, variables, boucles, fonctions, classes, etc.)
- **localStorage** pour la persistance des données
- **Design** : thème sombre, responsive, animations CSS

## Licence

MIT
