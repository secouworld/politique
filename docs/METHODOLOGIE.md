# Méthodologie et limites

## Principe

La chronologie distingue :

1. l’entité politique et la question de sa continuité ou de sa formation;
2. le titre institutionnel réellement employé;
3. l’occupation de la fonction et les dates du mandat;
4. les dates auxquelles les sources établissent ces faits.

Un chef de gouvernement, un régent, un président intérimaire ou un chef d’un régime de fait n’est pas automatiquement enregistré comme « président ». Le titre est transcrit tel que la source historique ou juridique l’établit.

## Première tranche : France

Le fichier `data/leaders.json` reprend les 25 noms de la page officielle de l’Élysée « Les présidents de la République depuis 1848 ». Les intervalles publiés par cette page sont des années, pas des dates de jour et de mois. Ils sont donc conservés sous forme de libellés (`periodLabel`) avec `datePrecision: "year_only"`; les champs de dates exactes restent nuls.

La page de l’Élysée présente Louis-Napoléon Bonaparte avec le libellé « 1848 - 1851 ». Ce libellé est conservé comme transcription de la source, mais sa chronologie précise doit être recoupée avant de fixer la fin de mandat. Il ne faut pas le transformer silencieusement en une date exacte.

La page officielle de l’Élysée présente Emmanuel Macron comme titulaire du mandat en cours et donne des dates d’investiture pour ses deux mandats. Une date de cérémonie ne suffit pas, à elle seule, à établir une date juridique exacte de début ou de fin de mandat; ces éléments restent séparés dans les sources et à vérifier.

## Limites de couverture

- La page de l’Élysée ne constitue pas un inventaire de tous les dirigeants ayant exercé l’autorité en France.
- Les présidences intérimaires, les régimes provisoires et les transitions de 1940 à 1947 ne sont pas encore enregistrés.
- Les dirigeants antérieurs à la première présidence de 1848 et les détenteurs d’autres titres ne sont pas couverts par cette tranche.
- Aucune date unique de fondation de la France n’est retenue ici. La continuité historique et juridique devra être documentée séparément avant d’affirmer une couverture « depuis la création du pays ».
- Les plages annuelles sont des données de repérage issues d’une source officielle, et non une validation de dates de mandat au jour près.

## Ajout et vérification

Pour chaque nouvel enregistrement, fournir une URL officielle ou d’archives qui soutient le titre et les dates, puis une source indépendante de référence lorsque disponible. Ajouter les dates exactes seulement si les sources les établissent; sinon utiliser une précision plus faible et décrire la lacune dans `notes`.

