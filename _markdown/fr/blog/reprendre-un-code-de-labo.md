---
title: "Reprendre un code de labo quand son auteur est parti"
description: "Le doctorant ou l'ingénieur qui a écrit le code du labo est parti. Comment le reprendre pas à pas, sans casser les expériences en cours."
url: "https://codingresearcher.com/fr/blog/reprendre-un-code-de-labo.html"
lang: "fr"
---

[Blog](https://codingresearcher.com/fr/blog.html) · Code de recherche · 29 décembre 2026 · 4 min de lecture

# Reprendre un code de labo quand son auteur est parti

Le logiciel tourne encore, mais la personne qui l'a écrit n'est plus là, et personne n'ose y toucher.

Dans [l'histoire d'Anna](https://codingresearcher.com/fr/blog/comment-nait-un-logiciel-de-labo.html), je racontais comment un petit outil pratique devient le logiciel du labo. L'histoire finit souvent de la même façon : Anna part pour un autre poste, et personne ne sait comment poursuivre son travail.

J'ai travaillé sur cette situation. Dans un labo, le logiciel qui affichait les stimulus visuels avait été écrit par un ingénieur parti depuis, puis mis à jour dans l'urgence pendant des années. Il en existait deux versions, séparées depuis longtemps, et les expériences d'une dizaine d'étudiants en dépendaient. Ce projet est décrit dans mes [cas clients](https://codingresearcher.com/fr/cas-clients.html).

Voici l'ordre que je suivrais.

## D'abord, ne pas tout réécrire

C'est tentant. Le code est difficile à lire, et repartir de zéro semble plus rapide. Mais un vieux code contient des décisions que personne n'a notées : un délai ajouté pour un appareil précis, une correction pour un capteur défectueux. En repartant de zéro, on les redécouvre une par une, en pleine expérience.

## Comprendre avant de modifier

### Rassembler toutes les copies

Cherchez sur le serveur, les portables, l'ordinateur d'acquisition, les clés USB. Sauvegardez chaque copie telle quelle, puis mettez-les dans Git. C'est seulement là que vous pourrez les comparer.

### Protéger l'ordinateur où ça marche encore

Ne le mettez pas à jour tout de suite. Notez le système, les versions du langage et des bibliothèques, et les pilotes. C'est parfois le seul endroit où cette information existe.

### Interroger les utilisateurs

Que font-ils vraiment avec ? Qu'évitent-ils ? Quelles astuces se transmettent-ils ? Vous découvrirez peut-être qu'une partie du logiciel ne sert plus à personne.

### Écrire à l'auteur, si c'est possible

Préparez quelques questions précises plutôt que « comment ça marche ? ». Par exemple : quelle version a produit les figures de l'article ? Qu'est-ce qu'il ne faut surtout pas modifier ? Qu'est-ce qui restait à corriger ?

## Retrouver un résultat connu

Avant de changer quoi que ce soit, prenez d'anciennes données et essayez de retrouver un résultat connu, comme une figure publiée. Si vous y arrivez, vous avez votre référence : après chaque modification, vous vérifiez que le résultat est toujours le même.

Si vous n'y arrivez pas, mieux vaut le savoir maintenant. La version, les paramètres ou les données ne sont pas les bons, et c'est le premier problème à régler.

## Réparer par petits pas

Une modification à la fois, vérifiée avec la référence, puis donnée aux utilisateurs. Commencez par ce qui bloque les gens, pas par ce qui est laid.

Dans le labo dont je parlais, il fallait réunir les deux versions en une seule pendant que les étudiants continuaient leurs expériences. Leurs protocoles ont fonctionné tout du long, et un bug de latence a été corrigé au passage.

## Quand faut-il réécrire ?

C'est parfois le bon choix :

- le matériel ou le langage n'est plus pris en charge ;
- personne n'arrive à retrouver un résultat connu, même avec les données d'origine ;
- le labo n'a besoin que d'une petite partie de ce que fait le logiciel.

Même dans ce cas, gardez l'ancienne version en marche jusqu'à ce que la nouvelle donne les mêmes résultats.

## Si la personne n'est pas encore partie

C'est le meilleur moment pour agir. Avant la dernière semaine, demandez quatre choses :

- une seule version, dans un dépôt qui appartient au labo et non à un compte personnel ;
- une installation faite par quelqu'un d'autre, pendant que l'auteur regarde sans toucher au clavier ;
- la liste des scripts, avec la figure que chacun a produite et les données utilisées ;
- une page sur les choix qui paraissent étranges, et leurs raisons.

Pour la suite, j'ai écrit un article sur [la documentation qu'un labo peut tenir à jour](https://codingresearcher.com/fr/blog/documentation-de-labo.html).

Et désignez une personne responsable du code. Pas pour tout faire, mais pour qu'il y ait toujours quelqu'un qui sache quelle version est la bonne.

[← Tous les articles](https://codingresearcher.com/fr/blog.html)

## Vous reconnaissez votre labo ?

Parlez-moi de votre code et de ce qui coince. Le premier regard est gratuit.

[M'écrire](mailto:marine@codingresearcher.com?subject=Code%20de%20recherche%20-%20premier%20regard)

marine@codingresearcher.com
