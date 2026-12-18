# Guide de traduction (français)

Ce dossier contient la traduction française des pages de `src/content/docs/`. Chaque page garde le même nom de fichier.
L'anglais reste la langue de référence : on traduit, on ne réécrit pas.

## Règles

- **Mêmes titres, même ordre.** Chaque `##`, `###`, etc. de la page anglaise a exactement un titre traduit, au même
  niveau et à la même place. N'en ajoutez pas, n'en supprimez pas : les ancres françaises reprennent celles de la page
  anglaise dans cet ordre (`/fr/docs/routing#named-routes` = `/docs/routing#named-routes`).
- **Liens internes :** `/docs/<slug>` devient `/fr/docs/<slug>`, avec la même ancre anglaise (`/fr/docs/middleware#static-files`).
  Les liens externes ne changent pas.
- **Frontmatter :** traduire `title` et `description`.
- **Code :** le code reste identique (noms, chaînes, sorties de commandes, noms de fichiers des blocs `title="..."`).
  On peut traduire les commentaires (`// ...`, `# ...`, `{{-- --}}`) s'ils expliquent quelque chose au lecteur,
  sans toucher à une ligne de code. Les sorties de la CLI restent en anglais.
- **Imports MDX et composants** (`<Callout type="tip">`…) : identiques, seul le texte à l'intérieur est traduit.
- **Vouvoiement**, ton direct et sobre, comme la version anglaise. Phrases courtes.
- **Typographie :** apostrophe `’`, guillemets « … » pour citer du texte (pas pour le code), espace avant `:` `;` `?` `!`.
  Pas d'espace dans le code ni dans les noms de clés.

## Vocabulaire

| Anglais | Français |
|---|---|
| route, router | route, routeur |
| middleware | middleware (le / les middlewares) |
| controller, action | contrôleur, action |
| request, response | requête, réponse |
| view, template, layout, component, slot | vue, template, layout, composant, slot |
| model, query builder, relationship, eager loading | modèle, query builder, relation, chargement anticipé (eager loading) |
| migration, seeder, rollback, batch | migration, seeder, rollback, lot |
| session, cookie, flash message, old input | session, cookie, message flash, anciennes saisies |
| hashing, encryption, signing | hachage, chiffrement, signature |
| validation, schema, rule | validation, schéma, règle |
| deployment, build, toolchain | déploiement, build, toolchain |
| handler, block, dispatch queue | handler, block, dispatch queue |
| guard, access token | guard, jeton d’accès |
| trusted proxies | proxys de confiance |
| environment variable | variable d’environnement |
| default | par défaut |
| warning / note / tip (Callout) | inchangé dans le code, texte traduit |

Garder en anglais : les noms de classes, méthodes, options, commandes, en-têtes HTTP, et les termes Objective-C courants
(ARC, block, selector, protocol → protocole, category → catégorie).
