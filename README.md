# FloraDesk

Application web de gestion d’une pépinière : inventaire des plantes, indicateurs de stock et météo de la ville.

Projet réalisé à YouCode (décembre 2026) pour la soutenance croisée.

- Site en ligne : [LIEN_DU_SITE_A_AJOUTER]
- Tableau Jira : [https://sdhmdharrt.atlassian.net/jira/software/projects/FLOR/boards/36?filter=&groupBy=none]

## Description

Dans une pépinière, il y a beaucoup de plantes. Suivre le stock à la main est long et on peut se tromper.
FloraDesk met tout sur une seule page : on voit les plantes, on calcule le stock, et on regarde la météo pour savoir comment arroser.

## Fonctionnalités

**Inventaire**

- Affichage des plantes sous forme de cartes (nom, nom scientifique, catégorie, exposition, quantité, prix, image).
- Badge rouge **Stock critique !** quand la quantité est de 5 ou moins.
- Recherche par nom ou par nom scientifique.
- Filtre par catégorie.
- Tri (nom, prix, quantité).
- Pagination : 9 plantes par page, avec les boutons précédent et suivant.

**Gestion des plantes (CRUD)**

- Ajouter une plante avec un formulaire.
- Modifier une plante avec le même formulaire (bouton Annuler pour revenir en arrière).
- Supprimer une plante avec une confirmation.
- Validation du formulaire avec des Regex, et un message d’erreur sous chaque champ :
  - nom : 2 à 40 lettres
  - catégorie et exposition : obligatoires
  - quantité : nombre entier, 0 ou plus
  - prix : nombre supérieur à 0, avec un point (exemple 45.5)
  - image : lien optionnel qui commence par http:// ou https://

**Indicateurs (KPI)**

- Références : nombre de plantes en stock.
- Quantité totale : somme des quantités.
- Valeur du stock : quantité × prix, additionnés.
- Les KPI sont recalculés après chaque ajout, modification ou suppression.

**Météo (API Open-Meteo)**

- Choix d’une ville (Rabat, Youssoufia, Nador, Safi, Casablanca, Agadir, Marrakech, Meknès).
- Affichage de la température, du vent et des précipitations.
- Un conseil d’arrosage :
  - pluie : réduire l’arrosage extérieur
  - 30 °C ou plus : surveiller l’hydratation
  - sinon : arrosage habituel

**États de l’interface**

- Chargement, erreur de chargement, inventaire vide, aucun résultat de recherche.
- Météo : chargement, ville introuvable, erreur réseau.

**Sauvegarde**

- Les plantes et la dernière ville de météo sont gardées dans le `localStorage`.
- Au premier lancement, les plantes viennent du fichier `plants.json`.

**Autres**

- Interface responsive (Tailwind CSS, d’abord le téléphone puis les grands écrans).
- Footer et attributs d’accessibilité.

## Technologies

| Technologie             | Utilisation                                      |
| ----------------------- | ------------------------------------------------ |
| HTML5                   | Structure de la page                             |
| Tailwind CSS (CDN)      | Design et responsive                             |
| JavaScript (modules ES) | Logique, DOM, événements, CRUD                   |
| fetch et async/await    | Appels à l’API météo et lecture de `plants.json` |
| Open-Meteo API          | Données météo (sans clé)                         |
| localStorage            | Sauvegarde dans le navigateur                    |
| Git et GitHub           | Versions, branches et commits                    |
| Jira                    | Planification (méthode Agile, tableau Kanban)    |

## Captures d’écran

| Accueil                                  | Formulaire                                     |
| ---------------------------------------- | ---------------------------------------------- |
| ![Accueil](docs/screenshots/accueil.png) | ![Formulaire](docs/screenshots/formulaire.png) |

| Stock critique et pagination                           | Version mobile                         |
| ------------------------------------------------------ | -------------------------------------- |
| ![Stock critique](docs/screenshots/stock-critique.png) | ![Mobile](docs/screenshots/mobile.png) |

## Lancer le projet

Le projet utilise des modules JavaScript et `fetch`, donc il faut un petit serveur local. Si on ouvre `index.html` en double-cliquant, ça ne marche pas.

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/MOHAMED408512/FloraDesk.git
   cd FloraDesk
   ```
2. Ouvrir le dossier dans VS Code.
3. Installer l’extension **Live Server**.
4. Clic droit sur `index.html`, puis **Open with Live Server**.

## Structure du projet

```
FloraDesk/
├── index.html
├── plants.json            données de départ
├── js/
│   ├── main.js            logique principale (événements, CRUD, météo)
│   ├── api.js             appels fetch (plants.json et Open-Meteo)
│   ├── afficherCartes.js  création des cartes
│   ├── kpi.js             calcul des KPI
│   ├── filter.js          recherche, filtre et tri
│   ├── pagination.js      pagination
│   ├── validationForm.js  validation avec Regex
│   └── localStorage.js    sauvegarde
├── .gitignore
└── README.md
```

## Organisation du travail

- **Jira** : tableau Kanban avec les colonnes À faire, En cours et Terminé.
- **Git** : une branche par fonctionnalité (`feature/...`), fusionnée d’abord dans `test`, puis dans `main` à la fin.
- **Commits** : petits commits avec une description

## Scénario de test

1. Ouvrir la page : les cartes et les KPI s’affichent.
2. Chercher `xyz123` : le message « Aucune plante ne correspond à votre recherche » apparaît.
3. Filtrer par catégorie et trier par prix.
4. Aller à la page 2 avec le bouton suivant.
5. Ajouter une plante avec un nom faux (`Menthe 2`) : une erreur s’affiche.
6. Ajouter une plante correcte : elle apparaît et les KPI changent.
7. Modifier puis supprimer une plante.
8. Recharger la page : les plantes sont toujours là.
9. Choisir une ville : la météo et le conseil s’affichent.
10. Couper internet puis chercher la météo : « Erreur réseau, réessayez ».

## Améliorations possibles

- Ajouter des conseils pour le gel et le vent fort.
- Ajouter plus de villes.
- Mettre les données dans une vraie base de données au lieu du `localStorage`.

## Auteur

[MOHAMED408512](https://github.com/MOHAMED408512)
