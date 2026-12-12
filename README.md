# Lin Sil Die Dar — Outil de pratique personnel

Page web statique pour pratiquer et mémoriser la forme **Lin Sil Die Dar** (*Total Attack Theory*), une technique à la fois : défilement avec compte à rebours, annonce vocale, répétitions, quiz et vue d'ensemble. Fonctionne sur ordinateur et sur téléphone.

## ⚠️ Avertissement

- **Usage strictement personnel et éducatif.** Ce dépôt est un aide-mémoire créé par un élève pour sa propre pratique. Il n'a aucun but commercial et n'est pas affilié à une école, une fédération ou un instructeur.
- **Ne remplace pas un enseignement.** Les arts martiaux s'apprennent auprès d'un instructeur qualifié. Les noms, descriptions et regroupements présentés ici peuvent contenir des erreurs ; en cas de doute, la version de ton instructeur fait foi.
- **Contenu de tiers.** L'affiche `app/LinSilDieDar.jpg` (photos et noms des techniques) appartient à ses ayants droit respectifs (Fang Shen Do Kung Fu). Elle est incluse uniquement comme support d'étude personnel et **n'est pas couverte par la licence de ce dépôt**. Si vous êtes ayant droit et souhaitez son retrait, ouvrez une *issue* : elle sera retirée sans délai.
- **Pratique à vos risques.** L'auteur décline toute responsabilité en cas de blessure liée à la pratique.

## Accès

La racine du site affiche une page de mot de passe. C'est un **simple obscurcissement, pas une sécurité** : le code et l'affiche restent lisibles dans ce dépôt public.

Fonctionnement :

- Le mot de passe est stocké dans le secret GitHub Actions `ACCESS_KEY` ; il n'apparaît ni dans le dépôt ni dans le site publié.
- Au déploiement, l'application (`app/`) est publiée dans un dossier nommé d'après le **SHA-256** du mot de passe normalisé (espaces retirés aux extrémités, minuscules, Unicode NFC).
- La page d'accès calcule la même empreinte dans le navigateur et redirige vers ce dossier s'il existe. Avec « Se souvenir de moi », seule l'empreinte est conservée (`localStorage`).

Pour changer le mot de passe : modifier le secret `ACCESS_KEY`, puis relancer le workflow (*Actions → Deploy to GitHub Pages → Run workflow*).

## Hors ligne et mises à jour

- Un *service worker* (`app/sw.js`) met la page et l'affiche en cache : après une première ouverture en ligne, l'application fonctionne sans réseau.
- Au lancement, la page est d'abord demandée au réseau (3 s maximum) pour obtenir la dernière version, sinon la version en cache est utilisée.
- Au déploiement, `__APP_VERSION__` est remplacé par le SHA court du commit. L'application compare sa version à celle publiée (au démarrage, au retour au premier plan et toutes les 15 min) et affiche « Nouvelle version disponible » le cas échéant.

## Structure

```
index.html                    Page d'accès (mot de passe)
app/index.html                Application de pratique
app/sw.js                     Service worker (hors ligne, mises à jour)
app/LinSilDieDar.jpg          Affiche source (contenu de tiers, voir avertissement)
robots.txt                    Demande aux moteurs de recherche de ne pas indexer le site
.github/workflows/pages.yml   Construction et publication sur GitHub Pages
```

## Lancer en local

```sh
python3 -m http.server 8000
```

Puis ouvrir directement l'application : <http://localhost:8000/app/> (la page d'accès ne fonctionne qu'avec le site déployé).

## Publication (GitHub Pages)

1. *Settings → Secrets and variables → Actions → New repository secret* : nom `ACCESS_KEY`, valeur = le mot de passe.
2. *Settings → Pages → Build and deployment → Source* : **GitHub Actions**.
3. Pousser sur `main` (ou lancer le workflow manuellement). Le site est publié à `https://<utilisateur>.github.io/<dépôt>/`.

## Licence

Code : voir [`LICENSE`](LICENSE) — usage personnel, éducatif et non commercial uniquement. L'affiche et les photos en sont exclues.
