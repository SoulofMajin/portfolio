# Jeu de Berlekamp — TIPE de Simon Thomas

Sur un plateau carré, chaque interrupteur inverse toutes les ampoules d’une ligne ou d’une colonne. Pour un plateau donné, combien d’ampoules restent allumées si l’on joue au mieux ? Quel plateau initial rend ce minimum le plus élevé ?

[Consulter les 25 diapositives du TIPE](presentation.pdf)

## Du plateau aux codes correcteurs

Une case vaut 1 si son ampoule est allumée et 0 sinon. Une action inverse les bits concernés. Deux actions identiques s’annulent. Les combinaisons de lignes et de colonnes forment un code linéaire binaire.

La distance de Hamming entre un plateau et une combinaison d’interrupteurs compte les ampoules encore allumées après cette combinaison. Le minimum pour un plateau est donc sa distance au code. Le maximum de ces minima sur tous les plateaux est le rayon de recouvrement.

## Reproduire l’exemple

Avec OCaml 5.3, dans ce dossier, lancer les commandes suivantes.

```sh
ocamlc -c berlekamp.ml
ocamlc -o demo rdr.ml
./demo
```

Le programme affiche deux lignes, chacune égale à **2**. La première correspond au minimum pour le plateau suivant. La seconde donne le pire minimum parmi tous les plateaux 3 × 3.

```text
1 0 0
0 1 0
0 0 0
```

Pour vérifier les résultats sans utiliser le programme OCaml, exécuter `python3 verification.py`. Ce contrôle indépendant énumère 512 plateaux et 64 réglages des six interrupteurs par plateau.

## Fichiers et limites

- [berlekamp.ml](berlekamp.ml) regroupe les opérations sur les grilles, une réduction gloutonne et un export MetaPost. La réduction locale ne garantit pas le minimum global.
- [rdr.ml](rdr.ml) contient les calculs de distance, le parcours en largeur et la démonstration. La matrice d’adjacence dense occupe un espace proportionnel à 2^(2n²) pour un côté n. Garder n = 3 pour la démonstration.
- [verification.py](verification.py) est un test ajouté lors de la mise en ligne. Il couvre aussi le damier de la diapositive 23.

Les sources OCaml proviennent du TIPE. Les annexes de code sont disponibles sous forme de fichiers sources plutôt qu’en double dans le diaporama.
