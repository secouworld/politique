# Télécharger et réutiliser les résultats

Le bouton **Télécharger les résultats (CSV)** exporte les lignes visibles après application des filtres de pays, texte et période. Il est désactivé si aucun résultat ne correspond. Ce fichier n’est pas un export complet des fichiers de données : les deux corpus restent partiels.

Le CSV UTF-8 comprend le pays, le titulaire, le titre attesté, la période telle que publiée, la précision, le statut et les URL des sources. Les périodes données à l’année près restent signalées « Année seulement »; l’export ne les transforme pas en dates exactes. Les liens permettent de revenir aux documents de référence.

## Utilisation

1. Ouvrir la chronologie depuis un serveur HTTP local ou GitHub Pages.
2. Sélectionner éventuellement un pays, un nom ou une fonction, et une plage d’années.
3. Vérifier le nombre de résultats affichés.
4. Télécharger le CSV et conserver les URL de source avec les données.
5. Si le fichier est ouvert dans un tableur, vérifier les valeurs et les accents avant tout nouvel enregistrement.

Les cellules textuelles sont échappées pour le format CSV; les valeurs susceptibles d’être interprétées comme une formule de tableur sont préfixées pour réduire ce risque. Cela ne remplace pas une vérification avant import dans un logiciel tiers.

## Licence et limites

Le code du projet est sous licence MIT. La réutilisation de chaque corpus suit les conditions de ses sources : le corpus GOV.UK mentionne l’Open Government Licence v3.0; la transcription de la page de l’Élysée conserve sa provenance. L’export ne change pas les conditions de réutilisation des sources. Voir [`METHODOLOGIE.md`](METHODOLOGIE.md) et les métadonnées des fichiers JSON avant redistribution.
