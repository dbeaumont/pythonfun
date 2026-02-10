/* ============================================
   PythonFun - Lessons 6 to 10 (Intermediate)
   Boucles, Listes, Fonctions, Chaines, Entrees
   ============================================ */

// ─────────────────────────────────────────────
// LESSON 6 : Boucles (for / while)
// ─────────────────────────────────────────────
LESSONS_CONTENT[6] = {
    html: `
<h2>Les boucles : faire tourner la machine !</h2>

<p>Imagine que tu dois afficher "Bonjour !" 100 fois. Tu ne vas quand meme pas ecrire 100 lignes de <code>print()</code>, si ?
C'est la que les <strong>boucles</strong> entrent en jeu : elles permettent de <em>repeter</em> un bloc de code autant de fois que necessaire.</p>

<h3>1. La boucle <code>for</code> et <code>range()</code></h3>

<p>La boucle <code>for</code> parcourt une <strong>sequence</strong> d'elements, un par un. La fonction <code>range()</code> genere une suite de nombres :</p>

<pre><code># Compter de 0 a 4
for i in range(5):
    print(i)
# Affiche : 0, 1, 2, 3, 4

# Compter de 1 a 10
for i in range(1, 11):
    print(i)

# Compter de 0 a 20, de 2 en 2
for i in range(0, 21, 2):
    print(i)  # 0, 2, 4, 6, ... 20</code></pre>

<div class="info-box tip">
<div class="info-box-title">Astuce</div>
<p><code>range(n)</code> genere les nombres de <strong>0</strong> a <strong>n-1</strong>. C'est un detail important : <code>range(5)</code> donne 0, 1, 2, 3, 4 (pas 5 !). Pense a un ascenseur qui commence au rez-de-chaussee (0).</p>
</div>

<p>On peut aussi parcourir directement une liste, un texte ou n'importe quelle sequence :</p>

<pre><code># Parcourir une liste de prenoms
prenoms = ["Alice", "Bob", "Charlie"]
for prenom in prenoms:
    print(f"Salut {prenom} !")

# Parcourir les lettres d'un mot
for lettre in "Python":
    print(lettre)</code></pre>

<h3>2. La boucle <code>while</code></h3>

<p>La boucle <code>while</code> repete un bloc <strong>tant qu'une condition est vraie</strong>. C'est comme dire : "Continue a jouer tant que tu n'as pas gagne."</p>

<pre><code># Compte a rebours
compteur = 10
while compteur > 0:
    print(compteur)
    compteur -= 1  # On decremente
print("Decollage !")

# Deviner un nombre
secret = 42
tentative = 0
while tentative != secret:
    tentative = int(input("Devine le nombre : "))
print("Bravo, tu as trouve !")</code></pre>

<div class="info-box warning">
<div class="info-box-title">Attention : boucle infinie !</div>
<p>Si la condition du <code>while</code> ne devient <strong>jamais fausse</strong>, ta boucle tourne a l'infini et ton programme se bloque. Verifie toujours que ta variable de condition change a chaque tour !</p>
</div>

<h3>3. <code>break</code> et <code>continue</code></h3>

<p>Deux mots-cles speciaux permettent de controler le flux a l'interieur d'une boucle :</p>

<ul>
<li><code>break</code> : quitte la boucle immediatement (sortie de secours)</li>
<li><code>continue</code> : saute au tour suivant sans executer le reste du bloc</li>
</ul>

<pre><code># break : on s'arrete des qu'on trouve un nombre negatif
nombres = [3, 7, -1, 8, 2]
for n in nombres:
    if n < 0:
        print("Nombre negatif detecte, on arrete !")
        break
    print(n)
# Affiche : 3, 7, puis le message

# continue : on saute les nombres pairs
for i in range(10):
    if i % 2 == 0:
        continue  # On passe au suivant
    print(i)
# Affiche : 1, 3, 5, 7, 9</code></pre>

<div class="info-box python-tip">
<div class="info-box-title">Le saviez-vous ?</div>
<p>En Python, les boucles <code>for</code> et <code>while</code> peuvent avoir un bloc <code>else</code> qui s'execute uniquement si la boucle se termine <strong>sans</strong> <code>break</code>. C'est une particularite rare et utile !</p>
</div>

<h3>4. Boucles imbriquees</h3>

<p>On peut mettre une boucle dans une boucle. C'est utile pour travailler avec des grilles, des tableaux, ou pour generer des combinaisons :</p>

<pre><code># Table de multiplication
for i in range(1, 6):
    for j in range(1, 6):
        print(f"{i} x {j} = {i * j}")
    print("---")

# Dessiner un carre d'etoiles
taille = 4
for ligne in range(taille):
    for colonne in range(taille):
        print("*", end=" ")
    print()  # Retour a la ligne
# Affiche :
# * * * *
# * * * *
# * * * *
# * * * *</code></pre>

<div class="info-box important">
<div class="info-box-title">A retenir</div>
<p><strong>for</strong> = quand tu sais combien de repetitions tu veux (ou quand tu parcours une sequence).<br>
<strong>while</strong> = quand tu ne sais pas a l'avance combien de tours il faudra.</p>
</div>
`,
    exercise: {
        description: `<p>Ecris un programme qui dessine un <strong>triangle d'etoiles</strong> en utilisant des boucles imbriquees.</p>
<p>Le triangle doit avoir <strong>5 lignes</strong>. La premiere ligne a 1 etoile, la deuxieme en a 2, etc.</p>
<ul>
<li>Utilise une boucle <code>for</code> avec <code>range()</code></li>
<li>Utilise <code>print()</code> pour chaque ligne</li>
<li>Chaque etoile est le caractere <code>*</code></li>
<li>Le resultat attendu :</li>
</ul>
<pre><code>*
**
***
****
*****</code></pre>`,
        starterCode: `# Dessine un triangle de 5 lignes d'etoiles\n# Ligne 1 : *\n# Ligne 2 : **\n# ... etc.\n\nfor i in range(1, 6):\n    # Complete cette boucle\n    pass\n`,
        hint: `<p>A chaque tour de boucle, <code>i</code> vaut 1, 2, 3, 4 puis 5. Tu peux utiliser <code>print("*" * i)</code> pour afficher <code>i</code> etoiles sur une meme ligne. La multiplication d'une chaine par un nombre la repete !</p>`,
        validate: function(code) {
            if (!code.includes('for')) {
                return { success: false, message: "Ton code doit utiliser une boucle 'for'." };
            }
            if (!code.includes('range')) {
                return { success: false, message: "Utilise range() pour generer la sequence de nombres." };
            }
            if (!code.includes('print')) {
                return { success: false, message: "Utilise print() pour afficher les etoiles." };
            }
            if (!code.includes('*')) {
                return { success: false, message: "Utilise le caractere '*' pour dessiner les etoiles." };
            }
            if (code.includes('pass') && !code.includes('print(')) {
                return { success: false, message: "Remplace le 'pass' par ton code. N'oublie pas d'utiliser print() !" };
            }
            return { success: true, message: "Bravo ! Tu maitrises les boucles for. Ton triangle d'etoiles est parfait !" };
        }
    }
};

// ─────────────────────────────────────────────
// LESSON 7 : Listes
// ─────────────────────────────────────────────
LESSONS_CONTENT[7] = {
    html: `
<h2>Les listes : ta collection de donnees</h2>

<p>Jusqu'ici, chaque variable contenait <strong>une seule valeur</strong>. Mais si tu veux stocker les scores de 20 joueurs, tu ne vas pas creer 20 variables ! Les <strong>listes</strong> permettent de regrouper plusieurs valeurs dans une seule variable. C'est comme un sac a dos ou tu ranges tout ce dont tu as besoin.</p>

<h3>1. Creer et acceder aux elements</h3>

<pre><code># Creer une liste
fruits = ["pomme", "banane", "cerise", "mangue"]
notes = [15, 12, 18, 9, 14]
vide = []  # Liste vide

# Acceder par l'index (commence a 0 !)
print(fruits[0])   # "pomme"
print(fruits[2])   # "cerise"
print(fruits[-1])  # "mangue" (le dernier element)
print(fruits[-2])  # "cerise" (l'avant-dernier)</code></pre>

<div class="info-box important">
<div class="info-box-title">Index a zero</div>
<p>En Python (et dans la plupart des langages), le premier element est a l'index <strong>0</strong>, pas 1. C'est perturbant au debut, mais tu t'y habitueras vite. Pense a un immeuble ou le rez-de-chaussee est le niveau 0.</p>
</div>

<h3>2. Le slicing : decouper une liste</h3>

<p>Le <strong>slicing</strong> (decoupage) permet d'extraire une portion de la liste :</p>

<pre><code>lettres = ["a", "b", "c", "d", "e", "f"]

print(lettres[1:4])   # ["b", "c", "d"] (index 1 a 3)
print(lettres[:3])    # ["a", "b", "c"] (du debut a l'index 2)
print(lettres[3:])    # ["d", "e", "f"] (de l'index 3 a la fin)
print(lettres[::2])   # ["a", "c", "e"] (un element sur deux)
print(lettres[::-1])  # ["f", "e", "d", "c", "b", "a"] (a l'envers !)</code></pre>

<div class="info-box tip">
<div class="info-box-title">Astuce memoire</div>
<p>La syntaxe du slicing c'est <code>liste[debut:fin:pas]</code>. Le <code>debut</code> est inclus, la <code>fin</code> est exclue. Retiens : "j'inclus le debut, j'exclus la fin".</p>
</div>

<h3>3. Modifier une liste</h3>

<p>Les listes sont <strong>mutables</strong> : tu peux les modifier apres leur creation.</p>

<pre><code>jeux = ["Minecraft", "Zelda", "Mario"]

# Ajouter un element a la fin
jeux.append("Pokemon")
print(jeux)  # ["Minecraft", "Zelda", "Mario", "Pokemon"]

# Inserer a une position precise
jeux.insert(1, "Fortnite")
print(jeux)  # ["Minecraft", "Fortnite", "Zelda", "Mario", "Pokemon"]

# Supprimer par valeur
jeux.remove("Mario")
print(jeux)  # ["Minecraft", "Fortnite", "Zelda", "Pokemon"]

# Supprimer par index
supprime = jeux.pop(0)  # Retire et renvoie l'element
print(supprime)  # "Minecraft"

# Longueur de la liste
print(len(jeux))  # 3</code></pre>

<h3>4. Parcourir et manipuler</h3>

<pre><code># Parcourir une liste
scores = [85, 92, 78, 95, 88]

for score in scores:
    print(f"Score : {score}")

# Avec l'index grace a enumerate()
for i, score in enumerate(scores):
    print(f"Joueur {i + 1} : {score} points")

# Verifier si un element existe
if 95 in scores:
    print("Quelqu'un a eu 95 !")

# Trier une liste
scores.sort()               # Tri croissant en place
print(scores)               # [78, 85, 88, 92, 95]
scores.sort(reverse=True)   # Tri decroissant
print(scores)               # [95, 92, 88, 85, 78]

# Fonctions utiles
print(min(scores))   # 78
print(max(scores))   # 95
print(sum(scores))   # 438</code></pre>

<div class="info-box python-tip">
<div class="info-box-title">Technique de pro</div>
<p>Les <strong>list comprehensions</strong> permettent de creer des listes de maniere ultra concise :<br>
<code>carres = [x**2 for x in range(10)]</code> cree la liste <code>[0, 1, 4, 9, 16, 25, 36, 49, 64, 81]</code>. On les verra en detail plus tard !</p>
</div>
`,
    exercise: {
        description: `<p>Tu geres les scores d'un jeu video. Ecris un programme qui :</p>
<ul>
<li>Cree une liste <code>scores</code> contenant au moins 5 scores (des nombres)</li>
<li>Ajoute un nouveau score avec <code>append()</code></li>
<li>Affiche le <strong>meilleur score</strong> avec <code>max()</code></li>
<li>Affiche le <strong>nombre total de scores</strong> avec <code>len()</code></li>
<li>Parcourt la liste avec une boucle <code>for</code> pour afficher chaque score</li>
</ul>`,
        starterCode: `# Gestion des scores d'un jeu video\n\n# 1. Cree ta liste de scores\nscores = []\n\n# 2. Ajoute un score avec append()\n\n# 3. Affiche le meilleur score\n\n# 4. Affiche le nombre total de scores\n\n# 5. Parcours et affiche chaque score\n`,
        hint: `<p>Commence par remplir ta liste : <code>scores = [120, 85, 200, 95, 150]</code>. Ensuite utilise <code>scores.append(180)</code> pour en ajouter un. <code>max(scores)</code> donne le plus grand, et <code>len(scores)</code> donne le nombre d'elements.</p>`,
        validate: function(code) {
            if (!code.includes('scores')) {
                return { success: false, message: "Ta liste doit s'appeler 'scores'." };
            }
            if (!code.includes('[') || !code.includes(']')) {
                return { success: false, message: "Cree une liste avec des crochets [ ]." };
            }
            if (!code.includes('.append(')) {
                return { success: false, message: "Utilise .append() pour ajouter un score a ta liste." };
            }
            if (!code.includes('max(') && !code.includes('max (')) {
                return { success: false, message: "Utilise max() pour trouver le meilleur score." };
            }
            if (!code.includes('len(') && !code.includes('len (')) {
                return { success: false, message: "Utilise len() pour compter le nombre de scores." };
            }
            if (!code.includes('for')) {
                return { success: false, message: "Utilise une boucle 'for' pour parcourir ta liste de scores." };
            }
            if (!code.includes('print')) {
                return { success: false, message: "N'oublie pas d'utiliser print() pour afficher les resultats." };
            }
            return { success: true, message: "Excellent ! Tu sais manipuler les listes comme un pro. Tes scores sont bien geres !" };
        }
    }
};

// ─────────────────────────────────────────────
// LESSON 8 : Fonctions
// ─────────────────────────────────────────────
LESSONS_CONTENT[8] = {
    html: `
<h2>Les fonctions : organise ton code !</h2>

<p>Imagine que tu cuisines. Plutot que de reexpliquer la recette du gateau a chaque fois, tu l'ecris une bonne fois pour toutes et tu la suis quand tu en as besoin. C'est exactement ce que font les <strong>fonctions</strong> en programmation : elles regroupent un bloc de code reutilisable sous un nom.</p>

<h3>1. Definir et appeler une fonction</h3>

<pre><code># Definir une fonction avec 'def'
def saluer():
    print("Salut ! Bienvenue dans le programme.")
    print("On est contents de te voir !")

# Appeler la fonction
saluer()   # Execute le code de la fonction
saluer()   # On peut l'appeler autant de fois qu'on veut !</code></pre>

<div class="info-box important">
<div class="info-box-title">A retenir</div>
<p>Le mot-cle <code>def</code> <strong>definit</strong> la fonction, mais ne l'execute pas. Le code a l'interieur ne s'execute que quand tu <strong>appelles</strong> la fonction avec les parentheses : <code>saluer()</code>.</p>
</div>

<h3>2. Parametres et arguments</h3>

<p>Les fonctions deviennent vraiment puissantes quand on leur passe des <strong>parametres</strong> :</p>

<pre><code># Un parametre
def saluer(prenom):
    print(f"Salut {prenom} ! Ca roule ?")

saluer("Alice")    # "Salut Alice ! Ca roule ?"
saluer("Bob")      # "Salut Bob ! Ca roule ?"

# Plusieurs parametres
def calculer_prix(prix, quantite):
    total = prix * quantite
    print(f"Total : {total} euros")

calculer_prix(9.99, 3)   # "Total : 29.97 euros"

# Parametres par defaut
def commander(plat, boisson="eau"):
    print(f"Commande : {plat} avec {boisson}")

commander("pizza")             # "Commande : pizza avec eau"
commander("burger", "coca")    # "Commande : burger avec coca"</code></pre>

<div class="info-box tip">
<div class="info-box-title">Astuce</div>
<p>Les parametres avec des valeurs par defaut doivent toujours etre places <strong>apres</strong> les parametres sans valeur par defaut. Sinon Python ne sait plus qui est qui !</p>
</div>

<h3>3. Retourner une valeur avec <code>return</code></h3>

<p>Jusqu'ici, nos fonctions affichaient des choses avec <code>print()</code>. Mais souvent, on veut que la fonction <strong>renvoie</strong> un resultat pour l'utiliser ensuite :</p>

<pre><code># Fonction qui retourne un resultat
def calculer_moyenne(notes):
    total = sum(notes)
    moyenne = total / len(notes)
    return moyenne

# Utiliser le resultat
mes_notes = [15, 12, 18, 14, 16]
ma_moyenne = calculer_moyenne(mes_notes)
print(f"Ma moyenne : {ma_moyenne}")

# On peut utiliser le retour directement
if calculer_moyenne(mes_notes) >= 15:
    print("Tres bon travail !")

# Retourner plusieurs valeurs
def min_max(liste):
    return min(liste), max(liste)

minimum, maximum = min_max([3, 7, 1, 9, 4])
print(f"Min: {minimum}, Max: {maximum}")</code></pre>

<div class="info-box warning">
<div class="info-box-title">Piege classique</div>
<p>Ne confonds pas <code>print()</code> et <code>return</code> ! <code>print()</code> affiche quelque chose a l'ecran, mais ne renvoie rien. <code>return</code> renvoie une valeur que tu peux stocker dans une variable ou reutiliser. Dans la vraie programmation, on utilise beaucoup plus <code>return</code> que <code>print()</code>.</p>
</div>

<h3>4. Les docstrings : documenter son code</h3>

<p>Une bonne habitude de developpeur, c'est d'expliquer ce que fait ta fonction avec un <strong>docstring</strong> :</p>

<pre><code>def calculer_imc(poids, taille):
    """
    Calcule l'Indice de Masse Corporelle (IMC).

    Args:
        poids: Le poids en kilogrammes
        taille: La taille en metres

    Returns:
        L'IMC arrondi a 1 decimale
    """
    imc = poids / (taille ** 2)
    return round(imc, 1)

# On peut lire le docstring avec help()
help(calculer_imc)</code></pre>

<div class="info-box python-tip">
<div class="info-box-title">Bonne pratique</div>
<p>Le docstring se place juste apres le <code>def</code>, entre triples guillemets <code>"""..."""</code>. Prends l'habitude d'en ecrire un pour chaque fonction : ton futur toi te remerciera quand tu reliras ton code dans 6 mois !</p>
</div>
`,
    exercise: {
        description: `<p>Cree une fonction <code>calculer_moyenne</code> qui :</p>
<ul>
<li>Prend une liste de notes en <strong>parametre</strong></li>
<li>Contient un <strong>docstring</strong> expliquant ce qu'elle fait</li>
<li><strong>Retourne</strong> la moyenne des notes (utilise <code>return</code>)</li>
<li>Appelle ensuite la fonction avec une liste de notes et affiche le resultat</li>
</ul>`,
        starterCode: `# Cree ta fonction calculer_moyenne\n\ndef calculer_moyenne(notes):\n    # Ajoute un docstring\n    # Calcule et retourne la moyenne\n    pass\n\n# Teste ta fonction\nmes_notes = [14, 16, 12, 18, 10]\nresultat = calculer_moyenne(mes_notes)\nprint(f"Moyenne : {resultat}")\n`,
        hint: `<p>Remplace <code>pass</code> par un docstring entre <code>"""..."""</code>, puis calcule la moyenne avec <code>sum(notes) / len(notes)</code> et renvoie le resultat avec <code>return</code>.</p>`,
        validate: function(code) {
            if (!code.includes('def ')) {
                return { success: false, message: "Tu dois definir une fonction avec 'def'." };
            }
            if (!code.includes('calculer_moyenne')) {
                return { success: false, message: "Ta fonction doit s'appeler 'calculer_moyenne'." };
            }
            if (!code.includes('return')) {
                return { success: false, message: "Ta fonction doit retourner la moyenne avec 'return'." };
            }
            if (!code.includes('"""') && !code.includes("'''")) {
                return { success: false, message: "Ajoute un docstring entre triples guillemets pour documenter ta fonction." };
            }
            if (code.includes('pass') && !code.includes('return')) {
                return { success: false, message: "Remplace 'pass' par le calcul de la moyenne et un return." };
            }
            if (!code.includes('print')) {
                return { success: false, message: "N'oublie pas d'afficher le resultat avec print()." };
            }
            return { success: true, message: "Super ! Ta fonction est bien structuree avec un docstring et un return. Tu codes comme un vrai developpeur !" };
        }
    }
};

// ─────────────────────────────────────────────
// LESSON 9 : Chaines de caracteres
// ─────────────────────────────────────────────
LESSONS_CONTENT[9] = {
    html: `
<h2>Les chaines de caracteres : maitriser le texte</h2>

<p>Les chaines de caracteres (<strong>strings</strong>) sont partout en programmation : noms d'utilisateurs, messages, mots de passe, URLs... Savoir les manipuler est une competence essentielle. Python offre des outils incroyablement puissants pour travailler avec le texte.</p>

<h3>1. Les f-strings : formater du texte facilement</h3>

<p>Les <strong>f-strings</strong> (formatted strings) sont la maniere moderne d'inserer des variables dans du texte :</p>

<pre><code>nom = "Alice"
age = 15
ville = "Paris"

# f-string : on met un f devant les guillemets
message = f"Je m'appelle {nom}, j'ai {age} ans et j'habite a {ville}."
print(message)

# On peut mettre des expressions directement
print(f"Dans 5 ans, j'aurai {age + 5} ans.")
print(f"Mon nom en majuscules : {nom.upper()}")

# Formatage de nombres
prix = 19.99
print(f"Prix : {prix:.2f} euros")      # 19.99
pi = 3.14159265
print(f"Pi arrondi : {pi:.3f}")         # 3.142
score = 42
print(f"Score : {score:05d}")           # 00042 (padding avec des zeros)</code></pre>

<div class="info-box tip">
<div class="info-box-title">Astuce</div>
<p>Avant les f-strings (Python 3.6+), on utilisait <code>.format()</code> ou <code>%</code>. Les f-strings sont plus lisibles et plus rapides. Utilise-les toujours !</p>
</div>

<h3>2. Les methodes de chaines</h3>

<p>Python offre de nombreuses methodes pour transformer les chaines :</p>

<pre><code>texte = "  Bonjour le Monde  "

# Changer la casse
print(texte.upper())     # "  BONJOUR LE MONDE  "
print(texte.lower())     # "  bonjour le monde  "
print(texte.title())     # "  Bonjour Le Monde  "

# Nettoyer les espaces
print(texte.strip())     # "Bonjour le Monde" (enleve les espaces des bords)

# Chercher et remplacer
phrase = "Python est genial, Python est facile"
print(phrase.find("genial"))           # 10 (index de debut)
print(phrase.replace("Python", "JS"))  # "JS est genial, JS est facile"
print(phrase.count("Python"))          # 2

# Verifier le contenu
email = "alice@example.com"
print(email.startswith("alice"))    # True
print(email.endswith(".com"))       # True
print("123".isdigit())             # True
print("abc".isalpha())             # True</code></pre>

<h3>3. Decouper et assembler : <code>split()</code> et <code>join()</code></h3>

<p>Deux methodes ultra utiles pour passer du texte aux listes et inversement :</p>

<pre><code># split() : chaine -> liste
phrase = "Python est un langage formidable"
mots = phrase.split()      # Decoupe par espaces
print(mots)  # ["Python", "est", "un", "langage", "formidable"]

csv_data = "Alice,15,Paris"
infos = csv_data.split(",")  # Decoupe par virgule
print(infos)  # ["Alice", "15", "Paris"]

# join() : liste -> chaine
mots = ["J'adore", "programmer", "en", "Python"]
phrase = " ".join(mots)
print(phrase)  # "J'adore programmer en Python"

# Joindre avec d'autres separateurs
chemin = "/".join(["home", "alice", "documents"])
print(chemin)  # "home/alice/documents"

tags = ", ".join(["python", "code", "fun"])
print(tags)  # "python, code, fun"</code></pre>

<div class="info-box important">
<div class="info-box-title">A retenir</div>
<p><code>split()</code> transforme une chaine en liste, <code>join()</code> fait l'inverse. Ce sont deux methodes que tu utiliseras constamment dans tes projets !</p>
</div>

<h3>4. Le slicing de chaines</h3>

<p>Comme les listes, les chaines supportent le slicing :</p>

<pre><code>texte = "Programmation"

print(texte[0])      # "P"
print(texte[0:6])    # "Progra"
print(texte[-5:])    # "ation"
print(texte[::-1])   # "noirammargorP" (inverse la chaine !)

# Verifier si c'est un palindrome
mot = "kayak"
if mot == mot[::-1]:
    print(f"{mot} est un palindrome !")  # Oui !</code></pre>

<div class="info-box python-tip">
<div class="info-box-title">Le saviez-vous ?</div>
<p>Les chaines sont <strong>immutables</strong> en Python : tu ne peux pas modifier un caractere directement (<code>texte[0] = "p"</code> provoque une erreur). Il faut creer une nouvelle chaine. C'est different des listes qui, elles, sont mutables.</p>
</div>
`,
    exercise: {
        description: `<p>Ecris un programme qui analyse une phrase :</p>
<ul>
<li>Cree une variable <code>phrase</code> contenant une phrase de ton choix (au moins 5 mots)</li>
<li>Affiche la phrase en <strong>majuscules</strong> avec <code>.upper()</code></li>
<li>Decoupe la phrase en mots avec <code>.split()</code> et affiche le nombre de mots</li>
<li>Utilise <code>.replace()</code> pour remplacer un mot de la phrase</li>
<li>Utilise une <strong>f-string</strong> pour afficher un message avec le nombre de mots</li>
</ul>`,
        starterCode: `# Analyse de phrase\n\n# 1. Cree ta phrase\nphrase = ""\n\n# 2. Affiche en majuscules\n\n# 3. Decoupe en mots et compte\n\n# 4. Remplace un mot\n\n# 5. Affiche un resume avec une f-string\n`,
        hint: `<p>Exemple : <code>phrase = "Python est le meilleur langage du monde"</code>. Puis <code>print(phrase.upper())</code>, <code>mots = phrase.split()</code>, <code>print(len(mots))</code>, <code>nouvelle = phrase.replace("monde", "univers")</code>, et <code>print(f"La phrase a {len(mots)} mots")</code>.</p>`,
        validate: function(code) {
            if (!code.includes('phrase')) {
                return { success: false, message: "Cree une variable 'phrase' contenant ta phrase." };
            }
            if (!code.includes('.upper()')) {
                return { success: false, message: "Utilise .upper() pour afficher la phrase en majuscules." };
            }
            if (!code.includes('.split()')) {
                return { success: false, message: "Utilise .split() pour decouper la phrase en mots." };
            }
            if (!code.includes('.replace(')) {
                return { success: false, message: "Utilise .replace() pour remplacer un mot de la phrase." };
            }
            if (!code.includes('f"') && !code.includes("f'")) {
                return { success: false, message: "Utilise une f-string (f\"...\") pour formater ton message de resume." };
            }
            if (!code.includes('print')) {
                return { success: false, message: "N'oublie pas d'afficher tes resultats avec print()." };
            }
            return { success: true, message: "Parfait ! Tu sais manipuler les chaines comme un ninja du texte. Les f-strings n'ont plus de secret pour toi !" };
        }
    }
};

// ─────────────────────────────────────────────
// LESSON 10 : Entrees utilisateur
// ─────────────────────────────────────────────
LESSONS_CONTENT[10] = {
    html: `
<h2>Les entrees utilisateur : dialogue avec ton programme</h2>

<p>Un programme qui ne fait qu'afficher des choses, c'est un peu comme un film : tu regardes sans pouvoir participer. Avec la fonction <code>input()</code>, ton programme devient <strong>interactif</strong> : l'utilisateur peut entrer des donnees, repondre a des questions, et influencer le deroulement du programme.</p>

<h3>1. La fonction <code>input()</code></h3>

<pre><code># Demander le prenom
prenom = input("Comment tu t'appelles ? ")
print(f"Salut {prenom} !")

# Demander l'age
age_texte = input("Quel age as-tu ? ")
print(f"Tu as entre : {age_texte}")
print(type(age_texte))  # &lt;class 'str'&gt; -- c'est du texte !</code></pre>

<div class="info-box warning">
<div class="info-box-title">Attention : tout est du texte !</div>
<p><code>input()</code> renvoie <strong>toujours</strong> une chaine de caracteres, meme si l'utilisateur tape un nombre. Si tu tapes <code>15</code>, tu obtiens la chaine <code>"15"</code>, pas le nombre <code>15</code>. Il faut <strong>convertir</strong> le type pour faire des calculs !</p>
</div>

<h3>2. Conversion de types</h3>

<p>Pour transformer le texte en nombre, on utilise les fonctions de conversion :</p>

<pre><code># Convertir en entier
age_texte = input("Ton age : ")
age = int(age_texte)           # str -> int
print(f"Dans 10 ans tu auras {age + 10} ans")

# Convertir en decimal
prix_texte = input("Prix du produit : ")
prix = float(prix_texte)       # str -> float
tva = prix * 0.20
print(f"Prix TTC : {prix + tva:.2f} euros")

# En une seule ligne (raccourci courant)
nombre = int(input("Donne un nombre : "))
print(f"Le double est {nombre * 2}")</code></pre>

<div class="info-box tip">
<div class="info-box-title">Astuce</div>
<p>Le raccourci <code>int(input("..."))</code> combine la saisie et la conversion en une seule ligne. C'est tres courant en Python et ca rend le code plus compact.</p>
</div>

<h3>3. Le pattern de validation</h3>

<p>Que se passe-t-il si l'utilisateur tape "abc" quand on attend un nombre ? Le programme <strong>plante</strong> avec une erreur. Il faut <strong>valider</strong> les entrees. Voici le pattern classique :</p>

<pre><code># Methode 1 : verifier avant de convertir
reponse = input("Entre un nombre : ")
if reponse.isdigit():
    nombre = int(reponse)
    print(f"Ton nombre : {nombre}")
else:
    print("Ce n'est pas un nombre valide !")

# Methode 2 : boucle de validation (le plus robuste)
while True:
    reponse = input("Entre un nombre entre 1 et 100 : ")
    if reponse.isdigit():
        nombre = int(reponse)
        if 1 <= nombre <= 100:
            break  # Tout est bon, on sort de la boucle
        else:
            print("Le nombre doit etre entre 1 et 100 !")
    else:
        print("Entre un nombre valide !")

print(f"Nombre choisi : {nombre}")

# Methode 3 : try/except (on verra ca en detail plus tard)
try:
    nombre = int(input("Un nombre : "))
    print(f"Super, tu as entre {nombre}")
except ValueError:
    print("Ce n'est pas un nombre !")</code></pre>

<div class="info-box important">
<div class="info-box-title">Regle d'or de la programmation</div>
<p>Ne fais <strong>jamais</strong> confiance aux donnees de l'utilisateur ! Verifie toujours que l'entree est valide avant de l'utiliser. C'est une habitude fondamentale en developpement professionnel.</p>
</div>

<h3>4. Exemple complet : mini quiz interactif</h3>

<p>Combinons tout ce qu'on a appris pour creer un petit jeu :</p>

<pre><code># Mini quiz
print("=== Quiz Python ===")
score = 0

# Question 1
reponse = input("Quel mot-cle permet de definir une fonction ? ")
if reponse.lower().strip() == "def":
    print("Correct !")
    score += 1
else:
    print(f"Non, c'etait 'def'. Tu as repondu '{reponse}'.")

# Question 2
reponse = input("Combien vaut 2 ** 8 ? ")
if reponse.strip() == "256":
    print("Bravo !")
    score += 1
else:
    print("Non, 2 ** 8 = 256.")

# Question 3
reponse = input("Quel type renvoie input() ? (str/int/float) ")
if reponse.lower().strip() == "str":
    print("Exactement !")
    score += 1
else:
    print("Non, input() renvoie toujours str.")

# Resultat
print(f"\\nScore final : {score}/3")
if score == 3:
    print("Parfait ! Tu es un expert Python !")
elif score >= 2:
    print("Bien joue, tu maitrises presque tout !")
else:
    print("Continue a t'entrainer, tu vas y arriver !")</code></pre>

<div class="info-box python-tip">
<div class="info-box-title">Bonne pratique</div>
<p>Utilise toujours <code>.strip()</code> sur les entrees utilisateur pour supprimer les espaces accidentels, et <code>.lower()</code> quand tu compares du texte. Ainsi, "Def", "DEF" et " def " seront tous acceptes.</p>
</div>
`,
    exercise: {
        description: `<p>Cree un <strong>mini calculateur interactif</strong> qui :</p>
<ul>
<li>Demande un premier nombre avec <code>input()</code></li>
<li>Demande un deuxieme nombre avec <code>input()</code></li>
<li>Convertit les entrees en nombres avec <code>int()</code> ou <code>float()</code></li>
<li>Affiche la <strong>somme</strong>, la <strong>difference</strong> et le <strong>produit</strong> des deux nombres</li>
<li>Utilise des <strong>f-strings</strong> pour formater l'affichage</li>
</ul>
<p><em>Bonus : ajoute une validation avec <code>while</code> et <code>isdigit()</code> pour verifier que l'utilisateur entre bien des nombres.</em></p>`,
        starterCode: `# Mini calculateur interactif\n\n# 1. Demande le premier nombre\n\n# 2. Demande le deuxieme nombre\n\n# 3. Convertis en nombres\n\n# 4. Affiche les resultats avec des f-strings\n`,
        hint: `<p>Utilise <code>a = input("Premier nombre : ")</code> puis <code>a = int(a)</code> (ou <code>float(a)</code>). Fais pareil pour le deuxieme nombre. Ensuite affiche : <code>print(f"{a} + {b} = {a + b}")</code>. Pour le bonus, entoure la saisie avec <code>while True:</code> et <code>break</code> quand c'est valide.</p>`,
        validate: function(code) {
            if (!code.includes('input(') && !code.includes('input (')) {
                return { success: false, message: "Utilise input() pour demander des nombres a l'utilisateur." };
            }
            // Count input() calls
            var inputCount = (code.match(/input\s*\(/g) || []).length;
            if (inputCount < 2) {
                return { success: false, message: "Tu dois demander au moins deux nombres avec input()." };
            }
            if (!code.includes('int(') && !code.includes('float(')) {
                return { success: false, message: "Convertis les entrees en nombres avec int() ou float()." };
            }
            if (!code.includes('+')) {
                return { success: false, message: "Calcule la somme des deux nombres (utilise +)." };
            }
            if (!code.includes('-')) {
                return { success: false, message: "Calcule la difference des deux nombres (utilise -)." };
            }
            if (!code.includes('*')) {
                return { success: false, message: "Calcule le produit des deux nombres (utilise *)." };
            }
            if (!code.includes('f"') && !code.includes("f'")) {
                return { success: false, message: "Utilise des f-strings pour formater l'affichage des resultats." };
            }
            if (!code.includes('print')) {
                return { success: false, message: "N'oublie pas d'afficher les resultats avec print()." };
            }
            // Bonus check
            var hasValidation = code.includes('while') && (code.includes('isdigit') || code.includes('try'));
            var bonusMsg = hasValidation ? " Et bravo pour la validation des entrees, c'est du code professionnel !" : "";
            return { success: true, message: "Genial ! Ton calculateur interactif fonctionne parfaitement. Tu sais maintenant creer des programmes qui dialoguent avec l'utilisateur !" + bonusMsg };
        }
    }
};
