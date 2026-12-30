# Nouveau site codingresearcher.com

Site statique (HTML + CSS, sans outil de build), créé le 2026-09-30 à partir du travail de `../codingresearcher/` (cibles, déclencheurs, arguments, réponse à l'IA, canaux).

## Ce qui reste de l'ancien site
- Bleu pétrole `#124E66`, gris-vert `#D3D9D4`, gris ardoise `#748E92`.
- Logo en **Lobster** (comme avant) ; titres en **Newsreader** (italique d’une revue scientifique, choix B du 2026-09-30) ; texte en **Lato** ; étiquettes en **IBM Plex Mono**.
- La photo ronde à droite du titre, et le même titre d'accueil : « Start focusing on your research ».
- La phrase « Free your mind from struggle », en tête du bloc contact.
- L'offre d'un premier regard gratuit sur le code, qui s'appelait « Free codebase audit ».
- Les adresses `/marine-guyot` (page À propos) et « Use-cases ».

## Le « twist » : l'univers du labo
- **Les branches qui se rejoignent** (héros) : quatre versions du même code (`analysis_final_v2.py`, `copy_of_copy (2)`…) qui fusionnent en une version publiée. C'est le premier déclencheur d'achat que tu as cité.
- **Le tracé de signal** entre les sections, clin d'œil à l'électrophysiologie.
- **Les cas clients écrits comme un résumé d'article** : Question, Ce que j'ai construit, Résultat, Stack, Mon rôle.
- **L'encadré « Code availability »**, repris des articles scientifiques.
- **« Your AI, or mine? »** : ta réponse à « on le fera avec l'IA ».

## Pages
| Fichier | Rôle |
|---|---|
| `index.html` | Accueil : déclencheurs, réponse à l'IA, trois garanties, travaux choisis, témoignage, déroulé, contact |
| `use-cases.html` | Cas clients : EPFL, Bonin, Haesler, CNRS, Kloosterman ; spinoffs anonymisées |
| `publish-your-code.html` | Page de référencement : politiques PLOS et Nature (vérifiées le 30/09/2026), liste de 10 points, exemple de « Code availability » |
| `workshops.html` | Ateliers pour écoles doctorales, enseignement (3 ans d'Arduino en master) et talks passés, sans lien vers la vidéo EuroPython |
| `marine-guyot.html` | À propos : parcours, open source, publication, usage de l'IA |
| `open-ephys-plugins.html` | Page de référencement : développement de plugins Open Ephys (niche où tu as de vraies références) |
| `accessibility-audit.html` | Offre d'audit d'accessibilité, pour toute personne qui a un site. Volontairement hors du menu : liens dans l'accueil, le bas de page, le plan du site et l'article du blog |
| `blog/`, `fr/blog/` | Blog : l'article sur l'accessibilité (29/12/2026) et les 4 articles de l'ancien site (textes d'origine en anglais, traduction française) et leurs index (`blog/index.html`, `fr/blog.html`) |
| `_outils/construire_blog.py` | Génère les pages du blog. Pour ajouter un article : une entrée dans `ARTICLES`, et une dans `ARTICLES_FR` (`articles_fr.py`), puis `python3 _outils/construire_blog.py`. Une clé `contact` remplace le bloc contact de bas de page. Hors du dépôt, jamais en ligne |
| `site-map.html`, `fr/plan-du-site.html` | Plan du site, créé par `_outils/construire_blog.py` : pour ajouter une page, compléter la liste dans la fonction `plan()` |
| `contact.html`, `legal-notice.html`, `terms.html`, `privacy.html` et `fr/contact.html`, `fr/mentions-legales.html`, `fr/conditions.html`, `fr/confidentialite.html` | Créées par `_outils/construire_legal.py` (à relancer si la section contact de l'accueil change). `/about.html` redirige vers `marine-guyot.html` (`.htaccess`) |
| `assets/webmcp.js` | Outils en lecture seule pour les assistants IA du navigateur (WebMCP, expérimental), chargé sur les deux accueils |
| `robots.txt`, `sitemap.xml` | Référencement |
| `.htaccess`, `404.html` | Redirections, HTTPS, page d'erreur (hébergement Hostinger) |

Langues : **anglais** (racine du site) et **français** (dossier `fr/`), ajouté le 2026-09-30.

| Anglais | Français |
|---|---|
| `index.html` | `fr/index.html` |
| `use-cases.html` | `fr/cas-clients.html` |
| `publish-your-code.html` | `fr/publier-son-code.html` |
| `open-ephys-plugins.html` | `fr/plugins-open-ephys.html` |
| `workshops.html` | `fr/ateliers.html` |
| `accessibility-audit.html` | `fr/audit-accessibilite.html` |
| `marine-guyot.html` | `fr/marine-guyot.html` |
| `site-map.html` | `fr/plan-du-site.html` |

Chaque page renvoie vers sa traduction (bouton EN / FR dans le menu, balises `hreflang`, `sitemap.xml` avec les deux langues). Le témoignage reste en anglais dans la version française, avec la mention « en anglais », puisque c'est la citation d'origine. Si tu modifies une page, pense à modifier sa traduction.

## Voir le site en local
```bash
cd ~/Documents/codingresearcher/codingresearcher_site
python3 -m http.server 8731
```
Puis ouvrir http://127.0.0.1:8731

## À vérifier avant de publier
Décisions de Marine (2026-09-30) :
- **Témoignage** : une seule phrase de la lettre, attribuée à « PI of a research lab at EPFL », lettre complète **sur demande** (lien email). Le nom de Bart Deplancke n'apparaît plus.
- **CNRS** : la phrase « the lab decided to open a PhD position » est **retirée** (rien ne garantit qu'elle soit vraie). Le résultat est formulé prudemment.
- **Dépôts Haesler** : liens conservés.
- **Hébergement** : passage en **hébergement web Hostinger**.

Reste à vérifier :
1. **Clients nommés** dans les cas clients (labo Deplancke, Bonin, Haesler, Hochmann, Kloosterman) : `experiments.md` les dit citables ; accord explicite recommandé.
2. **Spinoffs** : décrites sans nom ; « sensor data validation for a medtech startup » correspond à Braave.
3. **Témoignage de Paoline Coulson** (labo Haesler) : ajouté mot pour mot, avec son nom, sur l'accueil, le cas Haesler et la page Open Ephys (2026-09-30).
4. **Publication STAR Protocols** : ajouter le lien DOI.
5. **Dropboxdrivefs** : toujours mainteneuse principale ?
6. **« Volunteer firefighter »** : à garder ou retirer.
7. **CV** : ajouter le nouveau (`career-ops/output/cv-marine-guyot-freelance-rse.pdf`) si tu veux.
8. **Formulaire** : pour l'instant un lien email ; un formulaire peut s'ajouter plus tard.

## Mettre en ligne
Pousser la branche `main` sur GitHub (`MarineChap/codingresearcher-website`) met le site à jour chez Hostinger en quelques secondes (constaté le 2026-12-29). Il n'y a plus de fichiers à déposer à la main.

1. Travailler sur une branche, pour relire avant de publier : `git switch -c ma-modification`.
2. Regarder le résultat en local (voir plus haut), puis commiter.
3. Publier : `git switch main`, `git merge ma-modification`, `git push`.
4. Vérifier en ligne les pages modifiées.

À savoir :
- **`_outils/` n'est pas dans le dépôt** (`.gitignore`) : les scripts du blog, des robots et d'IndexNow n'existent que sur ton ordinateur, pense à les sauvegarder.
- **`tmc-29ae5f7f/`** est une application à part, protégée par mot de passe. Sa configuration et les images envoyées restent sur le serveur, hors du dépôt.
- **Ce `README.md`** arrive aussi sur le serveur, mais `.htaccess` le bloque (erreur 404).

Le fichier `.htaccess` gère : HTTPS et domaine sans « www », redirection des anciennes adresses Zyro (`/portfolio`, `/marine-guyot`), adresses sans « .html », page 404, cache des images et du CSS.

## Référencement (SEO) — fait le 2026-09-30

**Sur les pages**
- Titres de 55 à 63 caractères et descriptions de 136 à 162 caractères, avec les mots-clés : « research software engineer », « research code », « publishing your research code », « Open Ephys plugin », « workshops for PhD students ».
- Un seul H1 par page, avec mots-clés. Sur l'accueil, un petit surtitre « Freelance research software engineer for labs & spinoffs » au-dessus de « Start focusing on your research » : le design ne change pas, mais Google lit les mots-clés.
- Adresse canonique sur chaque page, balises Open Graph et Twitter pour les partages LinkedIn et Bluesky.
- Données structurées (JSON-LD) : `ProfessionalService` sur l'accueil, `Person` sur À propos, `Article` sur Publishing your code, `Service` sur Workshops et Open Ephys, fil d'Ariane sur les sous-pages.
- Maillage interne : liens entre les cas clients, la page Open Ephys et la page Publishing. Le pied de page ne garde que les liens absents du menu (contact, pages légales, plan du site, LinkedIn, GitHub) et À propos.
- Textes alternatifs des images, photo de l'accueil chargée en priorité, `sitemap.xml` (40 pages) et `robots.txt`.

**Pages pensées pour être trouvées**
- `publish-your-code.html` répond à ce que cherche un chercheur au moment de publier (politiques PLOS et Nature, liste de vérification, déclaration « Code availability »).
- `open-ephys-plugins.html` vise une niche précise où la concurrence est faible et où tu as des preuves (plugin Haesler, falcon-output, spike sorting).

## Faire indexer dans Google
1. Vérifier que `https://codingresearcher.com/sitemap.xml` s'affiche.
2. **Google Search Console** : ajouter une propriété de type **Domaine** `codingresearcher.com`, et la valider avec l'enregistrement **TXT** que Google fournit, à ajouter dans la zone DNS de Hostinger (hPanel).
3. Menu **Sitemaps** : soumettre `sitemap.xml`.
4. Menu **Inspection de l'URL** : coller chaque adresse et cliquer sur **Demander une indexation**, en commençant par l'accueil, puis Publishing your code, Open Ephys plugins, Use-cases, et leurs versions françaises (`/fr/`, `/fr/publier-son-code.html`…).
5. Après quelques jours, regarder le rapport **Pages** pour voir ce qui est indexé.
6. Même chose, si tu veux, dans **Bing Webmaster Tools** (il peut importer la configuration de Search Console).

## Robots et assistants IA — fait le 2026-12-29
Même méthode que pour DysAdapt.

- **`robots.txt`** : tout est ouvert. `Content-Signal` dit oui à la recherche et aux réponses des assistants, non à l'entraînement des modèles.
- **`llms.txt`** : présentation du site et liste des pages pour les assistants IA.
- **Pages en markdown** : un robot qui demande `Accept: text/markdown` reçoit le texte de la page sans mise en forme, à la même adresse. Les fichiers sont dans `_markdown/`, qui n'est pas accessible directement.
- **Données structurées** : la même identité (`@id`) pour toi, CodingResearcher et le site sur toutes les pages, et `FAQPage` sur les deux pages d'audit.
- **IndexNow** : prévient Bing et d'autres moteurs, mais pas Google, qu'une page a changé. La clé, publique, est dans `e2ce3b1141a20ea72aa4b925b452767f.txt` : ne pas supprimer ce fichier.

Après chaque modification de page :
1. Changer sa date dans `sitemap.xml`.
2. Lancer `python3 _outils/construire_robots.py` (après `construire_blog.py` si le blog a changé), puis commiter.
3. Une fois le site en ligne, prévenir Bing : `node _outils/indexnow.mjs --since AAAA-MM-JJ` affiche la liste, et `--send` en plus l'envoie.

## Ce qui aide le référencement hors du site
- Mettre `https://codingresearcher.com` en lien sur ton profil **GitHub** (déjà le cas), **LinkedIn** (section Coordonnées et À la une) et **Bluesky**.
- Les pages de conférence qui renvoient déjà vers ton site (EuroPython 2025, VIB) sont de bons liens entrants : garde-les.
- Dans le **README** des dépôts que tu maintiens ou auxquels tu contribues, un lien vers le site quand c'est pertinent.
- Partager la page « Publishing your code » quand l'occasion se présente (réseaux RSE, LinkedIn).

## Pistes non faites (à décider)
- **Nouvelles pages ciblées**, une par problème réel : « reproducible research code », « refactoring legacy lab code », « from AI prototype to research code ».
- **Formulaire de contact** et mesure d'audience respectueuse de la vie privée (Plausible, Matomo), pour voir quelles pages attirent.


## Accessibilité — audit RGAA du 2026-12-29

Rapport du site corrigé : `~/Documents/audit-codingresearcher/`. Aucun défaut connu ne reste. Ce qui a été corrigé :
- **`fr/blog.html` était vide** : `construire_blog.py` vidait le fichier avant de le relire.
- **Images du blog** : description courte, puis texte à déplier sous l'image. Pour une nouvelle image, ajouter une ligne dans `COURT` (`construire_blog.py`).
- **Titres et listes** : rubriques des cas clients en `h3` ; étapes, menu et bas de page en listes.
- **Contrastes** : numéros des étapes et branche corail du dessin.
- **Petit écran** : les longs chemins de fichiers passent à la ligne, le tableau des revues défile seul.
- **Aussi** : nom du lien FR / EN, en-têtes du tableau, expressions anglaises signalées, lien d'évitement sur la page 404, plan du site.

**À chaque modification de `assets/style.css`**, changer la date dans `style.css?v=20261229` (toutes les pages, et `CSS` dans `construire_blog.py`) : le fichier reste un mois dans le cache des visiteurs.

Reste à faire à la main : un essai avec NVDA ou VoiceOver.

## Accessibilité — revue du 2026-09-30

**Vérifié et corrigé**
- **Contrastes** (norme WCAG AA, 4,5:1 pour le texte) : tous les couples texte / fond passent, du plus faible (liens de navigation bleu clair sur bleu pétrole, 4,7:1) au plus fort (texte courant, 15,4:1).
- **Contour de focus au clavier** : l'ambre ne contrastait pas assez sur les fonds clairs (2:1). Il est maintenant bleu foncé sur fond clair et ambre sur fond bleu, au-dessus de 3:1 partout.
- **Titres** : un seul H1 par page, sans saut de niveau. Les titres des cas clients sont passés de H3 à H2.
- **Images** : la photo a un texte alternatif, le dessin des branches a un titre lu par les lecteurs d'écran, les tracés décoratifs sont masqués, et le grand guillemet des témoignages n'est plus lu.
- **Images du blog** : chaque image a un texte alternatif détaillé (les bulles de la BD d'Anna sont retranscrites) **et** une légende visible sous l'image (ajoutée le 2026-09-30).
- **Langues** : `lang` sur chaque page ; les citations et titres de conférences en anglais sont marqués `lang="en"` dans la version française ; le bouton de langue est annoncé « English version » / « Version française ».
- **Navigation** : lien d'évitement « Aller au contenu », page courante signalée, zones cliquables du menu agrandies, tableau avec en-têtes de colonnes.
- **Mouvement** : l'animation d'accueil ne se joue pas si l'utilisateur a demandé moins d'animations, et le dessin reste visible si elle ne se lance pas.
- **Lisibilité** : titres passés de Lobster (écriture manuscrite serrée) à Newsreader, lignes de texte limitées à environ 64 caractères, interligne 1,7.

**Reste à faire à la main**
- Parcourir le site **au clavier seul** (Tab, Entrée) et avec un **lecteur d'écran** (NVDA sous Windows, VoiceOver sur Mac ou iPhone).
- Une **déclaration d'accessibilité** n'est, à ma connaissance, pas obligatoire pour une entreprise individuelle de services (le RGAA vise surtout le secteur public et les grandes entreprises, et l'Acte européen sur l'accessibilité exclut les microentreprises de services), mais une courte page reste un signal positif.

## Blog repris de l'ancien site (2026-09-30)
| Ancienne adresse | Nouvelle page |
|---|---|
| `/the-story-of-how-software-are-created-in-a-lab` | `blog/how-lab-software-is-born.html` |
| `/how-to-create-a-good-documentation-for-your-lab-` | `blog/lab-documentation.html` |
| `/setup-a-closed-loop-experiment` | `blog/closed-loop-experiments.html` |
| `/experimentalsoftproject` | `blog/behive-behavior-control.html` |

- Les anciennes adresses redirigent vers les nouvelles (`.htaccess`), pour garder les liens et le référencement.
- **Textes conservés tels quels.** Seuls ajouts : des intertitres dans les articles sur la documentation et la boucle fermée (« Who reads it », « What to write »…), et deux paragraphes remis dans un ordre logique dans l'article sur la boucle fermée.
- **Images** : les schémas et captures d'origine sont repris, redimensionnés, avec un texte alternatif (les bulles de la bande dessinée d'Anna sont retranscrites). Les photos d'illustration Unsplash de l'article sur la documentation ne sont pas reprises.
- **Traduits en français** (2026-09-30) dans `fr/blog/` : `comment-nait-un-logiciel-de-labo`, `documentation-de-labo`, `experiences-en-boucle-fermee`, `behive-controle-du-comportement`. Les images restent en anglais ; leurs textes alternatifs et légendes sont en français. Chaque article renvoie vers sa version dans l'autre langue (bouton EN / FR, `hreflang`).
- Textes français dans `_outils/articles_fr.py`, textes anglais dans `_outils/construire_blog.py` : modifier là, puis relancer le script.
- `_outils/` n'est pas dans le dépôt et ne doit pas être mis en ligne.
