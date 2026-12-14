# Le mouvement du site RHDP (accueil L1 « Institutionnel »)

Ce document dit comment les animations du site sont choisies. Il s'appuie sur les principes d'Emil Kowalski : chaque animation doit avoir une raison d'être, la courbe doit être forte, la durée courte, et rien ne doit rebondir.

Le ton du site est institutionnel. Le mouvement doit donc être **net, sûr de lui et calme**. Pas de rebond, pas de ressort, pas d'effet pour l'effet.

## Les courbes et les durées

| Rôle | Courbe | Durée |
|---|---|---|
| Apparition au défilement (texte, cartes) | `--ease-out` = cubic-bezier(0.23, 1, 0.32, 1) | 700 à 900 ms (page éditoriale, vue une seule fois) |
| Dévoilement d'une photo (le masque s'ouvre) | `--ease-in-out` = cubic-bezier(0.77, 0, 0.175, 1) | 1 000 ms |
| Retour au toucher : bouton enfoncé, survol | ease-out | 160 à 200 ms |
| Fenêtre vidéo | ease-out ; la sortie est plus rapide que l'entrée | 240 ms à l'entrée, 160 ms à la sortie |
| Décalage entre éléments d'une liste | — | 40 à 80 ms |

Règles générales :
- On n'anime que `transform`, `opacity` et `clip-path`.
- Rien n'apparaît depuis `scale(0)` : le plus petit point de départ est 0,6, et seulement pour le carré orange.
- Un élément ne s'anime qu'une fois, la première fois qu'il entre dans l'écran (`once`).
- Les survols ne s'appliquent qu'aux appareils qui ont une souris : `@media (hover: hover) and (pointer: fine)`.
- Si la personne a activé « réduire les animations », il n'y a plus de déplacement. On garde seulement les fondus et les chiffres déjà affichés à leur valeur finale.

## Ce qui bouge, et pourquoi

| Section | Animation | Raison |
|---|---|---|
| En-tête | Transparent sur la photo d'ouverture, il devient encre pleine après 80 px de défilement. Il se cache quand on descend et revient dès qu'on remonte. | Le bouton « Adhérer » reste toujours à portée sans gêner la lecture. |
| Ouverture | La photo se resserre (échelle 1,08 → 1). Les lettres de « Rassemblés » montent une à une derrière un masque. Le carré orange se pose en dernier. | La page s'ouvre sur un seul message. Le carré orange est le point final du mot, et il « ferme » la phrase. |
| Titres de section | Les mots montent l'un après l'autre et le petit carré orange s'allume. | On donne un rythme de lecture, et le carré sert de repère de section tout au long de la page. |
| Photos | Le masque s'ouvre du bas vers le haut pendant que l'image se resserre. | La photo se « découvre », comme dans un journal. |
| Bilan en chiffres | Les chiffres comptent jusqu'à leur valeur. La pauvreté **descend de 51 % à 37 %**. | Le chiffre est le message. Le compte à rebours montre le recul de la pauvreté au lieu d'afficher une valeur fixe. |
| Maillage (47 → 92 060) | Les lignes se tracent de gauche à droite et les nombres comptent en cascade. | La cascade fait voir la pyramide : des régions jusqu'aux comités. |
| Recherche du comité | Le résultat apparaît en douceur sous le champ. | On montre que la recherche a bien été prise en compte. |
| Le Président | La frise du parcours se trace et les étapes apparaissent l'une après l'autre. Les visages des instances glissent en se superposant. | C'est une chronologie : on la lit dans l'ordre. |
| Agenda | Les cartes arrivent en décalé, puis la pastille de date se pose sur chacune. | L'œil va d'abord à la date. |
| Agir (adhésion) | Les numéros 01, 02, 03 passent du gris à l'orange au fil du défilement. | Les 3 étapes se lisent comme un parcours. |
| Web TV | Au survol, la pastille de lecture s'élargit et affiche « Regarder ». Un clic ouvre la vidéo dans une fenêtre. | On annonce l'action avant le clic. |
| Pied de page | Les lettres de « RHDP » montent depuis le bas ; le H orange arrive en dernier. | Le logotype signe la page. |
| Boutons | Enfoncement à l'échelle 0,97. Au survol, le point grossit. | Le site répond tout de suite à l'action. |
