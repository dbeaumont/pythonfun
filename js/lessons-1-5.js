// ============================================================================
// LESSONS 1-5 : Les bases de Python
// Plateforme éducative Python pour adolescents (contenu en français)
// ============================================================================


// ============================================================================
// LEÇON 1 : Hello World — print(), premier programme, commentaires
// ============================================================================
LESSONS_CONTENT[1] = {
    html: `
        <h2>Ton premier programme Python</h2>

        <p>Bienvenue dans le monde de la programmation ! Aujourd'hui, tu vas écrire ton
        <strong>tout premier programme</strong>. Et devine quoi ? Il ne fait qu'une seule
        chose : afficher un message à l'écran. Ça a l'air simple, mais c'est comme ça que
        <em>tous</em> les programmeurs ont commencé, même ceux qui bossent chez Google ou
        qui créent des jeux vidéo.</p>

        <h3>La fonction <code>print()</code></h3>

        <p>En Python, pour afficher quelque chose à l'écran, on utilise la fonction
        <code>print()</code>. C'est comme un haut-parleur : tu lui donnes un message,
        et il le crie à l'écran.</p>

<pre><code>print("Hello, World!")
print("Je suis un programme Python !")
print("J'ai 15 ans et je code déjà.")</code></pre>

        <p>Chaque ligne est une <strong>instruction</strong>. Python les exécute une par une,
        de haut en bas, comme si tu lisais un livre.</p>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>Le texte entre guillemets s'appelle une <strong>chaîne de caractères</strong>
            (ou <em>string</em> en anglais). Tu peux utiliser des guillemets doubles
            <code>"..."</code> ou simples <code>'...'</code>, les deux fonctionnent !</p>
        </div>

        <h3>Les guillemets : doubles ou simples ?</h3>

        <p>Python accepte les deux styles de guillemets. Choisis celui que tu préfères,
        mais reste cohérent dans ton code :</p>

<pre><code>print("Bonjour avec des guillemets doubles")
print('Bonjour avec des guillemets simples')

# Pratique quand le texte contient une apostrophe :
print("L'aventure commence !")
print('Il a dit "salut" en partant.')</code></pre>

        <h3>Les commentaires</h3>

        <p>Un <strong>commentaire</strong>, c'est une note que tu laisses dans ton code
        pour toi-même ou pour d'autres programmeurs. Python ignore complètement les
        commentaires — ils ne sont pas exécutés. On les écrit avec le symbole
        <code>#</code>.</p>

<pre><code># Ceci est un commentaire, Python l'ignore
print("Ceci sera affiché")  # Commentaire en fin de ligne

# On peut commenter plusieurs lignes :
# Ligne 1 du commentaire
# Ligne 2 du commentaire</code></pre>

        <p>Pense aux commentaires comme des post-its que tu colles sur ton code.
        Ils t'aident à te souvenir de <em>pourquoi</em> tu as écrit quelque chose,
        surtout quand tu relis ton code des semaines plus tard.</p>

        <div class="info-box important">
            <div class="info-box-title">Important</div>
            <p>Un bon programmeur commente son code. Pas besoin de commenter chaque ligne,
            mais explique les passages qui ne sont pas évidents. Ton futur toi te remerciera !</p>
        </div>

        <h3>Afficher plusieurs choses avec <code>print()</code></h3>

        <p>Tu peux passer plusieurs éléments à <code>print()</code> en les séparant
        par des virgules. Python ajoutera automatiquement un espace entre chaque élément :</p>

<pre><code>print("Mon âge :", 15)
print("Python", "est", "génial", "!")
print("2 + 3 =", 2 + 3)</code></pre>

        <p>Résultat :</p>

<pre><code>Mon âge : 15
Python est génial !
2 + 3 = 5</code></pre>

        <div class="info-box python-tip">
            <div class="info-box-title">Le savais-tu ?</div>
            <p>Le fameux <em>"Hello, World!"</em> est une tradition en programmation depuis
            1978. C'est le premier programme présenté dans le livre <em>The C Programming
            Language</em> de Kernighan et Ritchie. Depuis, presque tous les tutos de
            programmation commencent par là !</p>
        </div>
    `,
    exercise: {
        description: `
            <p>Écris un programme qui affiche <strong>exactement</strong> les trois lignes suivantes :</p>
            <ol>
                <li>Un message de bienvenue avec <code>print()</code> contenant le mot <code>Bonjour</code></li>
                <li>Ton langage préféré avec <code>print()</code> contenant le mot <code>Python</code></li>
                <li>Un commentaire (ligne commençant par <code>#</code>) n'importe où dans le code</li>
            </ol>
            <p>Ton programme doit donc contenir <strong>au moins 2 <code>print()</code></strong>
            et <strong>au moins 1 commentaire</strong>.</p>
        `,
        starterCode: `# Mon premier programme Python\n\n`,
        hint: `<p>Utilise <code>print("...")</code> pour afficher du texte. N'oublie pas les
            guillemets autour du texte ! Pour le commentaire, commence une ligne par <code>#</code>.
            Par exemple :</p>
<pre><code>print("Bonjour tout le monde !")
# Ceci est mon commentaire
print("J'adore Python")</code></pre>`,
        validate: function(code) {
            var printCount = (code.match(/print\s*\(/g) || []).length;
            if (printCount < 2) {
                return {
                    success: false,
                    message: "Ton programme doit contenir au moins 2 appels à print(). Tu en as " + printCount + "."
                };
            }

            var hasComment = /^\s*#.+/m.test(code);
            if (!hasComment) {
                return {
                    success: false,
                    message: "N'oublie pas d'ajouter au moins un commentaire (une ligne commençant par #)."
                };
            }

            var hasBonjour = /print\s*\(\s*(['"]).*[Bb]onjour.*\1\s*\)/i.test(code);
            if (!hasBonjour) {
                return {
                    success: false,
                    message: "Un de tes print() doit contenir le mot « Bonjour »."
                };
            }

            var hasPython = /print\s*\(\s*(['"]).*[Pp]ython.*\1\s*\)/i.test(code);
            if (!hasPython) {
                return {
                    success: false,
                    message: "Un de tes print() doit contenir le mot « Python »."
                };
            }

            return {
                success: true,
                message: "Bravo ! Tu viens d'écrire ton premier programme Python. Bienvenue dans le club des codeurs !"
            };
        }
    }
};

// ============================================================================
// LEÇON 2 : Variables — affectation, règles de nommage, réaffectation
// ============================================================================
LESSONS_CONTENT[2] = {
    html: `
        <h2>Les variables : des boîtes pour ranger tes données</h2>

        <p>Imagine que tu as plein de boîtes devant toi. Sur chaque boîte, tu colles une
        étiquette avec un nom, et à l'intérieur tu ranges quelque chose : un nombre,
        un mot, une phrase... En programmation, ces boîtes s'appellent des
        <strong>variables</strong>.</p>

        <h3>Créer une variable</h3>

        <p>Pour créer une variable en Python, tu écris simplement le nom de la boîte,
        le signe <code>=</code>, puis la valeur que tu veux y ranger :</p>

<pre><code>prenom = "Alex"
age = 15
taille = 1.72
aime_python = True</code></pre>

        <p>Le signe <code>=</code> ne veut pas dire "égal" comme en maths. Il signifie
        <strong>"je range cette valeur dans cette boîte"</strong>. On appelle ça
        l'<strong>affectation</strong>.</p>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>Lis <code>age = 15</code> comme <em>"la variable age <strong>reçoit</strong>
            la valeur 15"</em>, pas comme <em>"age est égal à 15"</em>. Ça t'évitera
            de la confusion plus tard !</p>
        </div>

        <h3>Utiliser une variable</h3>

        <p>Une fois ta valeur rangée dans la boîte, tu peux l'utiliser autant de fois que
        tu veux en écrivant simplement son nom (sans guillemets !) :</p>

<pre><code>prenom = "Alex"
age = 15

print("Je m'appelle", prenom)
print("J'ai", age, "ans")
print(prenom, "a", age, "ans")</code></pre>

        <p>Résultat :</p>

<pre><code>Je m'appelle Alex
J'ai 15 ans
Alex a 15 ans</code></pre>

        <div class="info-box warning">
            <div class="info-box-title">Attention</div>
            <p><code>print(prenom)</code> affiche la <em>valeur</em> de la variable (Alex),
            tandis que <code>print("prenom")</code> affiche le <em>mot</em> prenom.
            Les guillemets font toute la différence !</p>
        </div>

        <h3>Les règles de nommage</h3>

        <p>Python a quelques règles pour nommer ses variables. Pense-y comme les règles
        pour choisir un pseudo en ligne :</p>

        <ul>
            <li>Un nom de variable peut contenir des <strong>lettres</strong>, des
            <strong>chiffres</strong> et le <strong>tiret bas</strong> (<code>_</code>)</li>
            <li>Il <strong>ne peut pas commencer par un chiffre</strong></li>
            <li>Il <strong>ne peut pas contenir d'espaces</strong> (utilise <code>_</code> à la place)</li>
            <li>Python fait la différence entre majuscules et minuscules (<code>Age</code> et
            <code>age</code> sont deux variables différentes)</li>
            <li>Certains mots sont <strong>réservés</strong> par Python (<code>if</code>,
            <code>for</code>, <code>print</code>...) et ne peuvent pas être utilisés comme noms</li>
        </ul>

<pre><code># Noms valides :
mon_score = 100
joueur1 = "Alex"
_secret = "caché"
scoreTotal = 250

# Noms INVALIDES (erreur !) :
# 1er_joueur = "Alex"    (commence par un chiffre)
# mon score = 100         (contient un espace)
# if = 5                  (mot réservé)</code></pre>

        <div class="info-box python-tip">
            <div class="info-box-title">Convention Python</div>
            <p>En Python, on préfère le style <code>snake_case</code> : tout en minuscules
            avec des tirets bas entre les mots. Par exemple : <code>score_total</code>,
            <code>nom_joueur</code>, <code>nombre_de_vies</code>. C'est une convention,
            pas une obligation, mais les pros font tous comme ça !</p>
        </div>

        <h3>Réaffecter une variable</h3>

        <p>Le contenu d'une boîte n'est pas figé. Tu peux changer la valeur d'une variable
        à tout moment. L'ancienne valeur est simplement remplacée :</p>

<pre><code>score = 0
print("Score initial :", score)

score = 10
print("Après le niveau 1 :", score)

score = score + 5
print("Après le bonus :", score)

# Raccourci pratique :
score += 20
print("Score final :", score)</code></pre>

        <p>Résultat :</p>

<pre><code>Score initial : 0
Après le niveau 1 : 10
Après le bonus : 15
Score final : 35</code></pre>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p><code>score = score + 5</code> signifie : <em>"prends la valeur actuelle de
            score, ajoute 5, et range le résultat dans score"</em>. Le raccourci
            <code>score += 5</code> fait exactement la même chose, en plus court.</p>
        </div>
    `,
    exercise: {
        description: `
            <p>Crée un petit programme qui simule un profil de joueur :</p>
            <ul>
                <li>Crée une variable <code>pseudo</code> contenant ton pseudo (une chaîne de caractères)</li>
                <li>Crée une variable <code>niveau</code> contenant la valeur <code>1</code></li>
                <li>Crée une variable <code>points</code> contenant la valeur <code>0</code></li>
                <li>Ajoute <code>100</code> points à la variable <code>points</code> (réaffectation)</li>
                <li>Affiche les trois variables avec <code>print()</code></li>
            </ul>
        `,
        starterCode: `# Profil du joueur\npseudo = \nniveau = \npoints = \n\n# Ajouter 100 points\n\n\n# Afficher le profil\n`,
        hint: `<p>Pour créer tes variables, affecte-leur des valeurs avec <code>=</code>.
            Pour ajouter des points, utilise <code>points = points + 100</code> ou le raccourci
            <code>points += 100</code>. Ensuite, affiche le résultat avec <code>print()</code>.</p>
<pre><code>pseudo = "MonPseudo"
niveau = 1
points = 0

points = points + 100

print("Pseudo :", pseudo)
print("Niveau :", niveau)
print("Points :", points)</code></pre>`,
        validate: function(code) {
            var hasPseudo = /pseudo\s*=\s*(['"])(.+?)\1/.test(code);
            if (!hasPseudo) {
                return {
                    success: false,
                    message: "Tu dois créer une variable « pseudo » contenant une chaîne de caractères (entre guillemets)."
                };
            }

            var hasNiveau = /niveau\s*=\s*1\b/.test(code);
            if (!hasNiveau) {
                return {
                    success: false,
                    message: "Tu dois créer une variable « niveau » avec la valeur 1."
                };
            }

            var hasPointsInit = /points\s*=\s*0\b/.test(code);
            if (!hasPointsInit) {
                return {
                    success: false,
                    message: "Tu dois créer une variable « points » avec la valeur initiale 0."
                };
            }

            var hasReassign = /points\s*(\+=\s*100|=\s*points\s*\+\s*100)/.test(code);
            if (!hasReassign) {
                return {
                    success: false,
                    message: "Tu dois ajouter 100 à la variable « points » (avec points += 100 ou points = points + 100)."
                };
            }

            var printCount = (code.match(/print\s*\(/g) || []).length;
            if (printCount < 1) {
                return {
                    success: false,
                    message: "Tu dois utiliser print() pour afficher tes variables."
                };
            }

            var printsPseudo = /print\s*\(.*pseudo.*\)/.test(code);
            var printsNiveau = /print\s*\(.*niveau.*\)/.test(code);
            var printsPoints = /print\s*\(.*points.*\)/.test(code);
            if (!printsPseudo || !printsNiveau || !printsPoints) {
                return {
                    success: false,
                    message: "N'oublie pas d'afficher les trois variables (pseudo, niveau et points) avec print()."
                };
            }

            return {
                success: true,
                message: "Parfait ! Tu sais maintenant créer, modifier et afficher des variables. Ton joueur est prêt pour l'aventure !"
            };
        }
    }
};

// ============================================================================
// LEÇON 3 : Types de données — int, float, str, bool, type()
// ============================================================================
LESSONS_CONTENT[3] = {
    html: `
        <h2>Les types de données : chaque valeur a sa nature</h2>

        <p>Reprenons notre analogie des boîtes. Si tu ranges une paire de chaussures dans
        une boîte et un gâteau dans une autre, ces boîtes ne contiennent pas la même
        <em>sorte</em> de chose. En Python, c'est pareil : chaque valeur a un
        <strong>type</strong> qui définit sa nature et ce qu'on peut en faire.</p>

        <h3>Les quatre types fondamentaux</h3>

        <p>Voici les quatre types de base que tu rencontreras le plus souvent :</p>

        <table>
            <tr><th>Type</th><th>Nom</th><th>Description</th><th>Exemples</th></tr>
            <tr><td><code>int</code></td><td>Entier</td><td>Nombre sans virgule</td><td><code>42</code>, <code>-7</code>, <code>0</code></td></tr>
            <tr><td><code>float</code></td><td>Flottant</td><td>Nombre avec virgule (point)</td><td><code>3.14</code>, <code>-0.5</code>, <code>1.0</code></td></tr>
            <tr><td><code>str</code></td><td>Chaîne</td><td>Texte entre guillemets</td><td><code>"Salut"</code>, <code>'A'</code>, <code>"123"</code></td></tr>
            <tr><td><code>bool</code></td><td>Booléen</td><td>Vrai ou Faux</td><td><code>True</code>, <code>False</code></td></tr>
        </table>

<pre><code>age = 15              # int (entier)
taille = 1.75         # float (flottant)
prenom = "Alex"       # str (chaîne de caractères)
est_majeur = False    # bool (booléen)</code></pre>

        <div class="info-box important">
            <div class="info-box-title">Important</div>
            <p>Attention à la différence : <code>42</code> est un <code>int</code>,
            <code>42.0</code> est un <code>float</code>, et <code>"42"</code> est un
            <code>str</code> ! Le même nombre peut avoir des types différents.
            <code>"42"</code> n'est pas un nombre, c'est du texte — Python ne sait pas
            l'additionner comme un nombre.</p>
        </div>

        <h3>La fonction <code>type()</code> : l'inspecteur de types</h3>

        <p>Si tu as un doute sur le type d'une valeur, utilise la fonction
        <code>type()</code>. Elle te dira exactement ce que contient ta boîte :</p>

<pre><code>print(type(42))         # &lt;class 'int'&gt;
print(type(3.14))       # &lt;class 'float'&gt;
print(type("Salut"))    # &lt;class 'str'&gt;
print(type(True))       # &lt;class 'bool'&gt;

# Avec des variables :
score = 100
print(type(score))      # &lt;class 'int'&gt;</code></pre>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p><code>type()</code> est super utile pour déboguer ton code quand quelque
            chose ne marche pas comme prévu. Si une opération échoue, vérifie d'abord les
            types de tes variables !</p>
        </div>

        <h3>Le type <code>bool</code> : vrai ou faux</h3>

        <p>Le type booléen est spécial : il n'a que deux valeurs possibles,
        <code>True</code> (vrai) et <code>False</code> (faux). C'est comme un interrupteur :
        allumé ou éteint. On l'utilise énormément pour les conditions (que tu verras bientôt).</p>

<pre><code>est_connecte = True
a_perdu = False
est_grand = taille > 1.80

print("Connecté ?", est_connecte)       # True
print("A perdu ?", a_perdu)             # False
print("Est grand ?", est_grand)         # dépend de taille</code></pre>

        <div class="info-box warning">
            <div class="info-box-title">Attention</div>
            <p><code>True</code> et <code>False</code> s'écrivent avec une <strong>majuscule</strong>
            au début ! Écrire <code>true</code> ou <code>false</code> (sans majuscule)
            provoquera une erreur en Python.</p>
        </div>

        <h3>Convertir les types (casting)</h3>

        <p>Parfois, tu as besoin de transformer une valeur d'un type à un autre. Python
        a des fonctions pour ça :</p>

<pre><code># Convertir en entier
nombre = int("42")      # str → int
nombre = int(3.99)      # float → int (arrondi vers le bas : 3)

# Convertir en flottant
decimal = float("3.14") # str → float
decimal = float(42)     # int → float (42.0)

# Convertir en chaîne
texte = str(42)          # int → str ("42")
texte = str(3.14)        # float → str ("3.14")

# Convertir en booléen
bool(1)    # True  (tout nombre non nul = True)
bool(0)    # False
bool("")   # False (chaîne vide = False)
bool("yo") # True  (chaîne non vide = True)</code></pre>

        <div class="info-box python-tip">
            <div class="info-box-title">Pourquoi c'est utile ?</div>
            <p>Quand tu demandes quelque chose à l'utilisateur avec <code>input()</code>,
            le résultat est <em>toujours</em> une chaîne de caractères. Si tu veux faire
            des calculs avec, il faudra d'abord convertir en <code>int</code> ou
            <code>float</code>. Tu verras ça très bientôt !</p>
        </div>
    `,
    exercise: {
        description: `
            <p>Crée un programme qui explore les types de données :</p>
            <ul>
                <li>Crée une variable <code>nom</code> de type <code>str</code> (ton nom)</li>
                <li>Crée une variable <code>age</code> de type <code>int</code></li>
                <li>Crée une variable <code>moyenne</code> de type <code>float</code> (une note avec décimale)</li>
                <li>Crée une variable <code>est_eleve</code> de type <code>bool</code> (valeur <code>True</code>)</li>
                <li>Utilise <code>print(type(...))</code> pour afficher le type d'<strong>au moins deux</strong> de ces variables</li>
            </ul>
        `,
        starterCode: `# Exploration des types de données\n\n# Crée tes variables ici\nnom = \nage = \nmoyenne = \nest_eleve = \n\n# Affiche les types\n`,
        hint: `<p>Chaque type a une façon de s'écrire. N'oublie pas les guillemets pour les
            chaînes, le point pour les flottants, et la majuscule pour les booléens :</p>
<pre><code>nom = "Alex"
age = 15
moyenne = 14.5
est_eleve = True

print(type(nom))
print(type(age))</code></pre>`,
        validate: function(code) {
            var hasNom = /nom\s*=\s*(['"])(.+?)\1/.test(code);
            if (!hasNom) {
                return {
                    success: false,
                    message: "Crée une variable « nom » contenant une chaîne de caractères (entre guillemets)."
                };
            }

            var hasAge = /age\s*=\s*\d+\s*$/.test(code.split('\n').find(function(l) { return /^\s*age\s*=/.test(l); }) || '');
            if (!hasAge) {
                return {
                    success: false,
                    message: "Crée une variable « age » contenant un nombre entier (sans point décimal, sans guillemets)."
                };
            }

            var hasMoyenne = /moyenne\s*=\s*\d+\.\d+/.test(code);
            if (!hasMoyenne) {
                return {
                    success: false,
                    message: "Crée une variable « moyenne » contenant un nombre à virgule (float), par exemple 14.5."
                };
            }

            var hasEleve = /est_eleve\s*=\s*True/.test(code);
            if (!hasEleve) {
                return {
                    success: false,
                    message: "Crée une variable « est_eleve » avec la valeur True (avec un T majuscule)."
                };
            }

            var typeCallCount = (code.match(/print\s*\(\s*type\s*\(/g) || []).length;
            if (typeCallCount < 2) {
                return {
                    success: false,
                    message: "Utilise print(type(...)) pour afficher le type d'au moins 2 variables. Tu en as " + typeCallCount + "."
                };
            }

            return {
                success: true,
                message: "Excellent ! Tu maîtrises les quatre types fondamentaux de Python. Chaque donnée a sa nature, et tu sais maintenant les reconnaître !"
            };
        }
    }
};

// ============================================================================
// LEÇON 4 : Opérateurs — arithmétiques, de comparaison, logiques
// ============================================================================
LESSONS_CONTENT[4] = {
    html: `
        <h2>Les opérateurs : fais parler les nombres et les valeurs</h2>

        <p>Maintenant que tu sais stocker des données dans des variables, il est temps
        d'apprendre à les <strong>manipuler</strong>. Les opérateurs sont les outils qui
        te permettent de faire des calculs, des comparaisons et de combiner des conditions.
        Python devient ta super-calculatrice !</p>

        <h3>Les opérateurs arithmétiques</h3>

        <p>Ce sont les opérations mathématiques classiques, avec quelques bonus :</p>

        <table>
            <tr><th>Opérateur</th><th>Nom</th><th>Exemple</th><th>Résultat</th></tr>
            <tr><td><code>+</code></td><td>Addition</td><td><code>10 + 3</code></td><td><code>13</code></td></tr>
            <tr><td><code>-</code></td><td>Soustraction</td><td><code>10 - 3</code></td><td><code>7</code></td></tr>
            <tr><td><code>*</code></td><td>Multiplication</td><td><code>10 * 3</code></td><td><code>30</code></td></tr>
            <tr><td><code>/</code></td><td>Division</td><td><code>10 / 3</code></td><td><code>3.333...</code></td></tr>
            <tr><td><code>//</code></td><td>Division entière</td><td><code>10 // 3</code></td><td><code>3</code></td></tr>
            <tr><td><code>%</code></td><td>Modulo (reste)</td><td><code>10 % 3</code></td><td><code>1</code></td></tr>
            <tr><td><code>**</code></td><td>Puissance</td><td><code>2 ** 3</code></td><td><code>8</code></td></tr>
        </table>

<pre><code># Quelques calculs
print(15 + 27)       # 42
print(100 - 58)      # 42
print(6 * 7)         # 42 (coïncidence ? Je ne crois pas.)

# Division et division entière
print(17 / 5)        # 3.4  (division classique)
print(17 // 5)       # 3    (partie entière seulement)
print(17 % 5)        # 2    (le reste de la division)

# Puissance
print(2 ** 10)       # 1024 (2 à la puissance 10)</code></pre>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>Le <strong>modulo</strong> (<code>%</code>) est super utile ! Il donne le
            <em>reste</em> de la division. Par exemple, pour savoir si un nombre est pair :
            si <code>nombre % 2</code> vaut <code>0</code>, le nombre est pair. Tu
            l'utiliseras très souvent !</p>
        </div>

        <h3>Les opérateurs de comparaison</h3>

        <p>Ces opérateurs comparent deux valeurs et renvoient un <strong>booléen</strong>
        (<code>True</code> ou <code>False</code>). C'est comme poser une question
        oui/non :</p>

        <table>
            <tr><th>Opérateur</th><th>Signification</th><th>Exemple</th><th>Résultat</th></tr>
            <tr><td><code>==</code></td><td>Égal à</td><td><code>5 == 5</code></td><td><code>True</code></td></tr>
            <tr><td><code>!=</code></td><td>Différent de</td><td><code>5 != 3</code></td><td><code>True</code></td></tr>
            <tr><td><code>&lt;</code></td><td>Inférieur à</td><td><code>3 &lt; 5</code></td><td><code>True</code></td></tr>
            <tr><td><code>&gt;</code></td><td>Supérieur à</td><td><code>3 &gt; 5</code></td><td><code>False</code></td></tr>
            <tr><td><code>&lt;=</code></td><td>Inférieur ou égal</td><td><code>5 &lt;= 5</code></td><td><code>True</code></td></tr>
            <tr><td><code>&gt;=</code></td><td>Supérieur ou égal</td><td><code>3 &gt;= 5</code></td><td><code>False</code></td></tr>
        </table>

<pre><code>age = 15

print(age == 15)     # True  (age est-il égal à 15 ?)
print(age != 18)     # True  (age est-il différent de 18 ?)
print(age >= 18)     # False (age est-il supérieur ou égal à 18 ?)
print(age < 20)      # True  (age est-il inférieur à 20 ?)</code></pre>

        <div class="info-box warning">
            <div class="info-box-title">Attention</div>
            <p>Ne confonds pas <code>=</code> (affectation : je range une valeur) et
            <code>==</code> (comparaison : je vérifie si deux valeurs sont égales). C'est
            une erreur ultra-classique chez les débutants !</p>
        </div>

        <h3>Les opérateurs logiques</h3>

        <p>Les opérateurs logiques permettent de <strong>combiner</strong> plusieurs
        conditions. Imagine que tu veux vérifier si quelqu'un a entre 13 et 19 ans
        (un ado, quoi !) :</p>

        <table>
            <tr><th>Opérateur</th><th>Signification</th><th>Exemple</th></tr>
            <tr><td><code>and</code></td><td>ET (les deux doivent être vrais)</td><td><code>age >= 13 and age <= 19</code></td></tr>
            <tr><td><code>or</code></td><td>OU (au moins un doit être vrai)</td><td><code>jour == "samedi" or jour == "dimanche"</code></td></tr>
            <tr><td><code>not</code></td><td>NON (inverse le booléen)</td><td><code>not est_absent</code></td></tr>
        </table>

<pre><code>age = 15
note = 16

# AND : les deux conditions doivent être vraies
est_ado = age >= 13 and age <= 19
print("Est un ado ?", est_ado)           # True

# OR : au moins une condition doit être vraie
est_weekend = jour == "samedi" or jour == "dimanche"

# NOT : inverse la valeur
est_present = True
est_absent = not est_present
print("Est absent ?", est_absent)        # False

# Combiner plusieurs conditions
peut_voter = age >= 18 and not est_absent
print("Peut voter ?", peut_voter)        # False</code></pre>

        <div class="info-box python-tip">
            <div class="info-box-title">Priorité des opérateurs</div>
            <p>Python évalue dans cet ordre : d'abord les calculs (<code>**</code>, puis
            <code>* / // %</code>, puis <code>+ -</code>), ensuite les comparaisons
            (<code>== != < > <= >=</code>), et enfin les logiques (<code>not</code>, puis
            <code>and</code>, puis <code>or</code>). En cas de doute, utilise des
            <strong>parenthèses</strong> pour clarifier !</p>
        </div>

        <h3>Opérateurs et chaînes de caractères</h3>

        <p>Petite surprise : certains opérateurs fonctionnent aussi avec les chaînes !</p>

<pre><code># Concaténation (coller des chaînes ensemble)
prenom = "Alex"
message = "Salut " + prenom + " !"
print(message)       # Salut Alex !

# Répétition
print("Ha" * 3)      # HaHaHa
print("-" * 20)      # --------------------</code></pre>
    `,
    exercise: {
        description: `
            <p>Écris un programme de calculs pour un jeu vidéo :</p>
            <ul>
                <li>Crée une variable <code>vies</code> valant <code>3</code></li>
                <li>Crée une variable <code>score</code> valant <code>0</code></li>
                <li>Ajoute <code>150</code> au score (utilise <code>+</code> ou <code>+=</code>)</li>
                <li>Multiplie le score par <code>2</code> (bonus x2 !)</li>
                <li>Calcule le <strong>reste</strong> de la division de <code>score</code> par <code>3</code> avec l'opérateur <code>%</code> et stocke-le dans une variable <code>reste</code></li>
                <li>Crée une variable <code>est_en_vie</code> qui vaut <code>True</code> si <code>vies > 0</code> (utilise une comparaison)</li>
                <li>Affiche <code>score</code>, <code>reste</code> et <code>est_en_vie</code></li>
            </ul>
        `,
        starterCode: `# Calculs de jeu vidéo\nvies = 3\nscore = 0\n\n# Ajoute 150 au score\n\n# Multiplie le score par 2\n\n# Calcule le reste de score / 3\n\n# Vérifie si le joueur est en vie\n\n# Affiche les résultats\n`,
        hint: `<p>Utilise les opérateurs arithmétiques et de comparaison :</p>
<pre><code>score += 150        # ou score = score + 150
score *= 2          # ou score = score * 2
reste = score % 3
est_en_vie = vies > 0
print("Score :", score)
print("Reste :", reste)
print("En vie :", est_en_vie)</code></pre>`,
        validate: function(code) {
            var hasVies = /vies\s*=\s*3\b/.test(code);
            if (!hasVies) {
                return {
                    success: false,
                    message: "Crée une variable « vies » avec la valeur 3."
                };
            }

            var hasScoreInit = /score\s*=\s*0\b/.test(code);
            if (!hasScoreInit) {
                return {
                    success: false,
                    message: "Crée une variable « score » avec la valeur initiale 0."
                };
            }

            var hasAdd150 = /score\s*(\+=\s*150|=\s*score\s*\+\s*150)/.test(code);
            if (!hasAdd150) {
                return {
                    success: false,
                    message: "Ajoute 150 au score avec score += 150 ou score = score + 150."
                };
            }

            var hasMul2 = /score\s*(\*=\s*2|=\s*score\s*\*\s*2)/.test(code);
            if (!hasMul2) {
                return {
                    success: false,
                    message: "Multiplie le score par 2 avec score *= 2 ou score = score * 2."
                };
            }

            var hasModulo = /reste\s*=\s*score\s*%\s*3/.test(code);
            if (!hasModulo) {
                return {
                    success: false,
                    message: "Calcule le reste de la division : reste = score % 3."
                };
            }

            var hasComparison = /est_en_vie\s*=\s*vies\s*>\s*0/.test(code);
            if (!hasComparison) {
                return {
                    success: false,
                    message: "Crée la variable « est_en_vie » avec une comparaison : est_en_vie = vies > 0."
                };
            }

            var printsScore = /print\s*\(.*score.*\)/.test(code);
            var printsReste = /print\s*\(.*reste.*\)/.test(code);
            var printsVie = /print\s*\(.*est_en_vie.*\)/.test(code);
            if (!printsScore || !printsReste || !printsVie) {
                return {
                    success: false,
                    message: "Affiche score, reste et est_en_vie avec print()."
                };
            }

            return {
                success: true,
                message: "GG ! Tu maîtrises les opérateurs arithmétiques, le modulo et les comparaisons. Ton moteur de jeu prend forme !"
            };
        }
    }
};

// ============================================================================
// LEÇON 5 : Conditions — if, elif, else, indentation
// ============================================================================
LESSONS_CONTENT[5] = {
    html: `
        <h2>Les conditions : fais prendre des décisions à ton programme</h2>

        <p>Jusqu'ici, tes programmes exécutaient chaque ligne, l'une après l'autre, sans
        réfléchir. C'est comme un robot qui avance tout droit sans jamais tourner. Avec
        les <strong>conditions</strong>, ton programme peut enfin <strong>prendre des
        décisions</strong> : faire une chose SI une condition est vraie, et autre chose
        sinon.</p>

        <h3>L'instruction <code>if</code></h3>

        <p><code>if</code> signifie "si" en anglais. La syntaxe est :</p>

<pre><code>if condition:
    # Ce code s'exécute SEULEMENT si la condition est True
    print("La condition est vraie !")</code></pre>

        <p>Exemple concret :</p>

<pre><code>age = 15

if age >= 18:
    print("Tu es majeur !")
    print("Tu peux passer le permis.")

print("Fin du programme")  # Ceci s'affiche toujours</code></pre>

        <p>Comme <code>age</code> vaut 15, la condition <code>age >= 18</code> est
        <code>False</code>. Les deux lignes indentées ne s'exécutent pas. Seul
        "Fin du programme" s'affiche.</p>

        <div class="info-box important">
            <div class="info-box-title">L'indentation, c'est sacré !</div>
            <p>En Python, l'<strong>indentation</strong> (les espaces au début de la ligne)
            n'est pas décorative : elle est <strong>obligatoire</strong>. C'est elle qui
            dit à Python quelles lignes font partie du <code>if</code>. Utilise toujours
            <strong>4 espaces</strong> (ou 1 tabulation) pour indenter. Si tu oublies
            l'indentation, Python te donnera une erreur <code>IndentationError</code>.</p>
        </div>

        <h3><code>if...else</code> : si... sinon</h3>

        <p>Souvent, tu veux faire quelque chose quand la condition est vraie, et
        <em>autre chose</em> quand elle est fausse. C'est le rôle de <code>else</code>
        ("sinon") :</p>

<pre><code>age = 15

if age >= 18:
    print("Tu es majeur !")
else:
    print("Tu es mineur.")
    print("Patience, ça viendra !")</code></pre>

        <p>Résultat : <code>Tu es mineur.</code> et <code>Patience, ça viendra !</code></p>

        <p>C'est comme un carrefour avec deux chemins : Python prend toujours l'un
        des deux, jamais les deux, et jamais aucun.</p>

        <h3><code>if...elif...else</code> : plusieurs possibilités</h3>

        <p>Parfois, il y a plus de deux options. Imagine un système de notes :</p>

<pre><code>note = 14

if note >= 16:
    mention = "Très bien"
elif note >= 14:
    mention = "Bien"
elif note >= 12:
    mention = "Assez bien"
elif note >= 10:
    mention = "Passable"
else:
    mention = "Insuffisant"

print("Mention :", mention)  # Mention : Bien</code></pre>

        <p><code>elif</code> est la contraction de "else if" (sinon, si...). Python teste
        les conditions de haut en bas et s'arrête à la <strong>première</strong> qui est
        vraie. Si aucune n'est vraie, il exécute le bloc <code>else</code>.</p>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>L'ordre des <code>elif</code> est important ! Si tu avais mis
            <code>note >= 10</code> en premier, une note de 18 serait classée "Passable"
            car la première condition serait déjà vraie. Commence toujours par la
            condition la plus restrictive.</p>
        </div>

        <h3>Conditions imbriquées</h3>

        <p>Tu peux mettre un <code>if</code> à l'intérieur d'un autre <code>if</code>.
        C'est comme un arbre de décisions :</p>

<pre><code>age = 15
a_carte_etudiant = True

if age < 18:
    print("Tarif jeune")
    if a_carte_etudiant:
        print("Réduction supplémentaire de 10% !")
    else:
        print("Pas de réduction supplémentaire.")
else:
    print("Tarif adulte")</code></pre>

        <div class="info-box warning">
            <div class="info-box-title">Attention</div>
            <p>Chaque niveau d'imbrication ajoute 4 espaces d'indentation. Le premier
            <code>if</code> a 4 espaces, le <code>if</code> imbriqué en a 8. Si ton code
            commence à avoir trop de niveaux (3 ou plus), c'est souvent un signe qu'il
            faut repenser ta logique.</p>
        </div>

        <h3>Combiner avec les opérateurs logiques</h3>

        <p>Tu peux combiner plusieurs conditions avec <code>and</code>, <code>or</code>
        et <code>not</code> (vus dans la leçon précédente) :</p>

<pre><code>age = 15
accompagne = True

# Accès à un film interdit aux moins de 16 ans
if age >= 16 or (age >= 12 and accompagne):
    print("Accès autorisé au film")
else:
    print("Accès refusé")

# Vérifier une plage de valeurs
temperature = 22
if temperature >= 18 and temperature <= 25:
    print("Température agréable !")

# Utiliser not
est_connecte = False
if not est_connecte:
    print("Veuillez vous connecter.")</code></pre>

        <div class="info-box python-tip">
            <div class="info-box-title">Python est lisible</div>
            <p>Un des grands atouts de Python : le code se lit presque comme de l'anglais.
            <code>if age >= 18 and has_ticket:</code> se lit <em>"si l'âge est supérieur
            ou égal à 18 ET qu'il a un ticket"</em>. C'est pour ça que Python est un
            super premier langage !</p>
        </div>
    `,
    exercise: {
        description: `
            <p>Écris un programme qui attribue une <strong>catégorie d'âge</strong> à un joueur :</p>
            <ul>
                <li>Crée une variable <code>age</code> avec une valeur entière de ton choix</li>
                <li>Utilise <code>if</code>, <code>elif</code> et <code>else</code> pour déterminer la catégorie :
                    <ul>
                        <li>Si <code>age < 13</code> : affiche <code>"Junior"</code></li>
                        <li>Sinon, si <code>age < 18</code> : affiche <code>"Ado"</code></li>
                        <li>Sinon : affiche <code>"Adulte"</code></li>
                    </ul>
                </li>
                <li>Ton code doit utiliser <code>if</code>, au moins un <code>elif</code>, et <code>else</code></li>
                <li>Affiche la catégorie avec <code>print()</code></li>
            </ul>
        `,
        starterCode: `# Catégorie d'âge du joueur\nage = \n\n# Détermine la catégorie\n`,
        hint: `<p>Utilise la structure <code>if...elif...else</code> avec les conditions
            données. N'oublie pas les deux-points <code>:</code> à la fin de chaque ligne
            de condition, et l'indentation (4 espaces) pour le code à l'intérieur :</p>
<pre><code>age = 15

if age < 13:
    print("Junior")
elif age < 18:
    print("Ado")
else:
    print("Adulte")</code></pre>`,
        validate: function(code) {
            var hasAge = /age\s*=\s*\d+/.test(code);
            if (!hasAge) {
                return {
                    success: false,
                    message: "Crée une variable « age » avec une valeur numérique entière."
                };
            }

            var hasIf = /if\s+age\s*<\s*13\s*:/.test(code);
            if (!hasIf) {
                return {
                    success: false,
                    message: "Commence par tester « if age < 13: » pour la catégorie Junior."
                };
            }

            var hasElif = /elif\s+age\s*<\s*18\s*:/.test(code);
            if (!hasElif) {
                return {
                    success: false,
                    message: "Ajoute un « elif age < 18: » pour la catégorie Ado."
                };
            }

            var hasElse = /else\s*:/.test(code);
            if (!hasElse) {
                return {
                    success: false,
                    message: "Ajoute un « else: » pour la catégorie Adulte."
                };
            }

            var hasJunior = /print\s*\(\s*(['"]).*Junior.*\1\s*\)/.test(code);
            var hasAdo = /print\s*\(\s*(['"]).*Ado.*\1\s*\)/.test(code);
            var hasAdulte = /print\s*\(\s*(['"]).*Adulte.*\1\s*\)/.test(code);

            if (!hasJunior) {
                return {
                    success: false,
                    message: "Dans le bloc « if age < 13 », affiche « Junior » avec print()."
                };
            }
            if (!hasAdo) {
                return {
                    success: false,
                    message: "Dans le bloc « elif age < 18 », affiche « Ado » avec print()."
                };
            }
            if (!hasAdulte) {
                return {
                    success: false,
                    message: "Dans le bloc « else », affiche « Adulte » avec print()."
                };
            }

            // Check indentation
            var lines = code.split('\n');
            var hasIndentation = false;
            for (var i = 0; i < lines.length; i++) {
                if (/^\s{2,}(print|[a-z])/.test(lines[i])) {
                    hasIndentation = true;
                    break;
                }
            }
            if (!hasIndentation) {
                return {
                    success: false,
                    message: "N'oublie pas d'indenter le code à l'intérieur de tes blocs if/elif/else (4 espaces)."
                };
            }

            return {
                success: true,
                message: "Superbe ! Tu sais faire prendre des décisions à ton programme avec if, elif et else. C'est un pouvoir énorme en programmation !"
            };
        }
    }
};
