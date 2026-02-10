/* ============================================
   PythonFun - Lessons 11-15: Programmation Orientée Objet
   ============================================ */

// ============================================
// LESSON 11 - Introduction à la POO
// ============================================
LESSONS_CONTENT[11] = {
    html: `
        <h2>🧱 Introduction à la Programmation Orientée Objet</h2>

        <p>Bienvenue dans le monde de la <strong>POO</strong> (Programmation Orientée Objet) ! C'est un peu
        comme passer du mode "suivre une recette étape par étape" au mode "construire avec des LEGO".
        Au lieu de donner des instructions ligne par ligne, tu vas créer des <strong>objets</strong>
        qui savent faire des choses par eux-mêmes. C'est comme ça que sont construits les vrais jeux vidéo,
        les apps et les sites web !</p>

        <h3>🌍 Des objets partout !</h3>

        <p>Regarde autour de toi : tout est un objet. Ton téléphone est un objet avec des <strong>caractéristiques</strong>
        (marque, couleur, taille d'écran) et des <strong>actions</strong> (appeler, envoyer un SMS, prendre une photo).
        Dans Minecraft, chaque bloc est un objet avec un type, une position, et des comportements possibles.</p>

        <p>En Python, tu as déjà utilisé des objets sans le savoir !</p>

        <pre><code># Une chaîne de caractères est un objet !
message = "Salut les codeurs"
print(message.upper())      # Action : se mettre en majuscules
print(message.count("e"))   # Action : compter les "e"
print(len(message))         # Caractéristique : sa longueur

# Une liste est aussi un objet !
inventaire = ["épée", "bouclier", "potion"]
inventaire.append("arc")    # Action : ajouter un élément
inventaire.sort()            # Action : se trier
print(inventaire[0])         # Caractéristique : son premier élément</code></pre>

        <p>Tu vois ? <code>.upper()</code>, <code>.append()</code>, <code>.sort()</code>... ce sont des
        <strong>méthodes</strong>, c'est-à-dire des actions que les objets savent faire. Et les valeurs
        qu'ils contiennent sont leurs <strong>attributs</strong>.</p>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>Retiens cette analogie : un <strong>objet</strong>, c'est comme un personnage de jeu vidéo.
            Il a des <strong>stats</strong> (attributs) et des <strong>compétences</strong> (méthodes).</p>
        </div>

        <h3>📜 Procédural vs Orienté Objet</h3>

        <p>Jusqu'ici, tu as codé en mode <strong>procédural</strong> : des fonctions qui s'appellent les unes
        les autres, des variables qui traînent partout. Ça marche, mais quand ton programme grossit,
        ça devient le bazar. Imagine un jeu avec 50 personnages, chacun avec sa vie, son attaque,
        sa défense... En procédural, c'est l'enfer :</p>

        <pre><code># 😰 Mode procédural - ça devient vite le chaos
joueur1_nom = "Arthur"
joueur1_vie = 100
joueur1_attaque = 25

joueur2_nom = "Morgane"
joueur2_vie = 120
joueur2_attaque = 20

def attaquer_procedural(attaquant_nom, attaquant_attaque, cible_nom, cible_vie):
    cible_vie -= attaquant_attaque
    print(f"{attaquant_nom} attaque {cible_nom} !")
    return cible_vie

# Il faut passer 10 paramètres à chaque fonction... 😵
joueur2_vie = attaquer_procedural(joueur1_nom, joueur1_attaque, joueur2_nom, joueur2_vie)</code></pre>

        <p>Maintenant, imagine la même chose en <strong>orienté objet</strong> :</p>

        <pre><code># 😎 Mode orienté objet - propre et organisé
class Personnage:
    def __init__(self, nom, vie, attaque):
        self.nom = nom
        self.vie = vie
        self.attaque = attaque

    def attaquer(self, cible):
        cible.vie -= self.attaque
        print(f"{self.nom} attaque {cible.nom} !")

joueur1 = Personnage("Arthur", 100, 25)
joueur2 = Personnage("Morgane", 120, 20)

joueur1.attaquer(joueur2)  # Simple, propre, lisible !</code></pre>

        <div class="info-box important">
            <div class="info-box-title">⚠️ Important</div>
            <p>Ne t'inquiète pas si tu ne comprends pas encore le code de la classe ci-dessus !
            On va tout décortiquer dans les prochaines leçons. Pour l'instant, retiens juste que
            la POO permet de <strong>regrouper les données et les actions</strong> ensemble.</p>
        </div>

        <h3>🎮 Pourquoi la POO, c'est génial ?</h3>

        <p>Voici les 4 super-pouvoirs de la POO :</p>

        <ul>
            <li><strong>Organisation</strong> : Tout est rangé dans des boîtes logiques (les classes)</li>
            <li><strong>Réutilisation</strong> : Tu crées une classe une fois, tu l'utilises autant que tu veux</li>
            <li><strong>Modularité</strong> : Tu peux modifier une partie sans tout casser</li>
            <li><strong>Abstraction</strong> : Tu caches la complexité derrière des interfaces simples</li>
        </ul>

        <p>Pense à Minecraft : le jeu a une classe <code>Bloc</code> et il crée des millions d'instances
        (blocs individuels) à partir de cette classe. Chaque bloc sait se dessiner, réagir quand on le casse,
        etc. Sans la POO, créer un jeu comme Minecraft serait quasi impossible !</p>

        <div class="info-box python-tip">
            <div class="info-box-title">🐍 Le savais-tu ?</div>
            <p>En Python, <strong>absolument tout</strong> est un objet ! Les nombres, les chaînes, les listes,
            les fonctions, et même les classes elles-mêmes sont des objets. Python est un langage
            profondément orienté objet.</p>
        </div>

        <h3>🧩 Les concepts clés à retenir</h3>

        <p>Avant de plonger dans le code, voici le vocabulaire essentiel :</p>

        <ul>
            <li><strong>Classe</strong> : Le plan de construction (comme un moule à gâteaux)</li>
            <li><strong>Objet / Instance</strong> : Un exemplaire créé à partir du plan (le gâteau)</li>
            <li><strong>Attribut</strong> : Une caractéristique de l'objet (la couleur, le nom, la vie...)</li>
            <li><strong>Méthode</strong> : Une action que l'objet peut faire (attaquer, parler, se déplacer...)</li>
        </ul>

        <p>Dans les prochaines leçons, tu vas apprendre à créer tes propres classes et objets.
        Prêt(e) à devenir un <strong>architecte du code</strong> ? 🏗️</p>
    `,
    exercise: {
        description: `<p>Pour ce premier exercice sur la POO, on va te demander de réfléchir en mode "objet".
        Complète le code ci-dessous pour modéliser un <strong>smartphone</strong> avec la POO.</p>
        <ul>
            <li>Crée une classe appelée <code>Smartphone</code></li>
            <li>Ajoute un constructeur <code>__init__</code> qui prend <code>self</code>, <code>marque</code> et <code>batterie</code> (en %)</li>
            <li>Stocke ces valeurs comme attributs : <code>self.marque</code> et <code>self.batterie</code></li>
            <li>Ajoute une méthode <code>utiliser</code> qui prend <code>self</code> et diminue <code>self.batterie</code> de 10</li>
            <li>Crée un objet <code>mon_tel</code> qui est un <code>Smartphone</code> de marque <code>"Python Phone"</code> avec <code>100</code> de batterie</li>
        </ul>`,
        starterCode: `# Crée ta première classe !\n# Complète le code ci-dessous\n\nclass Smartphone:\n    def __init__(self, marque, batterie):\n        # Stocke les attributs ici\n        pass\n\n    def utiliser(self):\n        # Diminue la batterie de 10\n        pass\n\n# Crée un objet mon_tel\n`,
        hint: `<p>Pour stocker un attribut, utilise <code>self.nom_attribut = valeur</code>. Par exemple :
        <code>self.marque = marque</code>. Pour la méthode <code>utiliser</code>, tu peux écrire
        <code>self.batterie -= 10</code> ou <code>self.batterie = self.batterie - 10</code>.
        Pour créer l'objet : <code>mon_tel = Smartphone("Python Phone", 100)</code>.</p>`,
        validate: function(code) {
            if (!code.includes("class Smartphone")) {
                return { success: false, message: "Tu dois créer une classe appelée `Smartphone`. Utilise : `class Smartphone:`" };
            }
            if (!code.includes("def __init__")) {
                return { success: false, message: "Tu dois définir un constructeur `__init__` dans ta classe." };
            }
            if (!code.includes("self.marque")) {
                return { success: false, message: "N'oublie pas de stocker l'attribut `self.marque` dans le constructeur." };
            }
            if (!code.includes("self.batterie")) {
                return { success: false, message: "N'oublie pas de stocker l'attribut `self.batterie` dans le constructeur." };
            }
            if (!code.includes("def utiliser")) {
                return { success: false, message: "Tu dois définir une méthode `utiliser` dans ta classe." };
            }
            if (!code.includes("self.batterie") || (!code.includes("-= 10") && !code.includes("- 10"))) {
                return { success: false, message: "La méthode `utiliser` doit diminuer `self.batterie` de 10." };
            }
            if (!code.includes("mon_tel") || !code.includes("Smartphone(")) {
                return { success: false, message: "Crée un objet `mon_tel` en instanciant la classe Smartphone." };
            }
            if (!code.includes('"Python Phone"') && !code.includes("'Python Phone'")) {
                return { success: false, message: 'Ton objet `mon_tel` doit avoir la marque "Python Phone".' };
            }
            return { success: true, message: "Bravo ! 🎉 Tu as créé ta première classe et ton premier objet ! Tu viens de faire tes premiers pas dans le monde de la POO. Bienvenue, architecte du code !" };
        }
    }
};

// ============================================
// LESSON 12 - Classes et Objets
// ============================================
LESSONS_CONTENT[12] = {
    html: `
        <h2>🏗️ Classes et Objets</h2>

        <p>Maintenant que tu sais ce qu'est la POO, il est temps de <strong>construire</strong> !
        Une classe, c'est comme un plan d'architecte : elle décrit à quoi ressemblera chaque objet
        et ce qu'il saura faire. L'objet, c'est la maison construite à partir de ce plan.</p>

        <h3>📐 Créer une classe</h3>

        <p>En Python, on crée une classe avec le mot-clé <code>class</code>, suivi du nom de la classe
        (toujours avec une <strong>Majuscule</strong> au début !) :</p>

        <pre><code># Le plan de construction d'un Animal
class Animal:
    # Les attributs de classe (partagés par TOUS les animaux)
    planete = "Terre"

    # Une méthode (action que l'animal peut faire)
    def parler(self):
        print("...")

    def se_presenter(self):
        print(f"Je suis un animal de la planète {self.planete}")</code></pre>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Attention</div>
            <p>Le nom d'une classe commence <strong>toujours</strong> par une majuscule en Python !
            C'est la convention <strong>PascalCase</strong> : <code>MonPersonnage</code>, <code>VoitureDeCoure</code>,
            <code>JoueurFootball</code>. Si tu mets une minuscule, ça marchera, mais les autres développeurs
            te regarderont bizarrement. 😅</p>
        </div>

        <h3>🎯 Créer des objets (instanciation)</h3>

        <p>Une classe toute seule ne fait rien. Il faut créer des <strong>instances</strong> (des objets concrets)
        à partir du plan :</p>

        <pre><code>class Vehicule:
    def demarrer(self):
        print("Vrooom ! Le véhicule démarre !")

    def klaxonner(self):
        print("Pouet pouet ! 🚗")

# Créer des objets (instances) à partir de la classe
ma_voiture = Vehicule()
ton_scooter = Vehicule()

# Chaque objet peut utiliser les méthodes de sa classe
ma_voiture.demarrer()      # Vrooom ! Le véhicule démarre !
ton_scooter.klaxonner()    # Pouet pouet ! 🚗

# Ce sont deux objets DIFFÉRENTS créés à partir du même plan
print(ma_voiture == ton_scooter)  # False - ce sont 2 objets distincts</code></pre>

        <p>C'est comme dans Minecraft : la classe <code>Zombie</code> est le plan, et chaque zombie
        que tu croises dans le jeu est une <strong>instance</strong> différente de cette classe.
        Ils ont tous les mêmes comportements de base, mais chacun a sa propre vie, sa propre position.</p>

        <h3>🏷️ Les attributs</h3>

        <p>Les attributs sont les <strong>données</strong> stockées dans un objet. Il existe deux types :</p>

        <pre><code>class Personnage:
    # Attribut de CLASSE : partagé par tous les personnages
    jeu = "PythonQuest"
    nombre_personnages = 0

    def __init__(self, nom, niveau):
        # Attributs d'INSTANCE : propres à chaque personnage
        self.nom = nom
        self.niveau = niveau
        self.vie = 100
        Personnage.nombre_personnages += 1

# Créer des personnages
hero = Personnage("Link", 5)
mage = Personnage("Gandalf", 42)

# Attributs d'instance : différents pour chaque objet
print(hero.nom)       # Link
print(mage.nom)       # Gandalf
print(hero.niveau)    # 5
print(mage.niveau)    # 42

# Attribut de classe : le même pour tous
print(hero.jeu)       # PythonQuest
print(mage.jeu)       # PythonQuest
print(Personnage.nombre_personnages)  # 2</code></pre>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p><strong>Attribut de classe</strong> = partagé par tous (comme la règle d'un jeu).
            <strong>Attribut d'instance</strong> = propre à chaque objet (comme le nom du joueur).
            En général, tu utiliseras surtout des attributs d'instance.</p>
        </div>

        <h3>🛠️ Les méthodes</h3>

        <p>Les méthodes sont les <strong>fonctions</strong> définies dans une classe. Elles décrivent
        ce que l'objet sait faire. La première paramètre est toujours <code>self</code>
        (on verra pourquoi en détail dans la leçon suivante) :</p>

        <pre><code>class Chien:
    def __init__(self, nom, race):
        self.nom = nom
        self.race = race
        self.energie = 100

    def aboyer(self):
        print(f"{self.nom} fait : Woof woof ! 🐕")

    def jouer(self):
        if self.energie >= 20:
            self.energie -= 20
            print(f"{self.nom} joue ! Il lui reste {self.energie}% d'énergie.")
        else:
            print(f"{self.nom} est trop fatigué pour jouer... 😴")

    def dormir(self):
        self.energie = 100
        print(f"{self.nom} dort... Zzz 💤 Énergie rechargée !")

    def info(self):
        print(f"🐕 {self.nom} ({self.race}) - Énergie : {self.energie}%")

# Utilisation
rex = Chien("Rex", "Berger Allemand")
rex.info()       # 🐕 Rex (Berger Allemand) - Énergie : 100%
rex.aboyer()     # Rex fait : Woof woof ! 🐕
rex.jouer()      # Rex joue ! Il lui reste 80% d'énergie.
rex.jouer()      # Rex joue ! Il lui reste 60% d'énergie.
rex.dormir()     # Rex dort... Zzz 💤 Énergie rechargée !</code></pre>

        <div class="info-box python-tip">
            <div class="info-box-title">🐍 Conseil Python</div>
            <p>Tu peux créer autant d'objets que tu veux à partir d'une même classe.
            Chaque objet a ses propres attributs d'instance mais partage les mêmes méthodes.
            C'est le principe de la <strong>réutilisabilité</strong> !</p>
        </div>

        <h3>🎮 Un exemple complet : un mini-jeu</h3>

        <pre><code>class Guerrier:
    def __init__(self, nom, pv, attaque):
        self.nom = nom
        self.pv = pv
        self.attaque = attaque
        self.est_vivant = True

    def frapper(self, cible):
        if self.est_vivant and cible.est_vivant:
            cible.pv -= self.attaque
            print(f"⚔️ {self.nom} frappe {cible.nom} pour {self.attaque} dégâts !")
            if cible.pv <= 0:
                cible.pv = 0
                cible.est_vivant = False
                print(f"💀 {cible.nom} est vaincu !")

    def statut(self):
        etat = "❤️ Vivant" if self.est_vivant else "💀 Vaincu"
        print(f"{self.nom} : {self.pv} PV - {etat}")

# Le combat !
chevalier = Guerrier("Chevalier", 100, 35)
dragon = Guerrier("Dragon", 80, 40)

chevalier.frapper(dragon)   # ⚔️ Chevalier frappe Dragon pour 35 dégâts !
dragon.frapper(chevalier)   # ⚔️ Dragon frappe Chevalier pour 40 dégâts !
chevalier.frapper(dragon)   # ⚔️ Chevalier frappe Dragon pour 35 dégâts !
chevalier.frapper(dragon)   # ⚔️ Chevalier frappe Dragon pour 35 dégâts !
                             # 💀 Dragon est vaincu !</code></pre>
    `,
    exercise: {
        description: `<p>Crée une classe <strong>Animal</strong> qui modélise un animal de compagnie !</p>
        <ul>
            <li>Crée une classe appelée <code>Animal</code></li>
            <li>Ajoute un constructeur <code>__init__</code> qui prend <code>self</code>, <code>nom</code>, <code>espece</code> et <code>age</code></li>
            <li>Stocke ces 3 valeurs comme attributs d'instance</li>
            <li>Ajoute une méthode <code>se_presenter</code> qui affiche (avec <code>print</code>) :
            <code>"Je suis [nom], un(e) [espece] de [age] ans"</code></li>
            <li>Crée un objet <code>mon_animal</code> de la classe <code>Animal</code> avec le nom <code>"Pixel"</code>, l'espèce <code>"chat"</code> et l'âge <code>3</code></li>
            <li>Appelle la méthode <code>se_presenter()</code> sur <code>mon_animal</code></li>
        </ul>`,
        starterCode: `# Crée ta classe Animal ici\n\nclass Animal:\n    def __init__(self, nom, espece, age):\n        # Stocke les attributs\n        pass\n\n    def se_presenter(self):\n        # Affiche la présentation\n        pass\n\n# Crée ton animal et fais-le se présenter\n`,
        hint: `<p>Dans le constructeur, écris <code>self.nom = nom</code> (pareil pour espece et age).
        Dans <code>se_presenter</code>, utilise un f-string : <code>print(f"Je suis {self.nom}...")</code>.
        Pour créer l'objet : <code>mon_animal = Animal("Pixel", "chat", 3)</code> puis
        <code>mon_animal.se_presenter()</code>.</p>`,
        validate: function(code) {
            if (!code.includes("class Animal")) {
                return { success: false, message: "Tu dois créer une classe appelée `Animal`." };
            }
            if (!code.includes("def __init__")) {
                return { success: false, message: "Tu dois définir un constructeur `__init__`." };
            }
            if (!code.includes("self.nom") || !code.includes("self.espece") || !code.includes("self.age")) {
                return { success: false, message: "Stocke les 3 attributs : `self.nom`, `self.espece` et `self.age`." };
            }
            if (!code.includes("def se_presenter")) {
                return { success: false, message: "Tu dois définir une méthode `se_presenter`." };
            }
            if (!code.includes("print(")) {
                return { success: false, message: "La méthode `se_presenter` doit utiliser `print()` pour afficher la présentation." };
            }
            if (!code.includes("mon_animal") || !code.includes('Animal(')) {
                return { success: false, message: "Crée un objet `mon_animal` en instanciant la classe Animal." };
            }
            if (!code.includes('"Pixel"') && !code.includes("'Pixel'")) {
                return { success: false, message: 'Ton animal doit s\'appeler "Pixel".' };
            }
            if (!code.includes("mon_animal.se_presenter()")) {
                return { success: false, message: "N'oublie pas d'appeler `mon_animal.se_presenter()` !" };
            }
            return { success: true, message: "Super travail ! 🎉 Tu maîtrises la création de classes avec des attributs et des méthodes. Pixel serait fier de toi ! 🐱" };
        }
    }
};

// ============================================
// LESSON 13 - Constructeurs et self
// ============================================
LESSONS_CONTENT[13] = {
    html: `
        <h2>🔧 Constructeurs et self</h2>

        <p>Tu as déjà vu <code>__init__</code> et <code>self</code> dans la leçon précédente.
        Maintenant, on va les comprendre en <strong>profondeur</strong>. Ce sont les deux concepts
        les plus importants de la POO en Python !</p>

        <h3>🏭 Le constructeur __init__</h3>

        <p>Quand tu crées un objet avec <code>MonObjet()</code>, Python appelle automatiquement une méthode
        spéciale appelée <code>__init__</code>. C'est le <strong>constructeur</strong> : il "construit"
        l'objet en l'initialisant avec ses valeurs de départ.</p>

        <p>Imagine une usine de robots : <code>__init__</code>, c'est la chaîne de montage qui assemble
        chaque robot avec ses pièces.</p>

        <pre><code>class Robot:
    def __init__(self, nom, couleur, energie=100):
        # La chaîne de montage du robot
        self.nom = nom
        self.couleur = couleur
        self.energie = energie
        self.missions_completees = 0
        print(f"🤖 Robot {self.nom} assemblé ! Couleur : {self.couleur}")

# Quand tu écris ceci...
r2d2 = Robot("R2-D2", "bleu")
# ...Python exécute automatiquement __init__ !
# Affiche : 🤖 Robot R2-D2 assemblé ! Couleur : bleu

# Avec une valeur par défaut modifiée
wall_e = Robot("Wall-E", "jaune", 50)
# Affiche : 🤖 Robot Wall-E assemblé ! Couleur : jaune</code></pre>

        <div class="info-box important">
            <div class="info-box-title">⚠️ Important</div>
            <p>Les doubles underscores autour de <code>init</code> (<code>__init__</code>) ne sont pas
            une faute de frappe ! En Python, les méthodes entourées de <code>__</code> sont des
            <strong>méthodes spéciales</strong> (on les appelle "dunder methods", pour "double underscore").
            <code>__init__</code> est la plus utilisée : elle est appelée automatiquement à la création de l'objet.</p>
        </div>

        <h3>🪞 Mais c'est quoi <code>self</code> exactement ?</h3>

        <p><code>self</code>, c'est <strong>l'objet lui-même</strong>. Quand un objet appelle une de ses méthodes,
        Python passe automatiquement une référence vers cet objet en premier paramètre.
        Par convention, on appelle ce paramètre <code>self</code>.</p>

        <p>Pense-y comme ça : quand tu parles de toi, tu dis "je" ou "moi". Pour un objet Python,
        <code>self</code>, c'est son "moi" !</p>

        <pre><code>class Joueur:
    def __init__(self, pseudo):
        self.pseudo = pseudo    # "Mon pseudo est..."
        self.score = 0          # "Mon score est 0"
        self.niveau = 1         # "Mon niveau est 1"

    def gagner_points(self, points):
        self.score += points    # "J'augmente MON score"
        print(f"{self.pseudo} gagne {points} points ! Score : {self.score}")

    def monter_niveau(self):
        self.niveau += 1        # "J'augmente MON niveau"
        print(f"{self.pseudo} passe au niveau {self.niveau} !")

# Créons deux joueurs
alice = Joueur("Alice")
bob = Joueur("Bob")

# Quand alice appelle gagner_points, self = alice
alice.gagner_points(50)   # Alice gagne 50 points ! Score : 50

# Quand bob appelle gagner_points, self = bob
bob.gagner_points(30)     # Bob gagne 30 points ! Score : 30

# Chaque objet a ses PROPRES attributs
print(alice.score)  # 50 (le score d'Alice)
print(bob.score)    # 30 (le score de Bob)</code></pre>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>Quand tu écris <code>alice.gagner_points(50)</code>, Python traduit ça en
            <code>Joueur.gagner_points(alice, 50)</code>. Le <code>self</code> reçoit automatiquement
            l'objet qui appelle la méthode. C'est pour ça qu'on ne le passe jamais manuellement !</p>
        </div>

        <h3>🔗 self crée le lien entre les méthodes</h3>

        <p>Grâce à <code>self</code>, toutes les méthodes d'un objet peuvent accéder aux mêmes attributs
        et s'appeler entre elles :</p>

        <pre><code>class CompteBancaire:
    def __init__(self, proprietaire, solde=0):
        self.proprietaire = proprietaire
        self.solde = solde
        self.historique = []

    def deposer(self, montant):
        self.solde += montant
        self.historique.append(f"+{montant}€")
        self._afficher_solde()  # Appel d'une autre méthode via self

    def retirer(self, montant):
        if montant > self.solde:
            print("❌ Solde insuffisant !")
        else:
            self.solde -= montant
            self.historique.append(f"-{montant}€")
            self._afficher_solde()

    def _afficher_solde(self):
        print(f"💰 Solde de {self.proprietaire} : {self.solde}€")

    def voir_historique(self):
        print(f"📜 Historique de {self.proprietaire} :")
        for operation in self.historique:
            print(f"   {operation}")

compte = CompteBancaire("Léa", 100)
compte.deposer(50)    # 💰 Solde de Léa : 150€
compte.retirer(30)    # 💰 Solde de Léa : 120€
compte.retirer(200)   # ❌ Solde insuffisant !
compte.voir_historique()
# 📜 Historique de Léa :
#    +50€
#    -30€</code></pre>

        <div class="info-box warning">
            <div class="info-box-title">⚠️ Erreur fréquente</div>
            <p>Si tu oublies <code>self</code> en paramètre d'une méthode, tu auras une erreur
            <code>TypeError</code> ! Et si tu oublies <code>self.</code> devant un attribut, Python
            créera une variable locale au lieu de modifier l'attribut de l'objet.</p>
            <pre><code># ❌ ERREUR : oubli de self en paramètre
class Mauvais:
    def dire_bonjour():  # Il manque self !
        print("Bonjour")

# ❌ ERREUR : oubli de self. devant l'attribut
class MauvaisAussi:
    def __init__(self, nom):
        nom = nom  # Ça ne stocke rien dans l'objet !
        # Il faut : self.nom = nom</code></pre>
        </div>

        <h3>🎯 Attributs par défaut et attributs calculés</h3>

        <p>Tu peux créer des attributs qui ne viennent pas des paramètres, et utiliser des valeurs par défaut :</p>

        <pre><code>class Personnage:
    def __init__(self, nom, classe="Guerrier", niveau=1):
        # Attributs depuis les paramètres
        self.nom = nom
        self.classe = classe
        self.niveau = niveau

        # Attributs calculés ou par défaut
        self.pv_max = 100 + (niveau * 20)    # Calculé à partir du niveau
        self.pv = self.pv_max                  # PV actuels = PV max au début
        self.inventaire = []                   # Liste vide au départ
        self.est_vivant = True                 # Toujours vivant au début

    def info(self):
        print(f"⚔️ {self.nom} le {self.classe} (Niv.{self.niveau})")
        print(f"   ❤️ PV : {self.pv}/{self.pv_max}")
        print(f"   🎒 Inventaire : {self.inventaire}")

# Utilisation avec différentes combinaisons
perso1 = Personnage("Arthur")            # Guerrier niveau 1
perso2 = Personnage("Merlin", "Mage")    # Mage niveau 1
perso3 = Personnage("Elara", "Archer", 5) # Archer niveau 5

perso3.info()
# ⚔️ Elara le Archer (Niv.5)
#    ❤️ PV : 200/200
#    🎒 Inventaire : []</code></pre>

        <div class="info-box python-tip">
            <div class="info-box-title">🐍 Conseil Python</div>
            <p>Il existe d'autres méthodes spéciales utiles : <code>__str__</code> pour définir comment
            l'objet s'affiche avec <code>print()</code>, <code>__repr__</code> pour le débug, et bien d'autres.
            On les appelle les "dunder methods" et elles permettent de personnaliser le comportement de tes objets.</p>
        </div>
    `,
    exercise: {
        description: `<p>Crée une classe <strong>Personnage</strong> de jeu de rôle avec un constructeur bien pensé !</p>
        <ul>
            <li>Crée une classe <code>Personnage</code></li>
            <li>Le constructeur <code>__init__</code> prend <code>self</code>, <code>nom</code>, <code>classe_perso</code> et <code>niveau</code></li>
            <li>Stocke ces 3 valeurs comme attributs d'instance</li>
            <li>Ajoute un attribut <code>self.pv</code> initialisé à <code>niveau * 20</code> (attribut calculé)</li>
            <li>Ajoute une méthode <code>attaquer</code> qui prend <code>self</code> et <code>cible</code>, et qui fait <code>cible.pv -= 10</code> puis affiche un message avec <code>print</code></li>
            <li>Ajoute une méthode <code>statut</code> qui affiche le nom, la classe et les PV du personnage avec <code>print</code></li>
            <li>Crée deux objets : <code>hero</code> (nom <code>"Aria"</code>, classe <code>"Mage"</code>, niveau <code>5</code>) et <code>monstre</code> (nom <code>"Gobelin"</code>, classe <code>"Monstre"</code>, niveau <code>3</code>)</li>
        </ul>`,
        starterCode: `# Crée ta classe Personnage RPG\n\nclass Personnage:\n    def __init__(self, nom, classe_perso, niveau):\n        # Attributs + PV calculés\n        pass\n\n    def attaquer(self, cible):\n        # Réduis les PV de la cible\n        pass\n\n    def statut(self):\n        # Affiche les infos\n        pass\n\n# Crée les deux personnages\n`,
        hint: `<p>Dans <code>__init__</code>, stocke les 3 paramètres avec <code>self.</code> puis ajoute
        <code>self.pv = niveau * 20</code>. Dans <code>attaquer</code>, écris <code>cible.pv -= 10</code>
        puis un <code>print()</code>. Dans <code>statut</code>, affiche les infos avec un f-string.
        Crée les objets : <code>hero = Personnage("Aria", "Mage", 5)</code>.</p>`,
        validate: function(code) {
            if (!code.includes("class Personnage")) {
                return { success: false, message: "Tu dois créer une classe `Personnage`." };
            }
            if (!code.includes("def __init__")) {
                return { success: false, message: "Tu dois définir le constructeur `__init__`." };
            }
            if (!code.includes("self.nom") || !code.includes("self.classe_perso") || !code.includes("self.niveau")) {
                return { success: false, message: "Stocke les 3 attributs : `self.nom`, `self.classe_perso` et `self.niveau`." };
            }
            if (!code.includes("self.pv")) {
                return { success: false, message: "N'oublie pas l'attribut calculé `self.pv = niveau * 20`." };
            }
            if (!code.includes("niveau * 20") && !code.includes("niveau*20") && !code.includes("20 * niveau") && !code.includes("20*niveau")) {
                return { success: false, message: "Les PV doivent être calculés avec `niveau * 20`." };
            }
            if (!code.includes("def attaquer")) {
                return { success: false, message: "Tu dois définir une méthode `attaquer`." };
            }
            if (!code.includes("cible.pv")) {
                return { success: false, message: "La méthode `attaquer` doit modifier `cible.pv`." };
            }
            if (!code.includes("def statut")) {
                return { success: false, message: "Tu dois définir une méthode `statut`." };
            }
            if (!code.includes("hero") || !code.includes("monstre")) {
                return { success: false, message: "Crée les deux objets `hero` et `monstre`." };
            }
            if ((!code.includes('"Aria"') && !code.includes("'Aria'")) || (!code.includes('"Gobelin"') && !code.includes("'Gobelin'"))) {
                return { success: false, message: 'Les personnages doivent s\'appeler "Aria" et "Gobelin".' };
            }
            return { success: true, message: "Excellent ! 🎉 Tu maîtrises les constructeurs et self ! Ton Mage Aria et ton Gobelin sont prêts pour l'aventure ! ⚔️" };
        }
    }
};

// ============================================
// LESSON 14 - Héritage
// ============================================
LESSONS_CONTENT[14] = {
    html: `
        <h2>🌳 Héritage</h2>

        <p>L'<strong>héritage</strong>, c'est l'un des concepts les plus puissants de la POO.
        L'idée est simple : tu peux créer une nouvelle classe <strong>à partir d'une classe existante</strong>,
        en héritant de tous ses attributs et méthodes. C'est comme un arbre généalogique du code !</p>

        <p>Dans Minecraft, tous les monstres (Zombie, Squelette, Creeper) partagent des caractéristiques
        communes (PV, position, capacité à se déplacer). Au lieu de tout réécrire pour chaque monstre,
        on crée une classe parent <code>Monstre</code> et chaque type de monstre <strong>hérite</strong> d'elle.</p>

        <h3>👨‍👧 Classe parent et classe enfant</h3>

        <pre><code># Classe PARENT (aussi appelée classe de base ou superclasse)
class Animal:
    def __init__(self, nom, age):
        self.nom = nom
        self.age = age

    def se_presenter(self):
        print(f"Je suis {self.nom}, j'ai {self.age} ans.")

    def manger(self):
        print(f"{self.nom} mange. Miam ! 🍽️")

# Classe ENFANT : hérite de Animal
class Chien(Animal):    # Les parenthèses indiquent l'héritage !
    def aboyer(self):
        print(f"{self.nom} fait : Woof woof ! 🐕")

class Chat(Animal):      # Chat hérite aussi de Animal
    def miauler(self):
        print(f"{self.nom} fait : Miaou ! 🐱")

# Utilisation
rex = Chien("Rex", 5)
felix = Chat("Félix", 3)

# Les enfants ont accès aux méthodes du PARENT
rex.se_presenter()   # Je suis Rex, j'ai 5 ans.  (méthode de Animal)
rex.manger()          # Rex mange. Miam ! 🍽️       (méthode de Animal)
rex.aboyer()          # Rex fait : Woof woof ! 🐕   (méthode de Chien)

felix.se_presenter()  # Je suis Félix, j'ai 3 ans.
felix.miauler()       # Félix fait : Miaou ! 🐱

# Mais un Chat ne peut pas aboyer !
# felix.aboyer()  # ❌ AttributeError !</code></pre>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>L'héritage se lit comme "est un" : <code>Chien(Animal)</code> se lit "un Chien <strong>est un</strong>
            Animal". Si cette phrase a du sens, l'héritage est approprié ! Un Chien est un Animal ✅.
            Un Volant est une Voiture ❌ (un volant <em>fait partie</em> d'une voiture, ce n'est pas la même chose).</p>
        </div>

        <h3>🔧 super() - Appeler le constructeur parent</h3>

        <p>Quand une classe enfant a son propre <code>__init__</code>, elle doit aussi appeler le constructeur
        du parent pour initialiser les attributs hérités. On utilise <code>super()</code> pour ça :</p>

        <pre><code>class Vehicule:
    def __init__(self, marque, vitesse_max):
        self.marque = marque
        self.vitesse_max = vitesse_max
        self.vitesse = 0

    def accelerer(self, valeur):
        self.vitesse = min(self.vitesse + valeur, self.vitesse_max)
        print(f"🏎️ {self.marque} roule à {self.vitesse} km/h")

    def freiner(self):
        self.vitesse = 0
        print(f"🛑 {self.marque} s'arrête.")

class VoitureElectrique(Vehicule):
    def __init__(self, marque, vitesse_max, autonomie):
        # super() appelle le __init__ de Vehicule
        super().__init__(marque, vitesse_max)
        # Puis on ajoute les attributs spécifiques
        self.autonomie = autonomie
        self.batterie = 100

    def recharger(self):
        self.batterie = 100
        print(f"🔋 {self.marque} rechargée à 100% !")

    def statut(self):
        print(f"⚡ {self.marque} - Batterie : {self.batterie}% - Autonomie : {self.autonomie} km")

# Utilisation
tesla = VoitureElectrique("Tesla", 250, 500)
tesla.accelerer(100)    # 🏎️ Tesla roule à 100 km/h    (méthode héritée)
tesla.freiner()          # 🛑 Tesla s'arrête.             (méthode héritée)
tesla.recharger()        # 🔋 Tesla rechargée à 100% !   (méthode propre)
tesla.statut()           # ⚡ Tesla - Batterie : 100%...  (méthode propre)</code></pre>

        <div class="info-box important">
            <div class="info-box-title">⚠️ Important</div>
            <p><code>super().__init__(...)</code> doit généralement être la <strong>première ligne</strong>
            du constructeur enfant. Cela garantit que les attributs du parent sont initialisés avant
            que l'enfant n'ajoute les siens. Oublier <code>super()</code> est une erreur classique !</p>
        </div>

        <h3>🔄 Surcharge de méthodes (overriding)</h3>

        <p>Une classe enfant peut <strong>redéfinir</strong> (surcharger) une méthode du parent pour
        changer son comportement. C'est comme personnaliser une recette de famille :</p>

        <pre><code>class Ennemi:
    def __init__(self, nom, pv):
        self.nom = nom
        self.pv = pv

    def attaquer(self):
        print(f"{self.nom} donne un coup ! 👊")

    def cri_de_guerre(self):
        print(f"{self.nom} crie : Raaah !")

class Zombie(Ennemi):
    def __init__(self, nom):
        super().__init__(nom, 50)  # Un zombie a toujours 50 PV

    # Surcharge : le zombie attaque différemment
    def attaquer(self):
        print(f"{self.nom} mord avec ses dents pourries ! 🧟")

    # Surcharge : le zombie a son propre cri
    def cri_de_guerre(self):
        print(f"{self.nom} grogne : Braaains... 🧠")

class Squelette(Ennemi):
    def __init__(self, nom):
        super().__init__(nom, 30)

    def attaquer(self):
        print(f"{self.nom} tire une flèche ! 🏹")

    def cri_de_guerre(self):
        print(f"{self.nom} fait claquer ses os ! 💀")

# Chaque ennemi a son propre comportement
z = Zombie("Zomboss")
s = Squelette("Skully")

z.attaquer()        # Zomboss mord avec ses dents pourries ! 🧟
z.cri_de_guerre()   # Zomboss grogne : Braaains... 🧠

s.attaquer()        # Skully tire une flèche ! 🏹
s.cri_de_guerre()   # Skully fait claquer ses os ! 💀</code></pre>

        <h3>🌟 Combiner parent et enfant avec super()</h3>

        <p>Parfois, tu veux <strong>étendre</strong> le comportement du parent plutôt que le remplacer
        complètement. Tu peux utiliser <code>super()</code> dans n'importe quelle méthode :</p>

        <pre><code>class Personnage:
    def __init__(self, nom, pv):
        self.nom = nom
        self.pv = pv
        self.inventaire = []

    def ramasser(self, objet):
        self.inventaire.append(objet)
        print(f"{self.nom} ramasse : {objet}")

class Magicien(Personnage):
    def __init__(self, nom, pv, mana):
        super().__init__(nom, pv)
        self.mana = mana
        self.sorts = []

    def ramasser(self, objet):
        # D'abord, faire ce que fait le parent
        super().ramasser(objet)
        # Puis ajouter un comportement spécifique
        if "grimoire" in objet.lower():
            self.sorts.append("Boule de feu")
            print(f"✨ {self.nom} apprend un nouveau sort !")

gandalf = Magicien("Gandalf", 80, 200)
gandalf.ramasser("Épée")             # Gandalf ramasse : Épée
gandalf.ramasser("Grimoire ancien")  # Gandalf ramasse : Grimoire ancien
                                     # ✨ Gandalf apprend un nouveau sort !</code></pre>

        <div class="info-box python-tip">
            <div class="info-box-title">🐍 Conseil Python</div>
            <p>Python supporte l'<strong>héritage multiple</strong> (une classe peut hériter de plusieurs parents),
            mais c'est un sujet avancé. Pour l'instant, concentre-toi sur l'héritage simple.
            Tu peux vérifier les relations d'héritage avec <code>isinstance(rex, Animal)</code> qui retourne <code>True</code>
            et <code>issubclass(Chien, Animal)</code> qui retourne aussi <code>True</code>.</p>
        </div>
    `,
    exercise: {
        description: `<p>Crée un système d'héritage pour un jeu avec des personnages !</p>
        <ul>
            <li>Crée une classe parent <code>Personnage</code> avec un <code>__init__</code> qui prend <code>nom</code> et <code>pv</code>, et une méthode <code>attaquer</code> qui affiche <code>"[nom] attaque !"</code></li>
            <li>Crée une classe enfant <code>Guerrier</code> qui hérite de <code>Personnage</code></li>
            <li>Le constructeur de <code>Guerrier</code> prend <code>nom</code>, <code>pv</code> et <code>force</code>. Il appelle <code>super().__init__(nom, pv)</code> puis stocke <code>self.force</code></li>
            <li>Surcharge la méthode <code>attaquer</code> dans <code>Guerrier</code> pour afficher <code>"[nom] frappe avec une force de [force] !"</code></li>
            <li>Crée un objet <code>conan</code> de type <code>Guerrier</code> avec le nom <code>"Conan"</code>, <code>150</code> PV et <code>40</code> de force</li>
            <li>Appelle <code>conan.attaquer()</code></li>
        </ul>`,
        starterCode: `# Classe parent\nclass Personnage:\n    def __init__(self, nom, pv):\n        pass\n\n    def attaquer(self):\n        pass\n\n# Classe enfant qui hérite de Personnage\nclass Guerrier(Personnage):\n    def __init__(self, nom, pv, force):\n        # Appelle le constructeur parent + ajoute force\n        pass\n\n    def attaquer(self):\n        # Surcharge la méthode\n        pass\n\n# Crée Conan et fais-le attaquer !\n`,
        hint: `<p>Dans <code>Personnage.__init__</code>, stocke <code>self.nom = nom</code> et <code>self.pv = pv</code>.
        Dans <code>Guerrier.__init__</code>, commence par <code>super().__init__(nom, pv)</code> puis
        <code>self.force = force</code>. Dans la surcharge de <code>attaquer</code>, utilise
        <code>print(f"{self.nom} frappe avec une force de {self.force} !")</code>.</p>`,
        validate: function(code) {
            if (!code.includes("class Personnage")) {
                return { success: false, message: "Tu dois créer la classe parent `Personnage`." };
            }
            if (!code.includes("class Guerrier") || (!code.includes("Guerrier(Personnage)") && !code.includes("Guerrier( Personnage )"))) {
                return { success: false, message: "La classe `Guerrier` doit hériter de `Personnage` avec `class Guerrier(Personnage):`." };
            }
            var initCount = (code.match(/def __init__/g) || []).length;
            if (initCount < 2) {
                return { success: false, message: "Tu dois définir un `__init__` dans Personnage ET dans Guerrier." };
            }
            if (!code.includes("super().__init__") && !code.includes("super() . __init__")) {
                return { success: false, message: "Guerrier doit appeler `super().__init__(nom, pv)` pour initialiser les attributs du parent." };
            }
            if (!code.includes("self.force")) {
                return { success: false, message: "N'oublie pas de stocker `self.force` dans le constructeur de Guerrier." };
            }
            var attaquerCount = (code.match(/def attaquer/g) || []).length;
            if (attaquerCount < 2) {
                return { success: false, message: "Tu dois définir `attaquer` dans Personnage ET la surcharger dans Guerrier." };
            }
            if (!code.includes("conan") || !code.includes("Guerrier(")) {
                return { success: false, message: "Crée un objet `conan` de type `Guerrier`." };
            }
            if (!code.includes('"Conan"') && !code.includes("'Conan'")) {
                return { success: false, message: 'Le guerrier doit s\'appeler "Conan".' };
            }
            if (!code.includes("conan.attaquer()")) {
                return { success: false, message: "N'oublie pas d'appeler `conan.attaquer()` !" };
            }
            return { success: true, message: "Magnifique ! 🎉 Tu maîtrises l'héritage, super() et la surcharge de méthodes. Conan le Barbare serait fier ! ⚔️🛡️" };
        }
    }
};

// ============================================
// LESSON 15 - Polymorphisme
// ============================================
LESSONS_CONTENT[15] = {
    html: `
        <h2>🎭 Polymorphisme</h2>

        <p>Le mot <strong>polymorphisme</strong> vient du grec : "poly" (plusieurs) et "morphe" (forme).
        En POO, ça signifie qu'un <strong>même nom de méthode</strong> peut avoir des
        <strong>comportements différents</strong> selon l'objet qui l'utilise. C'est comme le mot "jouer" :
        un musicien joue d'un instrument, un footballeur joue au foot, un acteur joue un rôle.
        Même verbe, actions différentes !</p>

        <h3>🎪 Le polymorphisme par héritage</h3>

        <p>Tu as déjà vu un aperçu dans la leçon sur l'héritage. Quand plusieurs classes enfants
        surchargent la même méthode du parent, on obtient du polymorphisme :</p>

        <pre><code>class Forme:
    def __init__(self, nom):
        self.nom = nom

    def aire(self):
        return 0

    def description(self):
        print(f"📐 {self.nom} - Aire : {self.aire()}")

class Rectangle(Forme):
    def __init__(self, largeur, hauteur):
        super().__init__("Rectangle")
        self.largeur = largeur
        self.hauteur = hauteur

    def aire(self):
        return self.largeur * self.hauteur

class Cercle(Forme):
    def __init__(self, rayon):
        super().__init__("Cercle")
        self.rayon = rayon

    def aire(self):
        return 3.14159 * self.rayon ** 2

class Triangle(Forme):
    def __init__(self, base, hauteur):
        super().__init__("Triangle")
        self.base = base
        self.hauteur = hauteur

    def aire(self):
        return (self.base * self.hauteur) / 2

# Le polymorphisme en action !
formes = [Rectangle(5, 3), Cercle(4), Triangle(6, 8)]

for forme in formes:
    forme.description()  # Chaque forme calcule SON aire à sa façon !

# 📐 Rectangle - Aire : 15
# 📐 Cercle - Aire : 50.26...
# 📐 Triangle - Aire : 24.0</code></pre>

        <p>La magie ici, c'est que la boucle <code>for</code> appelle <code>forme.description()</code>
        sans savoir si c'est un Rectangle, un Cercle ou un Triangle. Chaque objet sait comment calculer
        sa propre aire. C'est ça, le polymorphisme !</p>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>Le polymorphisme te permet d'écrire du code <strong>générique</strong> qui fonctionne
            avec n'importe quel objet, du moment que cet objet a la bonne méthode. Tu n'as pas besoin
            de savoir le type exact de l'objet !</p>
        </div>

        <h3>🦆 Duck Typing - Si ça marche comme un canard...</h3>

        <p>Python a une philosophie unique appelée le <strong>Duck Typing</strong> :
        <em>"Si ça marche comme un canard, si ça nage comme un canard et si ça cancane comme un canard,
        alors c'est probablement un canard."</em></p>

        <p>En pratique, ça veut dire que Python ne vérifie pas le <strong>type</strong> d'un objet.
        Il vérifie juste si l'objet a la <strong>méthode</strong> qu'on essaie d'appeler.
        Pas besoin d'héritage commun !</p>

        <pre><code># Ces classes N'ONT PAS de parent commun
class Canard:
    def parler(self):
        print("Coin coin ! 🦆")

    def nager(self):
        print("Le canard nage dans la mare.")

class Personne:
    def parler(self):
        print("Bonjour ! 👋")

    def nager(self):
        print("La personne nage dans la piscine.")

class Robot:
    def parler(self):
        print("Bip boop ! 🤖")

    def nager(self):
        print("Le robot coule... 💀")

# Duck typing : on s'en fiche du type, tant que ça a "parler" et "nager" !
def faire_activites(chose):
    chose.parler()
    chose.nager()

# Ça marche avec N'IMPORTE QUEL objet qui a ces méthodes
faire_activites(Canard())    # Coin coin ! ... Le canard nage...
faire_activites(Personne())  # Bonjour ! ... La personne nage...
faire_activites(Robot())     # Bip boop ! ... Le robot coule...</code></pre>

        <div class="info-box important">
            <div class="info-box-title">⚠️ Important</div>
            <p>Le Duck Typing est puissant mais demande de la discipline ! Si tu passes un objet qui n'a pas
            la méthode attendue, tu auras une erreur <code>AttributeError</code>. C'est le prix de la
            flexibilité de Python.</p>
        </div>

        <h3>🎮 Polymorphisme dans un vrai jeu</h3>

        <p>Voici un exemple concret de comment le polymorphisme rend le code d'un jeu élégant :</p>

        <pre><code>class Entite:
    def __init__(self, nom, x, y):
        self.nom = nom
        self.x = x
        self.y = y

    def mise_a_jour(self):
        pass  # Chaque entité définit son comportement

    def afficher(self):
        print(f"{self.nom} en ({self.x}, {self.y})")

class Joueur(Entite):
    def __init__(self, nom, x, y):
        super().__init__(nom, x, y)
        self.score = 0

    def mise_a_jour(self):
        # Le joueur est contrôlé par le clavier
        print(f"🎮 {self.nom} attend les commandes du joueur...")

class Ennemi(Entite):
    def __init__(self, nom, x, y, vitesse):
        super().__init__(nom, x, y)
        self.vitesse = vitesse

    def mise_a_jour(self):
        # L'ennemi se déplace automatiquement
        self.x += self.vitesse
        print(f"👾 {self.nom} avance vers le joueur !")

class Piece(Entite):
    def __init__(self, x, y, valeur):
        super().__init__("Pièce", x, y)
        self.valeur = valeur

    def mise_a_jour(self):
        # La pièce brille
        print(f"✨ Une pièce de {self.valeur} points brille !")

# La boucle du jeu - polymorphisme pur !
entites = [
    Joueur("Hero", 0, 0),
    Ennemi("Slime", 10, 5, 2),
    Ennemi("Fantôme", 8, 3, 3),
    Piece(5, 5, 100),
    Piece(7, 2, 50)
]

print("=== Tour de jeu ===")
for entite in entites:
    entite.mise_a_jour()  # Chaque entité fait SA propre action !
    entite.afficher()
    print()</code></pre>

        <p>Regarde comme c'est élégant : la boucle de jeu ne sait pas quel type d'entité elle traite.
        Elle appelle juste <code>mise_a_jour()</code> et chaque objet fait ce qu'il doit faire.
        C'est pour ça que les vrais jeux vidéo utilisent massivement le polymorphisme !</p>

        <div class="info-box python-tip">
            <div class="info-box-title">🐍 Conseil Python</div>
            <p>Le polymorphisme existe aussi avec les opérateurs ! Quand tu écris <code>3 + 5</code>,
            Python appelle <code>int.__add__(3, 5)</code>. Et quand tu écris <code>"bon" + "jour"</code>,
            Python appelle <code>str.__add__("bon", "jour")</code>. Même opérateur <code>+</code>,
            comportement différent selon le type. C'est du polymorphisme d'opérateurs !</p>
        </div>

        <h3>🧩 Résumé : les 3 formes de polymorphisme</h3>

        <ul>
            <li><strong>Par héritage</strong> : Des classes enfants surchargent une méthode du parent (la plus courante)</li>
            <li><strong>Duck Typing</strong> : Des classes indépendantes ont des méthodes du même nom (très "Pythonique")</li>
            <li><strong>Par opérateurs</strong> : Le <code>+</code> fait une addition pour les nombres et une concaténation pour les chaînes</li>
        </ul>

        <div class="info-box tip">
            <div class="info-box-title">💡 Astuce</div>
            <p>Le polymorphisme est un super-pouvoir pour écrire du code <strong>extensible</strong>.
            Si tu veux ajouter un nouveau type d'ennemi dans ton jeu, tu crées juste une nouvelle classe
            qui hérite de <code>Entite</code> avec sa propre méthode <code>mise_a_jour</code>.
            Le reste du code n'a pas besoin de changer du tout !</p>
        </div>
    `,
    exercise: {
        description: `<p>Mets le polymorphisme en pratique avec un système de sons d'animaux !</p>
        <ul>
            <li>Crée une classe parent <code>Animal</code> avec un <code>__init__</code> qui prend <code>nom</code> et une méthode <code>parler</code> qui affiche <code>"..."</code></li>
            <li>Crée une classe <code>Chien</code> qui hérite de <code>Animal</code> et surcharge <code>parler</code> pour afficher <code>"Woof !"</code></li>
            <li>Crée une classe <code>Chat</code> qui hérite de <code>Animal</code> et surcharge <code>parler</code> pour afficher <code>"Miaou !"</code></li>
            <li>Crée une classe <code>Serpent</code> qui hérite de <code>Animal</code> et surcharge <code>parler</code> pour afficher <code>"Ssss !"</code></li>
            <li>Crée une liste <code>animaux</code> contenant un <code>Chien("Rex")</code>, un <code>Chat("Mimi")</code> et un <code>Serpent("Kaa")</code></li>
            <li>Écris une boucle <code>for</code> qui parcourt <code>animaux</code> et appelle <code>parler()</code> sur chacun</li>
        </ul>`,
        starterCode: `# Classe parent\nclass Animal:\n    def __init__(self, nom):\n        pass\n\n    def parler(self):\n        pass\n\n# Classes enfants\nclass Chien(Animal):\n    def parler(self):\n        pass\n\nclass Chat(Animal):\n    def parler(self):\n        pass\n\nclass Serpent(Animal):\n    def parler(self):\n        pass\n\n# Crée la liste et parcours-la\n`,
        hint: `<p>Dans <code>Animal.__init__</code>, stocke <code>self.nom = nom</code>.
        Dans chaque classe enfant, surcharge <code>parler</code> avec un <code>print</code> différent.
        Crée la liste : <code>animaux = [Chien("Rex"), Chat("Mimi"), Serpent("Kaa")]</code>.
        Parcours avec : <code>for animal in animaux:</code> puis <code>animal.parler()</code>.</p>`,
        validate: function(code) {
            if (!code.includes("class Animal")) {
                return { success: false, message: "Tu dois créer la classe parent `Animal`." };
            }
            if (!code.includes("class Chien") || !code.includes("Chien(Animal)")) {
                return { success: false, message: "`Chien` doit hériter de `Animal` : `class Chien(Animal):`" };
            }
            if (!code.includes("class Chat") || !code.includes("Chat(Animal)")) {
                return { success: false, message: "`Chat` doit hériter de `Animal` : `class Chat(Animal):`" };
            }
            if (!code.includes("class Serpent") || !code.includes("Serpent(Animal)")) {
                return { success: false, message: "`Serpent` doit hériter de `Animal` : `class Serpent(Animal):`" };
            }
            var parlerCount = (code.match(/def parler/g) || []).length;
            if (parlerCount < 4) {
                return { success: false, message: "Tu dois définir la méthode `parler` dans Animal, Chien, Chat ET Serpent (4 fois au total)." };
            }
            if (!code.includes("Woof") && !code.includes("woof") && !code.includes("WOOF")) {
                return { success: false, message: 'Le Chien doit afficher "Woof !" dans sa méthode parler.' };
            }
            if (!code.includes("Miaou") && !code.includes("miaou") && !code.includes("MIAOU")) {
                return { success: false, message: 'Le Chat doit afficher "Miaou !" dans sa méthode parler.' };
            }
            if (!code.includes("Ssss") && !code.includes("ssss") && !code.includes("SSSS")) {
                return { success: false, message: 'Le Serpent doit afficher "Ssss !" dans sa méthode parler.' };
            }
            if (!code.includes("animaux") || !code.includes("[")) {
                return { success: false, message: "Crée une liste `animaux` contenant les 3 animaux." };
            }
            if (!code.includes("for ") || !code.includes("parler()")) {
                return { success: false, message: "Écris une boucle `for` qui appelle `parler()` sur chaque animal de la liste." };
            }
            return { success: true, message: "Fantastique ! 🎉 Tu maîtrises le polymorphisme ! Chaque animal parle à sa manière, et ta boucle les traite tous de la même façon. C'est la puissance de la POO ! 🎭🐍" };
        }
    }
};
