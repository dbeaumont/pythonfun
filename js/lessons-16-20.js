// ============================================================
// LESSONS 16-20: Expert Python Lessons (French)
// Encapsulation, Dictionnaires, Exceptions, Modules, Projet Final
// ============================================================

// ---------- LESSON 16: Encapsulation ----------
LESSONS_CONTENT[16] = {
    html: `
        <h2>L'Encapsulation en Python 🔒</h2>

        <p>L'<strong>encapsulation</strong> est un des piliers de la programmation orientée objet.
        L'idée est simple : <em>protéger les données internes</em> d'un objet pour éviter qu'on
        les modifie n'importe comment. Imagine un coffre-fort : tu ne veux pas que n'importe qui
        puisse l'ouvrir, il faut passer par une serrure (un mécanisme contrôlé).</p>

        <h3>1. Attributs "privés" par convention</h3>

        <p>En Python, il n'y a pas de vrai attribut privé comme dans d'autres langages.
        On utilise une <strong>convention</strong> : un underscore <code>_</code> devant le nom
        signifie "cet attribut est interne, ne le touche pas directement".</p>

<pre><code>class CompteBancaire:
    def __init__(self, titulaire, solde_initial):
        self.titulaire = titulaire      # Public : tout le monde peut y accéder
        self._solde = solde_initial     # "Privé" par convention
        self._historique = []           # "Privé" par convention

    def deposer(self, montant):
        if montant > 0:
            self._solde += montant
            self._historique.append(f"+{montant}€")

    def retirer(self, montant):
        if 0 < montant <= self._solde:
            self._solde -= montant
            self._historique.append(f"-{montant}€")
        else:
            print("Fonds insuffisants !")

compte = CompteBancaire("Alice", 100)
compte.deposer(50)
compte.retirer(30)
print(compte._solde)  # 120 - ça marche, mais c'est MAL VU !
</code></pre>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Attention</div>
            <p>Le underscore <code>_</code> est juste une <strong>convention</strong>. Python ne t'empêche
            pas d'accéder à <code>_solde</code>, mais les développeurs savent qu'il ne faut pas le faire
            directement. C'est comme une pancarte "Ne pas toucher" — tu peux, mais tu ne devrais pas !</p>
        </div>

        <h3>2. Le double underscore (name mangling)</h3>

        <p>Si tu veux aller plus loin, le <strong>double underscore</strong> <code>__</code> rend
        l'accès encore plus difficile grâce au <em>name mangling</em> (Python modifie le nom de l'attribut en interne).</p>

<pre><code>class JoueurSecret:
    def __init__(self, nom, code_secret):
        self.nom = nom
        self.__code_secret = code_secret  # Double underscore

    def verifier_code(self, tentative):
        return tentative == self.__code_secret

joueur = JoueurSecret("Bob", "1234")
# print(joueur.__code_secret)  # AttributeError !
print(joueur.verifier_code("1234"))  # True
# Mais on peut quand même y accéder (Python n'est pas un bunker) :
# print(joueur._JoueurSecret__code_secret)  # "1234"
</code></pre>

        <h3>3. Les Properties : le décorateur @property</h3>

        <p>Les <strong>properties</strong> sont la manière élégante de contrôler l'accès aux attributs.
        On crée des <em>getters</em> et <em>setters</em> qui ressemblent à des attributs normaux mais
        qui exécutent du code en coulisses.</p>

<pre><code>class Personnage:
    def __init__(self, nom, niveau=1):
        self._nom = nom
        self._niveau = niveau
        self._vie_max = niveau * 100
        self._vie = self._vie_max

    @property
    def vie(self):
        """Getter : retourne la vie actuelle."""
        return self._vie

    @vie.setter
    def vie(self, nouvelle_vie):
        """Setter : contrôle la modification de la vie."""
        if nouvelle_vie < 0:
            self._vie = 0
            print(f"{self._nom} est KO !")
        elif nouvelle_vie > self._vie_max:
            self._vie = self._vie_max
            print("Vie au maximum !")
        else:
            self._vie = nouvelle_vie

    @property
    def est_vivant(self):
        """Property en lecture seule (pas de setter)."""
        return self._vie > 0

    @property
    def nom(self):
        return self._nom

hero = Personnage("Aria", niveau=5)
print(hero.vie)         # 500 (utilise le getter)
hero.vie = 300          # Utilise le setter
hero.vie = -50          # "Aria est KO !"
print(hero.est_vivant)  # False
# hero.est_vivant = True  # AttributeError ! Pas de setter défini
</code></pre>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>Avec <code>@property</code>, ton code reste propre : on écrit <code>hero.vie = 300</code>
            au lieu de <code>hero.set_vie(300)</code>. C'est du Python <strong>pythonique</strong> !</p>
        </div>

        <h3>4. Exemple complet : un système de notes</h3>

<pre><code>class Eleve:
    def __init__(self, prenom, classe):
        self._prenom = prenom
        self._classe = classe
        self._notes = []

    @property
    def prenom(self):
        return self._prenom

    @property
    def notes(self):
        # On retourne une copie pour empêcher la modification directe
        return self._notes.copy()

    @property
    def moyenne(self):
        if not self._notes:
            return 0
        return round(sum(self._notes) / len(self._notes), 2)

    def ajouter_note(self, note):
        if not isinstance(note, (int, float)):
            raise TypeError("La note doit être un nombre !")
        if 0 <= note <= 20:
            self._notes.append(note)
        else:
            raise ValueError("La note doit être entre 0 et 20 !")

    @property
    def appreciation(self):
        m = self.moyenne
        if m >= 16:
            return "Excellent !"
        elif m >= 14:
            return "Très bien"
        elif m >= 12:
            return "Bien"
        elif m >= 10:
            return "Assez bien"
        else:
            return "Peut mieux faire"

    def __str__(self):
        return f"{self._prenom} ({self._classe}) - Moyenne: {self.moyenne}/20 - {self.appreciation}"

eleve = Eleve("Léa", "3ème B")
eleve.ajouter_note(15)
eleve.ajouter_note(17)
eleve.ajouter_note(14)
print(eleve)  # Léa (3ème B) - Moyenne: 15.33/20 - Très bien
print(eleve.notes)  # [15, 17, 14] (c'est une copie !)
</code></pre>

        <div class="info-box python-tip">
            <div class="info-box-title">🐍 Le saviez-vous ?</div>
            <p>En Python, la philosophie est "We're all consenting adults here" (Nous sommes tous des
            adultes consentants). L'encapsulation repose sur la <strong>confiance</strong> et les
            <strong>conventions</strong>, pas sur des restrictions techniques dures.</p>
        </div>
    `,
    exercise: {
        description: `
            <p>Crée une classe <code>Thermostat</code> avec de l'encapsulation :</p>
            <ul>
                <li>Un attribut privé <code>_temperature</code> initialisé dans <code>__init__</code></li>
                <li>Une <strong>property</strong> <code>temperature</code> avec un <strong>getter</strong> qui retourne la température</li>
                <li>Un <strong>setter</strong> qui empêche de mettre une température en dessous de <code>5</code> ou au-dessus de <code>35</code></li>
                <li>Une property en lecture seule <code>etat</code> qui retourne <code>"froid"</code> si temp &lt; 15, <code>"confort"</code> si entre 15 et 25, <code>"chaud"</code> sinon</li>
                <li>Crée une instance <code>t</code> avec une température de <code>20</code></li>
            </ul>
        `,
        starterCode: `# Classe Thermostat avec encapsulation\nclass Thermostat:\n    def __init__(self, temperature):\n        # Initialise _temperature\n        pass\n\n    # Crée la property temperature (getter)\n\n    # Crée le setter temperature\n\n    # Crée la property etat (lecture seule)\n\n# Crée une instance t avec 20 degrés\n`,
        hint: `<p>Utilise <code>@property</code> pour le getter, puis <code>@temperature.setter</code> pour le setter.
        Dans le setter, utilise <code>max(5, min(35, valeur))</code> pour limiter la température, ou des conditions <code>if</code>.
        Pour <code>etat</code>, crée juste un <code>@property</code> sans setter.</p>`,
        validate: function(code) {
            if (!code.includes('class Thermostat')) {
                return { success: false, message: "Tu dois définir la classe Thermostat." };
            }
            if (!code.includes('_temperature')) {
                return { success: false, message: "Utilise un attribut privé _temperature (avec underscore)." };
            }
            if (!code.includes('@property')) {
                return { success: false, message: "Tu dois utiliser le décorateur @property pour créer un getter." };
            }
            if (!code.includes('@temperature.setter') && !code.includes('setter')) {
                return { success: false, message: "Tu dois créer un setter pour la property temperature avec @temperature.setter." };
            }
            if (!code.includes('def etat')) {
                return { success: false, message: "Tu dois créer une property 'etat' (lecture seule)." };
            }
            var hasLimits = (code.includes('35') && code.includes('5'));
            if (!hasLimits) {
                return { success: false, message: "Le setter doit limiter la température entre 5 et 35." };
            }
            var hasStates = (code.includes('"froid"') || code.includes("'froid'")) &&
                            (code.includes('"confort"') || code.includes("'confort'")) &&
                            (code.includes('"chaud"') || code.includes("'chaud'"));
            if (!hasStates) {
                return { success: false, message: "La property etat doit retourner 'froid', 'confort' ou 'chaud'." };
            }
            if (!code.includes('Thermostat(20)') && !code.includes('Thermostat( 20)')) {
                return { success: false, message: "Crée une instance t = Thermostat(20)." };
            }
            return { success: true, message: "Parfait ! Tu maîtrises l'encapsulation avec @property ! Ton thermostat est bien protégé. 🔒" };
        }
    }
};

// ---------- LESSON 17: Dictionnaires ----------
LESSONS_CONTENT[17] = {
    html: `
        <h2>Les Dictionnaires en Python 📖</h2>

        <p>Les <strong>dictionnaires</strong> sont l'une des structures de données les plus puissantes
        de Python. Contrairement aux listes (qui utilisent des indices numériques), les dictionnaires
        associent des <strong>clés</strong> à des <strong>valeurs</strong>. Pense à un vrai dictionnaire :
        tu cherches un <em>mot</em> (la clé) pour trouver sa <em>définition</em> (la valeur).</p>

        <h3>1. Créer et manipuler un dictionnaire</h3>

<pre><code># Création d'un dictionnaire
personnage = {
    "nom": "Aria",
    "classe": "Mage",
    "niveau": 12,
    "vie": 340,
    "inventaire": ["bâton magique", "potion de mana"]
}

# Accéder à une valeur
print(personnage["nom"])       # "Aria"
print(personnage["niveau"])    # 12

# Méthode .get() - plus sûre (pas d'erreur si la clé n'existe pas)
print(personnage.get("mana", 0))        # 0 (valeur par défaut)
print(personnage.get("nom", "Inconnu")) # "Aria"

# Modifier une valeur
personnage["niveau"] = 13
personnage["vie"] = 370

# Ajouter une nouvelle clé
personnage["mana"] = 200
personnage["guilde"] = "Les Étoiles"

# Supprimer une clé
del personnage["guilde"]
potion = personnage["inventaire"].pop(1)  # Retire "potion de mana"

print(personnage)
</code></pre>

        <div class="info-box important">
            <div class="info-box-title">📌 Important</div>
            <p>Utilise <code>.get(cle, defaut)</code> plutôt que <code>dict[cle]</code> quand tu n'es
            pas sûr que la clé existe. Sinon, tu auras une <code>KeyError</code> !</p>
        </div>

        <h3>2. Les méthodes essentielles</h3>

<pre><code>scores = {
    "Alice": 2800,
    "Bob": 3200,
    "Charlie": 1500,
    "Diana": 4100
}

# .keys() - toutes les clés
print(list(scores.keys()))    # ['Alice', 'Bob', 'Charlie', 'Diana']

# .values() - toutes les valeurs
print(list(scores.values()))  # [2800, 3200, 1500, 4100]

# .items() - paires (clé, valeur)
print(list(scores.items()))   # [('Alice', 2800), ('Bob', 3200), ...]

# Vérifier si une clé existe
print("Alice" in scores)     # True
print("Eve" in scores)       # False

# .update() - fusionner deux dictionnaires
nouveaux_scores = {"Eve": 3600, "Alice": 3000}
scores.update(nouveaux_scores)  # Alice est mis à jour, Eve est ajouté

# len() - nombre de paires clé/valeur
print(len(scores))  # 5

# Trouver le meilleur joueur
meilleur = max(scores, key=scores.get)
print(f"Champion : {meilleur} avec {scores[meilleur]} points !")
</code></pre>

        <h3>3. Itérer sur un dictionnaire</h3>

<pre><code>pokedex = {
    "Pikachu": {"type": "Électrique", "pv": 35, "attaque": 55},
    "Dracaufeu": {"type": "Feu", "pv": 78, "attaque": 84},
    "Tortank": {"type": "Eau", "pv": 79, "attaque": 83},
    "Florizarre": {"type": "Plante", "pv": 80, "attaque": 82}
}

# Itérer sur les clés
for nom in pokedex:
    print(f"Pokémon : {nom}")

# Itérer sur les clés et valeurs (le plus courant)
for nom, stats in pokedex.items():
    print(f"{nom} - Type: {stats['type']}, PV: {stats['pv']}")

# Filtrer avec une compréhension de dictionnaire
puissants = {nom: stats for nom, stats in pokedex.items() if stats["attaque"] > 80}
print(puissants)

# Créer un classement par PV
classement = sorted(pokedex.items(), key=lambda x: x[1]["pv"], reverse=True)
for rang, (nom, stats) in enumerate(classement, 1):
    print(f"{rang}. {nom} - {stats['pv']} PV")
</code></pre>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>La <strong>compréhension de dictionnaire</strong> <code>{cle: val for cle, val in ...}</code>
            est super pratique pour créer ou filtrer des dictionnaires en une seule ligne !</p>
        </div>

        <h3>4. Dictionnaires imbriqués : un mini-jeu</h3>

<pre><code># Structure d'un jeu avec des dictionnaires imbriqués
jeu = {
    "joueur": {
        "nom": "Hero",
        "stats": {"force": 10, "agilite": 8, "intelligence": 12},
        "inventaire": {
            "arme": {"nom": "Épée en fer", "degats": 15},
            "armure": {"nom": "Cotte de mailles", "defense": 10},
            "potions": [
                {"type": "vie", "effet": 50},
                {"type": "mana", "effet": 30}
            ]
        }
    },
    "monde": {
        "foret_sombre": {
            "description": "Une forêt inquiétante...",
            "monstres": ["Loup", "Gobelin"],
            "tresor": "Amulette d'or"
        },
        "donjon_ancien": {
            "description": "Un donjon oublié depuis des siècles...",
            "monstres": ["Squelette", "Dragon"],
            "tresor": "Épée légendaire"
        }
    }
}

# Accéder aux données imbriquées
print(jeu["joueur"]["stats"]["intelligence"])     # 12
print(jeu["joueur"]["inventaire"]["arme"]["nom"]) # "Épée en fer"
print(jeu["monde"]["foret_sombre"]["monstres"])   # ["Loup", "Gobelin"]

# Modifier des données imbriquées
jeu["joueur"]["stats"]["force"] += 2
jeu["joueur"]["inventaire"]["potions"].append({"type": "force", "effet": 5})

# Parcourir les zones du monde
for zone, infos in jeu["monde"].items():
    print(f"\\n--- {zone.replace('_', ' ').title()} ---")
    print(f"  {infos['description']}")
    print(f"  Monstres : {', '.join(infos['monstres'])}")
    print(f"  Trésor : {infos['tresor']}")
</code></pre>

        <div class="info-box python-tip">
            <div class="info-box-title">🐍 Le saviez-vous ?</div>
            <p>Les dictionnaires Python sont incroyablement rapides pour rechercher une clé.
            Que tu aies 10 ou 10 millions de clés, la recherche prend quasiment le même temps !
            C'est grâce aux <strong>tables de hachage</strong> utilisées en interne.</p>
        </div>
    `,
    exercise: {
        description: `
            <p>Crée un <strong>carnet de contacts</strong> avec des dictionnaires :</p>
            <ul>
                <li>Un dictionnaire <code>contacts</code> avec au moins <strong>3 contacts</strong></li>
                <li>Chaque contact est un dict imbriqué avec les clés : <code>"tel"</code>, <code>"email"</code>, <code>"age"</code></li>
                <li>Utilise une boucle <code>for</code> avec <code>.items()</code> pour afficher chaque contact</li>
                <li>Utilise <code>.get()</code> au moins une fois</li>
                <li>Ajoute un nouveau contact au dictionnaire après sa création</li>
            </ul>
        `,
        starterCode: `# Carnet de contacts\ncontacts = {\n    # Ajoute au moins 3 contacts ici\n    # Format: "Nom": {"tel": "...", "email": "...", "age": ...}\n}\n\n# Ajoute un nouveau contact\n\n# Parcours et affiche tous les contacts avec .items()\n\n# Utilise .get() pour chercher un contact\n`,
        hint: `<p>Crée le dictionnaire avec la syntaxe <code>{"Nom": {"tel": "06...", "email": "...", "age": 16}, ...}</code>.
        Pour la boucle, utilise <code>for nom, infos in contacts.items():</code>.
        Pour <code>.get()</code>, essaie <code>contacts.get("Inconnu", "Contact non trouvé")</code>.</p>`,
        validate: function(code) {
            if (!code.includes('contacts')) {
                return { success: false, message: "Tu dois créer un dictionnaire appelé 'contacts'." };
            }
            if (!code.includes('{') || !code.includes('}')) {
                return { success: false, message: "Tu dois utiliser des accolades pour créer ton dictionnaire." };
            }
            if (!code.includes('"tel"') && !code.includes("'tel'")) {
                return { success: false, message: "Chaque contact doit avoir une clé 'tel'." };
            }
            if (!code.includes('"email"') && !code.includes("'email'")) {
                return { success: false, message: "Chaque contact doit avoir une clé 'email'." };
            }
            if (!code.includes('"age"') && !code.includes("'age'")) {
                return { success: false, message: "Chaque contact doit avoir une clé 'age'." };
            }
            if (!code.includes('.items()')) {
                return { success: false, message: "Utilise .items() pour parcourir ton dictionnaire." };
            }
            if (!code.includes('for ')) {
                return { success: false, message: "Utilise une boucle for pour parcourir les contacts." };
            }
            if (!code.includes('.get(')) {
                return { success: false, message: "Utilise la méthode .get() au moins une fois." };
            }
            // Check for at least 3 contacts (look for nested dicts)
            var telCount = (code.match(/"tel"|'tel'/g) || []).length;
            if (telCount < 3) {
                return { success: false, message: "Tu dois avoir au moins 3 contacts (je n'en vois que " + telCount + ")." };
            }
            // Check that a new contact is added after creation
            if (!code.includes('contacts[')) {
                return { success: false, message: "Ajoute un nouveau contact avec contacts[\"Nouveau\"] = {...}." };
            }
            return { success: true, message: "Super travail ! Ton carnet de contacts est bien structuré avec des dictionnaires imbriqués ! 📖" };
        }
    }
};

// ---------- LESSON 18: Exceptions ----------
LESSONS_CONTENT[18] = {
    html: `
        <h2>Gestion des Exceptions en Python ⚡</h2>

        <p>Les <strong>exceptions</strong> sont des erreurs qui surviennent pendant l'exécution de ton
        programme. Au lieu de le laisser planter, Python te permet de <em>capturer</em> ces erreurs et
        de réagir intelligemment. C'est comme avoir un filet de sécurité sous un trapéziste !</p>

        <h3>1. try / except : capturer les erreurs</h3>

<pre><code># Sans gestion d'erreur : le programme plante !
# nombre = int(input("Donne un nombre : "))  # Si l'utilisateur tape "abc" -> CRASH

# Avec try/except : on gère le problème
try:
    nombre = int("abc")  # Cela va provoquer une erreur
    print(f"Le nombre est {nombre}")
except ValueError:
    print("Ce n'est pas un nombre valide !")

# On peut capturer plusieurs types d'exceptions
def diviser(a, b):
    try:
        resultat = a / b
        return resultat
    except ZeroDivisionError:
        print("Impossible de diviser par zéro !")
        return None
    except TypeError:
        print("Les deux arguments doivent être des nombres !")
        return None

print(diviser(10, 3))   # 3.333...
print(diviser(10, 0))   # "Impossible de diviser par zéro !" -> None
print(diviser("a", 3))  # "Les deux arguments doivent être des nombres !" -> None
</code></pre>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Attention</div>
            <p>N'utilise <strong>jamais</strong> un <code>except</code> tout seul sans préciser le type
            d'exception ! Un <code>except:</code> nu attrape TOUTES les erreurs, même celles que tu ne
            voulais pas cacher. C'est comme mettre du scotch sur le voyant "moteur" de ta voiture :
            le problème est toujours là !</p>
        </div>

        <h3>2. else et finally</h3>

        <p>Le bloc <code>else</code> s'exécute si <strong>aucune</strong> exception n'a été levée.
        Le bloc <code>finally</code> s'exécute <strong>toujours</strong>, qu'il y ait eu une erreur ou non.</p>

<pre><code>def lire_fichier_score(nom_fichier):
    try:
        fichier = open(nom_fichier, "r")
        contenu = fichier.read()
        score = int(contenu)
    except FileNotFoundError:
        print(f"Le fichier '{nom_fichier}' n'existe pas !")
        score = 0
    except ValueError:
        print("Le fichier ne contient pas un score valide !")
        score = 0
    else:
        # S'exécute SEULEMENT si tout s'est bien passé
        print(f"Score chargé avec succès : {score}")
    finally:
        # S'exécute TOUJOURS (nettoyage)
        print("Fin de la lecture du fichier.")

    return score

# Exemple d'utilisation
# score = lire_fichier_score("scores.txt")

# Exemple plus concret : un jeu de devinette
import random

def jeu_devinette():
    secret = random.randint(1, 100)
    tentatives = 0

    while True:
        try:
            reponse = int(input("Devine le nombre (1-100) : "))
            tentatives += 1

            if reponse < secret:
                print("Plus grand !")
            elif reponse > secret:
                print("Plus petit !")
            else:
                print(f"Bravo ! Trouvé en {tentatives} tentatives !")
                break
        except ValueError:
            print("Entre un NOMBRE, pas du texte !")
        except KeyboardInterrupt:
            print("\\nPartie annulée. À bientôt !")
            break
</code></pre>

        <h3>3. Lever des exceptions avec raise</h3>

        <p>Tu peux aussi <strong>créer tes propres erreurs</strong> avec le mot-clé <code>raise</code>.
        C'est utile pour signaler quand quelque chose ne va pas dans TON code.</p>

<pre><code>class Personnage:
    def __init__(self, nom, age):
        if not isinstance(nom, str) or len(nom) == 0:
            raise ValueError("Le nom doit être une chaîne non vide !")
        if not isinstance(age, int) or age < 0:
            raise ValueError("L'âge doit être un entier positif !")
        if age > 1000:
            raise ValueError("Même les elfes ne vivent pas aussi longtemps !")

        self.nom = nom
        self.age = age

    def attaquer(self, cible):
        if not isinstance(cible, Personnage):
            raise TypeError("Tu ne peux attaquer qu'un autre Personnage !")
        if cible is self:
            raise ValueError("Tu ne peux pas t'attaquer toi-même !")
        print(f"{self.nom} attaque {cible.nom} !")

# Utilisation
try:
    hero = Personnage("Aria", 25)
    mechant = Personnage("Goblin", 50)
    hero.attaquer(mechant)   # OK
    hero.attaquer("un mur")  # TypeError !
except (ValueError, TypeError) as e:
    print(f"Erreur : {e}")
</code></pre>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>Utilise <code>as e</code> après <code>except</code> pour capturer le message d'erreur
            dans une variable. Très pratique pour afficher un message utile à l'utilisateur !</p>
        </div>

        <h3>4. Exceptions personnalisées</h3>

        <p>Tu peux créer tes <strong>propres types d'exceptions</strong> en héritant de la classe
        <code>Exception</code>. C'est super utile pour un gros projet !</p>

<pre><code># Exceptions personnalisées pour un jeu
class ErreurJeu(Exception):
    """Exception de base pour le jeu."""
    pass

class InventairePlein(ErreurJeu):
    """L'inventaire est plein !"""
    def __init__(self, objet, taille_max):
        self.objet = objet
        self.taille_max = taille_max
        super().__init__(f"Impossible d'ajouter '{objet}' : inventaire plein ({taille_max} objets max) !")

class ObjetIntrouvable(ErreurJeu):
    """L'objet n'est pas dans l'inventaire."""
    def __init__(self, objet):
        self.objet = objet
        super().__init__(f"L'objet '{objet}' n'est pas dans l'inventaire !")

class ManaInsuffisant(ErreurJeu):
    """Pas assez de mana pour lancer le sort."""
    pass

class Inventaire:
    def __init__(self, taille_max=5):
        self._objets = []
        self._taille_max = taille_max

    def ajouter(self, objet):
        if len(self._objets) >= self._taille_max:
            raise InventairePlein(objet, self._taille_max)
        self._objets.append(objet)
        print(f"'{objet}' ajouté à l'inventaire !")

    def retirer(self, objet):
        if objet not in self._objets:
            raise ObjetIntrouvable(objet)
        self._objets.remove(objet)
        print(f"'{objet}' retiré de l'inventaire.")

# Utilisation
sac = Inventaire(taille_max=3)
try:
    sac.ajouter("Épée")
    sac.ajouter("Bouclier")
    sac.ajouter("Potion")
    sac.ajouter("Arc")        # Boom ! InventairePlein
except InventairePlein as e:
    print(f"Oups : {e}")
except ErreurJeu as e:
    print(f"Erreur de jeu : {e}")
</code></pre>

        <div class="info-box python-tip">
            <div class="info-box-title">🐍 Les exceptions courantes</div>
            <p><code>ValueError</code> — mauvaise valeur | <code>TypeError</code> — mauvais type |
            <code>KeyError</code> — clé absente dans un dict | <code>IndexError</code> — index hors limites |
            <code>FileNotFoundError</code> — fichier introuvable | <code>ZeroDivisionError</code> — division par zéro |
            <code>AttributeError</code> — attribut inexistant | <code>NameError</code> — variable non définie</p>
        </div>
    `,
    exercise: {
        description: `
            <p>Crée un système de <strong>coffre-fort numérique</strong> avec gestion d'exceptions :</p>
            <ul>
                <li>Une exception personnalisée <code>CodeInvalide</code> qui hérite de <code>Exception</code></li>
                <li>Une classe <code>CoffreFort</code> avec :
                    <ul>
                        <li><code>__init__</code> qui prend un <code>code_secret</code> (str)</li>
                        <li>Une méthode <code>ouvrir(code)</code> qui utilise <code>try/except</code></li>
                        <li>Si le code est mauvais, lève (<code>raise</code>) <code>CodeInvalide</code></li>
                    </ul>
                </li>
                <li>Un bloc <code>try/except</code> qui teste l'ouverture du coffre</li>
            </ul>
        `,
        starterCode: `# Exception personnalisée\nclass CodeInvalide(Exception):\n    pass\n\nclass CoffreFort:\n    def __init__(self, code_secret):\n        # Initialise le code secret\n        pass\n\n    def ouvrir(self, code):\n        # Vérifie le code, lève CodeInvalide si mauvais\n        pass\n\n# Crée un coffre et teste avec try/except\n`,
        hint: `<p>Dans <code>ouvrir()</code>, compare <code>code</code> avec <code>self._code_secret</code>.
        Si ce n'est pas le bon, fais <code>raise CodeInvalide("Mauvais code !")</code>.
        Entoure l'appel à <code>ouvrir()</code> d'un <code>try/except CodeInvalide as e:</code>.</p>`,
        validate: function(code) {
            if (!code.includes('class CodeInvalide') || !code.includes('Exception')) {
                return { success: false, message: "Crée une exception personnalisée CodeInvalide qui hérite de Exception." };
            }
            if (!code.includes('class CoffreFort')) {
                return { success: false, message: "Tu dois créer la classe CoffreFort." };
            }
            if (!code.includes('def ouvrir')) {
                return { success: false, message: "La classe CoffreFort doit avoir une méthode ouvrir()." };
            }
            if (!code.includes('raise CodeInvalide') && !code.includes('raise  CodeInvalide')) {
                return { success: false, message: "Tu dois lever (raise) l'exception CodeInvalide quand le code est mauvais." };
            }
            if (!code.includes('try:') && !code.includes('try :')) {
                return { success: false, message: "Tu dois utiliser un bloc try pour tester l'ouverture." };
            }
            if (!code.includes('except CodeInvalide') && !code.includes('except  CodeInvalide')) {
                return { success: false, message: "Tu dois capturer l'exception CodeInvalide avec except." };
            }
            if (!code.includes('__init__')) {
                return { success: false, message: "N'oublie pas le constructeur __init__ avec le code_secret." };
            }
            return { success: true, message: "Excellent ! Ton coffre-fort est bien protégé avec des exceptions personnalisées ! ⚡" };
        }
    }
};

// ---------- LESSON 19: Modules et imports ----------
LESSONS_CONTENT[19] = {
    html: `
        <h2>Modules et Imports en Python 📦</h2>

        <p>Un <strong>module</strong> en Python, c'est simplement un fichier <code>.py</code> qui contient
        du code (fonctions, classes, variables). Les modules permettent d'<strong>organiser</strong> ton code
        et de <strong>réutiliser</strong> du code écrit par d'autres. C'est comme des briques LEGO : tu
        assembles des modules pour construire ton programme !</p>

        <h3>1. Importer un module</h3>

<pre><code># Importer un module entier
import math

print(math.pi)          # 3.141592653589793
print(math.sqrt(144))   # 12.0
print(math.ceil(4.2))   # 5
print(math.floor(4.8))  # 4

# Importer des éléments spécifiques
from math import pi, sqrt, cos

print(pi)         # 3.14159... (pas besoin de "math.")
print(sqrt(81))   # 9.0

# Donner un alias (surnom) à un module
import random as rd

nombre = rd.randint(1, 100)
choix = rd.choice(["pierre", "feuille", "ciseaux"])

# Importer tout (à éviter en général !)
# from math import *  # Importe TOUT — risque de conflits de noms
</code></pre>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Attention</div>
            <p>Évite <code>from module import *</code> dans les gros projets ! Si deux modules ont
            une fonction avec le même nom, tu auras des conflits. Préfère importer ce dont tu as besoin.</p>
        </div>

        <h3>2. Les modules de la bibliothèque standard</h3>

        <p>Python est livré avec une énorme <strong>bibliothèque standard</strong> : des centaines de modules
        prêts à l'emploi. Voici les plus utiles :</p>

<pre><code># --- Module random : le hasard ---
import random

random.randint(1, 6)             # Dé à 6 faces
random.choice(["a", "b", "c"])   # Choix aléatoire
random.shuffle([1, 2, 3, 4, 5]) # Mélanger une liste
random.uniform(0.0, 1.0)        # Nombre décimal aléatoire
random.sample(range(1, 50), 6)  # 6 nombres uniques entre 1 et 49

# --- Module datetime : les dates ---
from datetime import datetime, timedelta

maintenant = datetime.now()
print(maintenant.strftime("%d/%m/%Y %H:%M"))  # "10/02/2026 14:30"

anniversaire = datetime(2010, 5, 15)
age = (maintenant - anniversaire).days // 365
print(f"Tu as environ {age} ans")

demain = maintenant + timedelta(days=1)
dans_une_semaine = maintenant + timedelta(weeks=1)

# --- Module os : le système ---
import os

print(os.getcwd())           # Répertoire courant
# os.listdir(".")            # Liste des fichiers
# os.path.exists("mon_fichier.txt")  # Le fichier existe ?

# --- Module json : lire/écrire du JSON ---
import json

donnees = {"nom": "Aria", "niveau": 12, "items": ["épée", "bouclier"]}
texte_json = json.dumps(donnees, ensure_ascii=False, indent=2)
print(texte_json)

# Reconvertir en dictionnaire
donnees2 = json.loads(texte_json)
print(donnees2["nom"])  # "Aria"
</code></pre>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>Pour découvrir ce que contient un module, utilise <code>dir(module)</code> et
            <code>help(module.fonction)</code>. Par exemple : <code>dir(math)</code> te liste tout
            ce qui est disponible dans le module math !</p>
        </div>

        <h3>3. Créer tes propres modules</h3>

        <p>Créer un module, c'est tout simplement créer un fichier Python !</p>

<pre><code># ===== Fichier: utils_jeu.py =====
"""Module utilitaire pour notre jeu."""

import random

# Variables du module
VERSION = "1.0"
DIFFICULTES = ["facile", "normal", "difficile"]

def lancer_de(faces=6):
    """Lance un dé avec le nombre de faces donné."""
    return random.randint(1, faces)

def generer_nom_monstre():
    """Génère un nom de monstre aléatoire."""
    prefixes = ["Gro", "Sly", "Dark", "Fire", "Ice"]
    suffixes = ["goblin", "troll", "dragon", "wolf", "snake"]
    return random.choice(prefixes) + random.choice(suffixes)

class Coffre:
    """Un coffre à trésor avec du butin aléatoire."""
    BUTINS = ["or", "potion", "arme rare", "parchemin", "gemme"]

    def __init__(self):
        self.contenu = random.choice(self.BUTINS)
        self.est_ouvert = False

    def ouvrir(self):
        if self.est_ouvert:
            return "Le coffre est déjà ouvert !"
        self.est_ouvert = True
        return f"Tu trouves : {self.contenu} !"


# ===== Fichier: mon_jeu.py =====
# Importer notre module personnalisé
import utils_jeu
from utils_jeu import lancer_de, Coffre

print(f"Version du jeu : {utils_jeu.VERSION}")
print(f"Dé : {lancer_de(20)}")
print(f"Monstre : {utils_jeu.generer_nom_monstre()}")

coffre = Coffre()
print(coffre.ouvrir())
</code></pre>

        <h3>4. Le fameux __name__ == "__main__"</h3>

        <p>Ce test magique permet de savoir si ton fichier est <strong>exécuté directement</strong>
        ou <strong>importé comme module</strong>.</p>

<pre><code># ===== Fichier: mon_module.py =====
def saluer(nom):
    return f"Bonjour {nom} !"

def calculer_xp(niveau):
    return niveau * 100 + (niveau ** 2) * 10

# Ce code ne s'exécute QUE si on lance le fichier directement
# Il ne s'exécute PAS quand on importe le module
if __name__ == "__main__":
    # Tests / démonstration
    print(saluer("Développeur"))
    print(f"XP niveau 5 : {calculer_xp(5)}")
    print("Tous les tests passent !")

# Quand un autre fichier fait "import mon_module",
# la partie sous if __name__ == "__main__" est ignorée.
# Seules les fonctions sont disponibles.
</code></pre>

        <div class="info-box important">
            <div class="info-box-title">📌 Important</div>
            <p><code>if __name__ == "__main__":</code> est un <strong>pattern essentiel</strong> en Python.
            Mets-le dans tous tes modules ! Il te permet de tester ton module sans affecter les fichiers qui l'importent.
            C'est comme avoir un mode "démo" intégré.</p>
        </div>

        <div class="info-box python-tip">
            <div class="info-box-title">🐍 Organisation d'un projet Python</div>
            <p>Un projet bien organisé ressemble à ceci :</p>
<pre><code>mon_projet/
├── main.py              # Point d'entrée
├── config.py            # Configuration
├── models/
│   ├── __init__.py      # Rend le dossier importable
│   ├── joueur.py
│   └── monstre.py
├── utils/
│   ├── __init__.py
│   ├── combat.py
│   └── sauvegarde.py
└── tests/
    ├── test_joueur.py
    └── test_combat.py</code></pre>
        </div>
    `,
    exercise: {
        description: `
            <p>Crée un <strong>mini-module de jeu</strong> qui utilise des imports :</p>
            <ul>
                <li>Importe <code>random</code> et <code>math</code></li>
                <li>Importe <code>datetime</code> depuis le module <code>datetime</code> (<code>from datetime import datetime</code>)</li>
                <li>Crée une fonction <code>lancer_des(nombre, faces)</code> qui lance <code>nombre</code> dés de <code>faces</code> côtés et retourne la liste des résultats (utilise <code>random.randint</code>)</li>
                <li>Crée une fonction <code>calculer_degats(force, niveau)</code> qui utilise <code>math.sqrt</code> dans le calcul</li>
                <li>Ajoute le test <code>if __name__ == "__main__":</code> avec un appel de test</li>
            </ul>
        `,
        starterCode: `# Imports\n\n\n# Fonction lancer_des(nombre, faces)\n\n\n# Fonction calculer_degats(force, niveau)\n\n\n# Test avec __name__\n`,
        hint: `<p>Commence par <code>import random</code>, <code>import math</code>, et <code>from datetime import datetime</code>.
        Pour <code>lancer_des</code>, utilise une boucle ou une compréhension de liste :
        <code>[random.randint(1, faces) for _ in range(nombre)]</code>.
        Pour <code>calculer_degats</code>, combine <code>math.sqrt(force)</code> avec le niveau.</p>`,
        validate: function(code) {
            if (!code.includes('import random')) {
                return { success: false, message: "Tu dois importer le module random." };
            }
            if (!code.includes('import math')) {
                return { success: false, message: "Tu dois importer le module math." };
            }
            if (!code.includes('from datetime import datetime') && !code.includes('from datetime import')) {
                return { success: false, message: "Utilise 'from datetime import datetime' pour importer datetime." };
            }
            if (!code.includes('def lancer_des')) {
                return { success: false, message: "Crée la fonction lancer_des(nombre, faces)." };
            }
            if (!code.includes('random.randint')) {
                return { success: false, message: "Utilise random.randint dans ta fonction lancer_des." };
            }
            if (!code.includes('def calculer_degats')) {
                return { success: false, message: "Crée la fonction calculer_degats(force, niveau)." };
            }
            if (!code.includes('math.sqrt')) {
                return { success: false, message: "Utilise math.sqrt dans ta fonction calculer_degats." };
            }
            if (!code.includes('__name__') || !code.includes('__main__')) {
                return { success: false, message: "Ajoute le test if __name__ == \"__main__\": avec un appel de test." };
            }
            return { success: true, message: "Bravo ! Tu sais importer, créer des fonctions et organiser ton code en module ! 📦" };
        }
    }
};

// ---------- LESSON 20: Projet Final ----------
LESSONS_CONTENT[20] = {
    html: `
        <h2>Projet Final : Le Donjon des Ombres 🏰</h2>

        <p>Félicitations, tu es arrivé(e) au <strong>projet final</strong> ! Tu vas créer un
        <strong>jeu d'aventure textuel</strong> complet qui combine <em>toutes</em> les compétences
        que tu as apprises : classes, héritage, encapsulation, dictionnaires, exceptions, modules,
        boucles, conditions... Tout y passe !</p>

        <div class="info-box important">
            <div class="info-box-title">📌 Ce que tu vas construire</div>
            <p>Un jeu d'aventure textuel "Le Donjon des Ombres" où le joueur explore des salles,
            combat des monstres, ramasse des objets et tente de trouver la sortie. Le jeu utilise
            toutes les notions de Python que tu as apprises !</p>
        </div>

        <h3>1. Les classes de base : Personnage et Monstre</h3>

        <p>On commence par créer la hiérarchie de classes avec de l'<strong>héritage</strong>
        et de l'<strong>encapsulation</strong>.</p>

<pre><code>import random

# --- Exception personnalisée ---
class ErreurJeu(Exception):
    """Exception de base pour le jeu."""
    pass

class InventairePlein(ErreurJeu):
    pass

class ObjetIntrouvable(ErreurJeu):
    pass

# --- Classe de base : Entite ---
class Entite:
    def __init__(self, nom, pv_max, attaque):
        self._nom = nom
        self._pv_max = pv_max
        self._pv = pv_max
        self._attaque = attaque

    @property
    def nom(self):
        return self._nom

    @property
    def pv(self):
        return self._pv

    @pv.setter
    def pv(self, valeur):
        self._pv = max(0, min(self._pv_max, valeur))

    @property
    def est_vivant(self):
        return self._pv > 0

    def subir_degats(self, degats):
        self.pv -= degats
        if self.est_vivant:
            print(f"  {self._nom} perd {degats} PV ! (reste {self._pv}/{self._pv_max})")
        else:
            print(f"  {self._nom} est vaincu !")

    def __str__(self):
        return f"{self._nom} [{self._pv}/{self._pv_max} PV]"
</code></pre>

        <h3>2. Le Joueur avec inventaire</h3>

<pre><code>class Joueur(Entite):
    def __init__(self, nom, pv_max=100, attaque=15):
        super().__init__(nom, pv_max, attaque)
        self._inventaire = {}  # Dict: {"nom_objet": {"type": ..., "effet": ...}}
        self._inventaire_max = 5
        self._xp = 0
        self._niveau = 1

    @property
    def niveau(self):
        return self._niveau

    @property
    def inventaire(self):
        return self._inventaire.copy()

    def ajouter_objet(self, nom_objet, proprietes):
        if len(self._inventaire) >= self._inventaire_max:
            raise InventairePlein(f"Inventaire plein ! ({self._inventaire_max} max)")
        self._inventaire[nom_objet] = proprietes
        print(f"  + '{nom_objet}' ajouté à l'inventaire !")

    def utiliser_potion(self, nom_potion):
        if nom_potion not in self._inventaire:
            raise ObjetIntrouvable(f"'{nom_potion}' n'est pas dans l'inventaire !")
        potion = self._inventaire[nom_potion]
        if potion.get("type") != "potion":
            print(f"  '{nom_potion}' n'est pas une potion !")
            return
        self.pv += potion["effet"]
        del self._inventaire[nom_potion]
        print(f"  {self._nom} utilise '{nom_potion}' et récupère {potion['effet']} PV !")

    def attaquer_cible(self, cible):
        degats = random.randint(self._attaque - 3, self._attaque + 5)
        # Bonus d'arme
        for objet, props in self._inventaire.items():
            if props.get("type") == "arme":
                degats += props.get("bonus", 0)
                break
        print(f"  {self._nom} attaque {cible.nom} pour {degats} dégâts !")
        cible.subir_degats(degats)
        return degats

    def gagner_xp(self, xp):
        self._xp += xp
        print(f"  +{xp} XP !")
        if self._xp >= self._niveau * 100:
            self._niveau += 1
            self._pv_max += 20
            self._attaque += 3
            self._pv = self._pv_max
            print(f"  *** NIVEAU {self._niveau} ! PV max: {self._pv_max}, Attaque: {self._attaque} ***")

    def afficher_inventaire(self):
        if not self._inventaire:
            print("  Inventaire vide.")
            return
        print("  === Inventaire ===")
        for nom, props in self._inventaire.items():
            print(f"  - {nom} ({props.get('type', '?')}) : {props.get('description', '')}")
</code></pre>

        <h3>3. Les Monstres</h3>

<pre><code>class Monstre(Entite):
    def __init__(self, nom, pv_max, attaque, xp_donne):
        super().__init__(nom, pv_max, attaque)
        self._xp_donne = xp_donne

    @property
    def xp_donne(self):
        return self._xp_donne

    def attaquer_cible(self, cible):
        degats = random.randint(self._attaque - 2, self._attaque + 3)
        print(f"  {self._nom} attaque {cible.nom} pour {degats} dégâts !")
        cible.subir_degats(degats)

# Fabrique de monstres avec un dictionnaire
MONSTRES = {
    "Gobelin": {"pv": 30, "atk": 8, "xp": 25},
    "Squelette": {"pv": 40, "atk": 10, "xp": 35},
    "Loup sombre": {"pv": 35, "atk": 12, "xp": 30},
    "Troll": {"pv": 70, "atk": 15, "xp": 60},
    "Dragon d'ombre": {"pv": 150, "atk": 25, "xp": 200},
}

def creer_monstre(nom):
    if nom not in MONSTRES:
        raise ErreurJeu(f"Monstre inconnu : {nom}")
    stats = MONSTRES[nom]
    return Monstre(nom, stats["pv"], stats["atk"], stats["xp"])
</code></pre>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>Utiliser un dictionnaire pour stocker les stats des monstres rend le code super facile
            à maintenir. Pour ajouter un nouveau monstre, il suffit d'ajouter une entrée au dictionnaire !</p>
        </div>

        <h3>4. Le Donjon : les salles et la boucle de jeu</h3>

<pre><code># Structure du donjon avec des dictionnaires imbriqués
DONJON = {
    "entree": {
        "description": "Tu es à l'entrée d'un sombre donjon. Des torches vacillent sur les murs.",
        "sorties": {"nord": "couloir", "est": "salle_garde"},
        "monstres": [],
        "objets": {"Vieille clé": {"type": "clé", "description": "Une clé rouillée"}}
    },
    "couloir": {
        "description": "Un long couloir humide. Tu entends des bruits de pas...",
        "sorties": {"sud": "entree", "nord": "salle_tresor", "est": "bibliotheque"},
        "monstres": ["Gobelin"],
        "objets": {}
    },
    "salle_garde": {
        "description": "L'ancienne salle de garde. Des armes rouillées traînent au sol.",
        "sorties": {"ouest": "entree", "nord": "bibliotheque"},
        "monstres": ["Squelette"],
        "objets": {
            "Épée en acier": {"type": "arme", "bonus": 5, "description": "+5 dégâts"},
            "Potion de soin": {"type": "potion", "effet": 40, "description": "+40 PV"}
        }
    },
    "bibliotheque": {
        "description": "Une bibliothèque poussiéreuse. Des livres anciens s'empilent.",
        "sorties": {"sud": "salle_garde", "ouest": "couloir", "nord": "salle_boss"},
        "monstres": ["Loup sombre"],
        "objets": {
            "Grimoire": {"type": "quete", "description": "Un livre mystérieux..."}
        }
    },
    "salle_tresor": {
        "description": "Une salle remplie de coffres ! Mais un troll monte la garde...",
        "sorties": {"sud": "couloir"},
        "monstres": ["Troll"],
        "objets": {
            "Grande potion": {"type": "potion", "effet": 80, "description": "+80 PV"},
            "Bouclier doré": {"type": "armure", "bonus": 3, "description": "-3 dégâts reçus"}
        }
    },
    "salle_boss": {
        "description": "Une immense caverne. Un Dragon d'ombre te fixe de ses yeux rouges !",
        "sorties": {"sud": "bibliotheque", "nord": "sortie"},
        "monstres": ["Dragon d'ombre"],
        "objets": {}
    },
    "sortie": {
        "description": "La lumière du jour ! Tu as traversé le Donjon des Ombres !",
        "sorties": {},
        "monstres": [],
        "objets": {}
    }
}

def combat(joueur, monstre):
    """Gère un combat tour par tour."""
    print(f"\\n  ⚔️ COMBAT : {joueur.nom} VS {monstre.nom} !")
    while joueur.est_vivant and monstre.est_vivant:
        # Tour du joueur
        action = input("  [A]ttaquer ou [P]otion ? ").lower()
        if action == "p":
            potions = {n: p for n, p in joueur.inventaire.items() if p.get("type") == "potion"}
            if potions:
                nom_potion = list(potions.keys())[0]
                try:
                    joueur.utiliser_potion(nom_potion)
                except ObjetIntrouvable as e:
                    print(f"  {e}")
            else:
                print("  Pas de potion ! Tu attaques à la place.")
                joueur.attaquer_cible(monstre)
        else:
            joueur.attaquer_cible(monstre)

        # Tour du monstre
        if monstre.est_vivant:
            monstre.attaquer_cible(joueur)

    if joueur.est_vivant:
        joueur.gagner_xp(monstre.xp_donne)
        return True
    return False

def boucle_de_jeu():
    """Boucle principale du jeu."""
    print("=" * 50)
    print("   LE DONJON DES OMBRES")
    print("=" * 50)

    nom = input("Quel est ton nom, aventurier ? ")
    joueur = Joueur(nom)
    salle_actuelle = "entree"
    salles_nettoyees = set()

    while joueur.est_vivant:
        salle = DONJON[salle_actuelle]
        print(f"\\n{'='*40}")
        print(f"📍 {salle_actuelle.replace('_', ' ').title()}")
        print(f"  {salle['description']}")
        print(f"  {joueur}")

        # Victoire ?
        if salle_actuelle == "sortie":
            print(f"\\n🎉 VICTOIRE ! {joueur.nom} s'échappe du donjon !")
            print(f"  Niveau final : {joueur.niveau}")
            break

        # Combat ?
        if salle["monstres"] and salle_actuelle not in salles_nettoyees:
            for nom_monstre in salle["monstres"]:
                try:
                    monstre = creer_monstre(nom_monstre)
                    if not combat(joueur, monstre):
                        print("\\n💀 GAME OVER...")
                        return
                except ErreurJeu as e:
                    print(f"  Erreur : {e}")
            salles_nettoyees.add(salle_actuelle)

        # Ramasser des objets ?
        if salle["objets"]:
            for nom_objet, props in list(salle["objets"].items()):
                reponse = input(f"  Ramasser '{nom_objet}' ? (o/n) ")
                if reponse.lower() == "o":
                    try:
                        joueur.ajouter_objet(nom_objet, props)
                    except InventairePlein as e:
                        print(f"  {e}")

        # Choisir une direction
        sorties = salle["sorties"]
        print(f"  Sorties : {', '.join(sorties.keys())}")
        print("  Commandes : [direction] / [i]nventaire / [q]uitter")

        choix = input("  > ").lower().strip()
        if choix == "q":
            print("  À bientôt, aventurier !")
            break
        elif choix == "i":
            joueur.afficher_inventaire()
        elif choix in sorties:
            salle_actuelle = sorties[choix]
        else:
            print("  Direction inconnue ! Essaie encore.")

# Lancer le jeu
if __name__ == "__main__":
    boucle_de_jeu()
</code></pre>

        <div class="info-box tip">
            <div class="info-box-title">💡 Concepts utilisés dans ce projet</div>
            <p>Ce jeu utilise <strong>toutes</strong> les notions que tu as apprises :</p>
            <ul>
                <li><strong>Classes et héritage</strong> : Entite -> Joueur, Monstre</li>
                <li><strong>Encapsulation</strong> : @property, attributs privés _</li>
                <li><strong>Dictionnaires</strong> : structure du donjon, inventaire, stats des monstres</li>
                <li><strong>Exceptions</strong> : ErreurJeu, InventairePlein, ObjetIntrouvable</li>
                <li><strong>Modules</strong> : import random, if __name__ == "__main__"</li>
                <li><strong>Boucles et conditions</strong> : boucle de jeu, choix du joueur, combat</li>
            </ul>
        </div>

        <div class="info-box python-tip">
            <div class="info-box-title">🐍 Idées pour aller plus loin</div>
            <p>Tu pourrais enrichir ce jeu avec : un système de <strong>magie</strong> (mana + sorts),
            des <strong>PNJ</strong> (marchands, quêtes), une <strong>sauvegarde</strong> en fichier JSON,
            des <strong>pièges</strong> aléatoires dans les salles, ou un système de
            <strong>craft</strong> pour combiner des objets !</p>
        </div>
    `,
    exercise: {
        description: `
            <p>Crée le squelette de ton propre <strong>jeu d'aventure textuel</strong> en combinant tout ce que tu as appris :</p>
            <ul>
                <li>Un <code>import random</code></li>
                <li>Une exception personnalisée <code>ErreurJeu</code></li>
                <li>Une classe <code>Personnage</code> avec :
                    <ul>
                        <li>Un attribut privé <code>_pv</code> et une <code>@property</code> pour y accéder</li>
                        <li>Un <code>_inventaire</code> (dictionnaire)</li>
                        <li>Une méthode <code>attaquer</code></li>
                    </ul>
                </li>
                <li>Un dictionnaire <code>salles</code> avec au moins <strong>2 salles</strong> (chaque salle a une <code>"description"</code> et des <code>"sorties"</code>)</li>
                <li>Un bloc <code>try/except</code> quelque part dans le code</li>
                <li>Un <code>if __name__ == "__main__":</code></li>
            </ul>
        `,
        starterCode: `import random\n\n# Exception personnalisée\n\n\n# Classe Personnage avec encapsulation\n\n\n# Dictionnaire des salles\nsalles = {\n    # Au moins 2 salles\n}\n\n# Logique de jeu avec try/except\n\n\n# Point d'entrée\nif __name__ == "__main__":\n    pass\n`,
        hint: `<p>Pas de panique ! Reprends les éléments un par un :<br>
        1. <code>class ErreurJeu(Exception): pass</code><br>
        2. <code>class Personnage:</code> avec <code>self._pv</code>, <code>@property def pv</code>,
           <code>self._inventaire = {}</code>, <code>def attaquer(self, cible)</code><br>
        3. <code>salles = {"entree": {"description": "...", "sorties": {"nord": "salle2"}}, "salle2": {...}}</code><br>
        4. Mets un <code>try/except</code> par exemple dans la méthode attaquer ou dans la logique de jeu.<br>
        5. Termine avec <code>if __name__ == "__main__":</code></p>`,
        validate: function(code) {
            if (!code.includes('import random')) {
                return { success: false, message: "N'oublie pas 'import random' en haut du fichier !" };
            }
            if (!code.includes('class ErreurJeu') || !code.includes('Exception')) {
                return { success: false, message: "Crée une exception personnalisée ErreurJeu(Exception)." };
            }
            if (!code.includes('class Personnage')) {
                return { success: false, message: "Tu dois créer la classe Personnage." };
            }
            if (!code.includes('_pv')) {
                return { success: false, message: "Utilise un attribut privé _pv dans ta classe Personnage." };
            }
            if (!code.includes('@property')) {
                return { success: false, message: "Utilise @property pour créer un getter pour les PV." };
            }
            if (!code.includes('_inventaire')) {
                return { success: false, message: "Ajoute un attribut _inventaire (dictionnaire) à Personnage." };
            }
            if (!code.includes('def attaquer')) {
                return { success: false, message: "La classe Personnage doit avoir une méthode attaquer." };
            }
            if (!code.includes('salles') || !code.includes('"description"') && !code.includes("'description'")) {
                return { success: false, message: "Crée un dictionnaire 'salles' avec des descriptions." };
            }
            if (!code.includes('"sorties"') && !code.includes("'sorties'")) {
                return { success: false, message: "Chaque salle doit avoir des 'sorties' vers d'autres salles." };
            }
            // Check for at least 2 rooms
            var descCount = (code.match(/"description"|'description'/g) || []).length;
            if (descCount < 2) {
                return { success: false, message: "Il faut au moins 2 salles dans ton dictionnaire (je n'en vois que " + descCount + ")." };
            }
            if (!code.includes('try:') && !code.includes('try :')) {
                return { success: false, message: "Ajoute un bloc try/except quelque part dans ton code." };
            }
            if (!code.includes('except')) {
                return { success: false, message: "N'oublie pas le except pour compléter ton try." };
            }
            if (!code.includes('__name__') || !code.includes('__main__')) {
                return { success: false, message: "Ajoute le test if __name__ == \"__main__\": à la fin." };
            }
            return {
                success: true,
                message: "BRAVO ! Tu as combiné classes, encapsulation, dictionnaires, exceptions et modules dans un vrai projet ! Tu es devenu(e) un(e) vrai(e) développeur(se) Python ! 🏆🎉"
            };
        }
    }
};
