# Modèle de données

Le corpus est un tableau JSON. Les dates exactes sont des chaînes ISO `YYYY-MM-DD` uniquement lorsqu’elles sont établies par une source; sinon elles restent `null`. Les plages approximatives sont gardées dans `periodLabel` et leur précision est signalée.

| Champ | Type | Règle |
|---|---|---|
| `id` | chaîne | Identifiant stable de l’enregistrement |
| `country` | chaîne | Nom usuel de l’entité concernée; peut être hérité de `metadata.country` |
| `countryCode` | chaîne | Code ISO 3166-1 alpha-2 lorsqu’applicable; peut être hérité des métadonnées |
| `person` | chaîne | Nom du titulaire tel que transcrit |
| `officeTitle` | chaîne | Titre exact attesté, sans normaliser un autre rôle en « président » |
| `periodLabel` | chaîne | Libellé de période fourni par la source |
| `startDate` | chaîne ISO ou `null` | Début exact établi par source |
| `startYear` | entier ou absent | Année de repérage pour filtrage; ne prouve pas une date exacte |
| `startDatePrecision` | chaîne optionnelle | Précision du début lorsqu’une date exacte ou partielle est disponible |
| `endDate` | chaîne ISO ou `null` | Fin exacte établie par source; `null` pour mandat en cours ou date inconnue |
| `endYear` | entier ou absent | Année de repérage pour filtrage; ne prouve pas une date exacte |
| `endDatePrecision` | chaîne optionnelle | Précision de la fin lorsqu’une date exacte ou partielle est disponible |
| `datePrecision` | chaîne | Précision du libellé de période : `day`, `month`, `year_only`, ou `unknown` |
| `status` | chaîne | `in_office`, `historical_year_range`, `needs_review` |
| `sources` | tableau | Sources avec rôle (`official_index`, `official_biography`, `archive`, `reference`) et URL |
| `notes` | chaîne | Incertitudes, limites ou désaccords documentés |

Un mandat renouvelé constitue un nouvel enregistrement lorsque les sources distinguent plusieurs mandats. Les périodes de vacance, d’intérim et les titres concurrents doivent être modélisés séparément avec leurs propres sources.

Chaque fichier de corpus a un objet `metadata` distinct qui contient le pays, la portée, l’URL de l’index officiel, la date de vérification, la précision, la licence de réutilisation lorsqu’elle s’applique et les limites connues. Une valeur de `countryFormation: null` indique qu’aucune date unique n’est retenue; elle ne signifie pas que l’entité n’a pas d’histoire antérieure.
