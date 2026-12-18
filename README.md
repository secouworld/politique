# Politique — chronologie documentée des dirigeants

Bibliothèque consultable des chefs d’État et dirigeants par pays, fonction et période. Le projet sépare le titre institutionnel réellement porté, les dates de mandat, les sources et le niveau de précision. La page permet de filtrer par pays, nom/fonction et période.

## État du corpus

Deux corpus nationaux partiels sont actuellement proposés :

- **France** : 25 personnes affichées dans la liste officielle des présidents de la République de l’Élysée.
- **Royaume-Uni** : 80 périodes annuelles concernant 58 personnes dans l’index officiel GOV.UK des anciens Premiers ministres; plusieurs mandats d’une même personne restent distincts.

Les périodes officielles sont souvent indiquées à l’année près; elles ne constituent pas des dates exactes de début et de fin de mandat. Ces données gardent explicitement cette précision. Les deux corpus sont partiels, ne couvrent pas tous les pays ni toutes les fonctions dirigeantes et ne doivent pas être présentés comme une chronologie mondiale exhaustive « depuis la création de chaque pays ».

L’index GOV.UK est réutilisé sous Open Government Licence v3.0. Attribution : « Contains public sector information licensed under the Open Government Licence v3.0. »

## Utilisation

Ouvrir `index.html` depuis un serveur HTTP local ou GitHub Pages. Pour un serveur local avec Python :

```powershell
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000/sources-ouvertes/16-politique/` si le serveur est lancé depuis le dossier parent, ou `http://localhost:8000/` s’il est lancé dans ce répertoire.

La page utilise uniquement les fichiers JSON et JavaScript du dépôt; aucune dépendance CDN n’est requise. Les résultats visibles peuvent être téléchargés en CSV avec les filtres, sources et niveaux de précision courants.

## Fichiers

- `data/leaders.json` : personnes et périodes transcrites, avec précision, statut et sources.
- `data/uk-prime-ministers.json` : périodes de Premiers ministres transcrites de GOV.UK, avec limites et licence.
- `scripts/import_uk_prime_ministers.py` : import reproductible de la liste GOV.UK; échoue sans modifier le fichier si la source ne peut être interprétée.
- `docs/METHODOLOGIE.md` : règles de sélection et limites de couverture.
- `docs/SCHEMA.md` : modèle de données et conventions de date.
- `docs/EXPORT-CSV.md` : contenu, portée et précautions du téléchargement CSV.
- `assets/app.js` et `assets/style.css` : interface de consultation statique.

Les dates manquantes ne doivent pas être déduites d’une année approximative. Les ajouts doivent citer des sources officielles ou d’archives et, lorsque c’est possible, une source historique indépendante de référence.

## Licence

MIT — voir `LICENSE`.
