# Lin Sil Die Dar — Outil de pratique personnel

Page web statique pour pratiquer et mémoriser la forme **Lin Sil Die Dar** (*Total Attack Theory*), une technique à la fois : défilement avec compte à rebours, annonce vocale, répétitions, quiz et vue d'ensemble. Fonctionne sur ordinateur et sur téléphone.

## ⚠️ Avertissement

- **Usage strictement personnel et éducatif.** Ce dépôt est un aide-mémoire créé par un élève pour sa propre pratique. Il n'a aucun but commercial et n'est pas affilié à une école, une fédération ou un instructeur.
- **Ne remplace pas un enseignement.** Les arts martiaux s'apprennent auprès d'un instructeur qualifié. Les noms, descriptions et regroupements présentés ici peuvent contenir des erreurs ; en cas de doute, la version de ton instructeur fait foi.
- **Contenu de tiers.** L'affiche `lsdd/LinSilDieDar.jpg` (photos et noms des techniques) appartient à ses ayants droit respectifs (Fang Shen Do Kung Fu). Elle est incluse uniquement comme support d'étude personnel et **n'est pas couverte par la licence de ce dépôt**. Si vous êtes ayant droit et souhaitez son retrait, ouvrez une *issue* : elle sera retirée sans délai.
- **Pratique à vos risques.** L'auteur décline toute responsabilité en cas de blessure liée à la pratique.

## Accès

La racine du site affiche une page de mot de passe. C'est un **simple obscurcissement, pas une sécurité** : le mot de passe correspond au nom du dossier qui contient l'application. Pour le changer, renommer ce dossier.

## Structure

```
index.html            Page d'accès (mot de passe)
lsdd/index.html       Application de pratique
lsdd/LinSilDieDar.jpg Affiche source (contenu de tiers, voir avertissement)
robots.txt            Demande aux moteurs de recherche de ne pas indexer le site
```

## Lancer en local

```sh
python3 -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

## Publication (GitHub Pages)

*Settings → Pages → Source : Deploy from a branch* → branche `main`, dossier `/ (root)`.

## Licence

Code : voir [`LICENSE`](LICENSE) — usage personnel, éducatif et non commercial uniquement. L'affiche et les photos en sont exclues.
