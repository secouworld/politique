# Politique — chronologie documentée des dirigeants

Bibliothèque consultable des chefs d’État et dirigeants par pays, fonction et période. Le projet sépare le titre institutionnel réellement porté, les dates de mandat, les sources et le niveau de précision.

## État du corpus

La première amorce porte sur la France et reprend les 25 personnes affichées par la page officielle de l’Élysée consacrée aux présidents de la République. Les périodes de cette page sont affichées à l’année près; elles ne constituent pas des dates exactes de début et de fin de mandat. Le jeu de données les marque donc explicitement `year_only` et conserve le libellé de la source.

Ce corpus n’est pas exhaustif depuis la formation historique de la France. Il ne couvre pas encore les dirigeants portant un autre titre, les présidences intérimaires, les périodes de transition, ni les régimes dont la continuité juridique est contestée. Aucune date unique de « création de la France » n’est imposée dans cette première version.

## Utilisation

Ouvrir `index.html` depuis un serveur HTTP local ou GitHub Pages. Pour un serveur local avec Python :

```powershell
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000/sources-ouvertes/16-politique/` si le serveur est lancé depuis le dossier parent, ou `http://localhost:8000/` s’il est lancé dans ce répertoire.

La page utilise uniquement les fichiers JSON et JavaScript du dépôt; aucune dépendance CDN n’est requise.

## Fichiers

- `data/leaders.json` : personnes et périodes transcrites, avec précision, statut et sources.
- `docs/METHODOLOGIE.md` : règles de sélection et limites de couverture.
- `docs/SCHEMA.md` : modèle de données et conventions de date.
- `assets/app.js` et `assets/style.css` : interface de consultation statique.

Les dates manquantes ne doivent pas être déduites d’une année approximative. Les ajouts doivent citer des sources officielles ou d’archives et, lorsque c’est possible, une source historique indépendante de référence.

## Licence

MIT — voir `LICENSE`.
