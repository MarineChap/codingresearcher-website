---
title: "L'accessibilité, ça se pense dès le début d'un projet | CodingResearcher"
description: "Comment je me suis retrouvée à explorer l'accessibilité, et pourquoi elle fait maintenant partie de mes premières questions quand un projet commence."
url: "https://codingresearcher.com/fr/blog/penser-l-accessibilite-des-le-debut.html"
lang: "fr"
---

[Blog](https://codingresearcher.com/fr/blog.html) · Accessibilité · 29 décembre 2026 · 4 min de lecture

# L'accessibilité, ça se pense dès le début d'un projet

Je n'avais pas prévu d'explorer ce sujet. Aujourd'hui, je pense qu'il a sa place dans tout nouveau projet, dès le premier jour.

Je ne suis pas partie de l'accessibilité. Je suis partie de [DysAdapt](https://dysadapt.com/), une application qui adapte les fiches scolaires pour les enfants dyslexiques, dyspraxiques ou avec un TDAH. En la développant, je me suis retrouvée à explorer une question que je n'avais jamais vraiment creusée : qui peut réellement se servir de ce que je construis ?

On pourrait croire qu'un outil fait pour ces enfants est accessible par nature. Ce n'est pas le cas. Une fiche peut être très bien adaptée et laisser un enfant dyspraxique bloqué, simplement parce que l'exercice ne marche qu'en faisant glisser des étiquettes à la souris.

## De fil en aiguille

J'ai commencé seule, avec le RGAA, le référentiel français d'accessibilité : 106 critères. Dit comme ça, ça ne fait pas rêver. Puis je suis tombée sur [A11y Quest](https://rgaa-checker.com/a11y-quest), un petit jeu où l'on affronte neuf obstacles que certaines personnes rencontrent tous les jours sur le web. Cinq minutes en disent plus qu'un long discours, et j'ai adoré.

J'ai continué avec un cours, *Accessibility for EdTech Developers*, d'InnovateEDU. Et je me suis mise à regarder autrement les sites autour de moi, à commencer par le mien.

## Ce qui a changé mon regard

La première surprise est venue en écoutant DysAdapt avec un lecteur d'écran, le logiciel qui lit l'écran à voix haute aux personnes qui ne le voient pas. J'ai tapé un mauvais mot de passe :

### À l'écran

Un message d'erreur apparaît dans le formulaire.

### Dans le casque

Rien. On attend, sans savoir pourquoi on n'est pas connecté.

La page avait l'air parfaitement normale. Je n'aurais jamais trouvé le problème en la regardant.

La deuxième surprise, c'est ce site. Je l'avais relu en septembre et je le croyais en bon état. L'audit complet a trouvé **18 critères en défaut** : des titres qui n'en avaient que l'apparence, une page qui défilait de côté sur téléphone, des descriptions d'images bien trop longues.

Il n'y avait là aucune mauvaise volonté. Ce sont juste des questions qu'on ne pense pas à se poser au départ.

## L'exemple des mairies

C'est en pensant aux mairies que j'ai mesuré l'enjeu. Inscrire un enfant à la cantine, prendre rendez-vous pour une carte d'identité, trouver les horaires d'ouverture : tout cela passe de plus en plus par leur site. Quand une boutique en ligne est inutilisable, on en choisit une autre. On ne change pas de mairie.

Les sites publics doivent d'ailleurs respecter le RGAA et afficher leur niveau de conformité dès la page d'accueil. Mais une petite commune n'a pas forcément quelqu'un pour suivre le sujet, et son site est souvent confié à un prestataire. Si l'accessibilité n'est pas écrite dans la commande, elle risque fort d'être oubliée.

L'[Arcom](https://www.arcom.fr/nous-connaitre/nos-missions/garantir-le-pluralisme-et-la-cohesion-sociale/les-droits-des-personnes-handicapees/accessibilite-des-sites-et-des-services-numeriques), qui contrôle ces obligations, le dit clairement : les nouveaux services doivent être « conçus dès l'origine en intégrant l'accessibilité numérique ».

## Après coup, c'est plus difficile

C'est ce que je retiens de tout ça. La plupart de ces défauts n'auraient presque rien coûté si quelqu'un avait posé la question le premier jour.

Une couleur assez contrastée, choisie au départ, est bonne sur toutes les pages. Un exercice pensé pour marcher sans glisser n'a pas besoin d'être repensé. Plus tard, il faut revenir sur tout ce qui existe déjà. Dans DysAdapt, les nouvelles fiches PDF contiennent maintenant la structure dont un lecteur d'écran a besoin, mais pas les anciennes : il faut les générer de nouveau.

Cela me rappelle un sujet que je connais bien dans les labos : la reproductibilité. Facile à prévoir au début, pénible à ajouter la semaine avant la publication.

## Les questions que je pose maintenant au premier jour

- Peut-on tout faire au clavier, sans souris ?
- Que dit la page à une personne qui ne la voit pas ?
- Une information passe-t-elle seulement par la couleur ?
- Est-ce encore lisible en agrandissant, ou sur un petit téléphone ?
- Les mots sont-ils simples, et les consignes courtes ?
- Qui va l'essayer, parmi les personnes concernées ?

Aucune ne demande de faire appel à un expert. Il faut seulement qu'elles soient sur la table quand le projet démarre, à côté du budget, du délai et du choix des technologies.

Et cela ne concerne pas que les services publics. Dans un labo, c'est une figure en rouge et vert qu'un collègue daltonien ne peut pas lire, une interface d'expérience qui ne marche qu'à la souris, ou un questionnaire en ligne qui écarte une partie des participants sans que personne s'en aperçoive.

## Et maintenant ?

Je continue d'apprendre. Je suis autodidacte sur le RGAA, et un assistant IA m'aide pour les mesures et les essais au lecteur d'écran. Il se trompe parfois, alors je vérifie chaque constat.

Mais ce travail me plaît, et il est proche de ce que j'ai toujours fait : faire marcher un logiciel pour d'autres personnes que celle qui l'a écrit. Je le propose donc à toute personne qui a un site, qu'il soit tout neuf ou qu'il ait dix ans : [voir l'audit d'accessibilité](https://codingresearcher.com/fr/audit-accessibilite.html).

[← Tous les articles](https://codingresearcher.com/fr/blog.html)

## Votre site est-il utilisable par tout le monde ?

Envoyez-moi son adresse. Le premier regard est gratuit.

[M'écrire](mailto:marine@codingresearcher.com?subject=Accessibilit%C3%A9%20-%20premier%20regard)

marine@codingresearcher.com
