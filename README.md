# Scores Flip 7

Compteur de scores pour le jeu de cartes Flip 7. Application web installable (PWA), sans compte ni connexion une fois ouverte.

**Ouvrir l'appli : https://quentindelisle.github.io/Flip7/**

## Ce qu'elle fait

- Deux versions : gentille (Flip 7) et méchante (Flip 7 Vengeance), avec le mode brutal en option
- 2 à 12 joueurs, chacun avec son nom et sa couleur
- Partie en 100, 150, 200 ou 300 points (200 par défaut)
- Saisie par cartes, avec calcul automatique
  - gentille : numéros, ×2, bonus, puis 15 points pour un Flip 7
  - méchante : numéros (0 si on a le zéro sans Flip 7), ÷2 arrondi en dessous, malus, puis 15 points pour un Flip 7
- Saisie du total direct, pour aller plus vite
- Saisie à la voix (désactivable) : « trois, sept, douze, plus dix, valider ». Demande internet et l'accès au micro ; selon l'appareil, la voix peut être traitée par Apple ou Google
- Commentaires désobligeants (désactivables) quand un joueur s'arrête avec moins de 22 % de risque de sauter
- Correction de n'importe quelle manche passée
- Partie conservée si l'appli est fermée

La partie s'arrête à la fin de la manche où un joueur atteint l'objectif. Le plus haut total gagne ; en cas d'égalité en tête, on joue une manche de plus.

## Installer

- **Android (Chrome)** : menu ⋮, puis « Installer l'application »
- **iPhone / iPad (Safari)** : bouton Partager, puis « Sur l'écran d'accueil »

## Mettre à jour

Après une modification, augmenter le numéro de version dans `sw.js` (`v4` → `v5`), sinon les appareils gardent l'ancienne version.

## Crédits

Application personnelle non officielle, sans lien avec l'éditeur du jeu. Polices Lilita One et Figtree sous licence SIL OFL (voir `fonts/`).
