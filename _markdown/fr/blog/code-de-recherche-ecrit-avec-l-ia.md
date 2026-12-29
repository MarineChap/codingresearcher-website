---
title: "Code de recherche écrit avec l'IA : du prototype au solide"
description: "L'IA fait de bons prototypes. Ce que je trouve dans le code de labo généré par IA, et cinq étapes pour le rendre solide avant de publier."
url: "https://codingresearcher.com/fr/blog/code-de-recherche-ecrit-avec-l-ia.html"
lang: "fr"
---

[Blog](https://codingresearcher.com/fr/blog.html) · Code de recherche · 29 décembre 2026 · 4 min de lecture

# Code de recherche écrit avec l'IA : du prototype au solide

L'IA fait de bons prototypes. Au moment de publier, il vous faut du solide.

J'utilise l'IA dans mon travail, je ne vais donc pas vous dire de vous en passer. Pour explorer des données, tracer une figure ou se repérer dans une bibliothèque qu'on ne connaît pas, elle fait gagner beaucoup de temps.

Mais un script qui a produit une figure une fois n'est pas encore un code sur lequel s'appuyer. C'est un prototype. Ce n'est pas un problème, tant que tout le monde le sait.

## Ce que je trouve dans ces codes

J'ai déjà repris du code généré par IA chez des clients. Trois choses reviennent :

- **Du code en double.** Le même calcul existe à plusieurs endroits. On corrige une copie, et les autres restent fausses.
- **Des tentatives abandonnées, à moitié supprimées.** Une idée n'a pas marché, on en a demandé une autre, et des morceaux de la première sont restés. Plus personne ne sait lesquels comptent.
- **Du code qui ne fait pas ce qu'on croit.** La fonction s'appelle par exemple « retirer les valeurs aberrantes », mais le seuil n'est pas celui que vous aviez en tête.

Rien de tout cela n'empêche le script de tourner. C'est pour ça qu'on ne le voit pas.

## « Ça tourne » ne veut pas dire « c'est juste »

Une [étude de 2026](https://arxiv.org/abs/2609.22049) a examiné 527 récits de chercheurs qui codent avec l'IA, pour la plupart dans des universités américaines. Plus de la moitié disent lancer le code pour le vérifier. Les tests automatisés apparaissent dans 3 % des récits, et la relecture par une autre personne dans 2 %.

La même étude montre que les moins expérimentés en programmation font plus confiance à l'IA qu'à eux-mêmes. Ce sont pourtant ceux pour qui une erreur est la plus difficile à repérer.

Une [autre étude](https://arxiv.org/abs/2502.17348) signale un risque propre à la recherche : l'IA peut proposer une modification qui fait sortir un paramètre des valeurs raisonnables, sans que le chercheur s'en aperçoive. L'article décrit alors une analyse, et le code en fait une autre.

## Cinq étapes pour passer du prototype au solide

### 1. Garder une seule version

Choisissez la version qui a produit vos résultats et mettez-la dans Git. Vous pouvez ensuite supprimer sans crainte : les anciennes versions restent dans l'historique.

### 2. Enlever avant d'ajouter

Supprimez les tentatives abandonnées. Gardez une seule fonction par calcul, et utilisez-la partout. Un code est bien plus facile à vérifier quand il est court.

### 3. Réunir les paramètres au même endroit

Seuils, filtres, fenêtres de temps, sujets exclus : rassemblez-les dans un seul fichier, puis comparez-les un par un à la partie Méthodes de votre article. Ce n'est pas passionnant, mais c'est là que l'article et le code s'éloignent l'un de l'autre.

### 4. Tester sur un cas dont on connaît la réponse

Fabriquez à la main un petit jeu de données, avec un résultat que vous savez calculer vous-même. Lancez le code dessus, et gardez cette vérification comme test automatisé. L'IA peut écrire le test, mais le résultat attendu doit venir de vous.

### 5. Le faire lancer par quelqu'un d'autre

Donnez le dépôt à un ou une collègue, sur un autre ordinateur, avec le README pour seule aide. Essayez ensuite de lui expliquer chaque fonction. Celle que vous n'arrivez pas à expliquer est la première à regarder.

## Et la confidentialité ?

Avec un assistant en ligne, ce que vous collez quitte votre ordinateur. Avant de lui envoyer des données non publiées, des informations sur des participants ou le code d'un partenaire, vérifiez ce que permettent votre établissement et vos accords.

De mon côté, je n'utilise une IA en ligne que si le client est d'accord et si c'est vraiment utile au projet. Le reste du temps, je travaille avec un modèle local, qui tourne sur ma propre machine.

## Faut-il le faire à chaque fois ?

Non. Un graphique rapide, pour voir si une idée tient, peut rester un prototype et finir à la poubelle. Ce travail vaut la peine quand :

- les résultats vont dans un article ;
- d'autres personnes du labo commencent à utiliser le code ;
- la prochaine expérience en dépend.

Si vous en êtes au premier cas, ma [check-list en 10 points pour publier son code](https://codingresearcher.com/fr/publier-son-code.html) prend la suite. Et si tous vos doctorants se posent la question, c'est aussi le sujet d'un de mes [ateliers](https://codingresearcher.com/fr/ateliers.html).

[← Tous les articles](https://codingresearcher.com/fr/blog.html)

## Votre prototype va devenir un article ?

Parlez-moi de votre code et de ce qui vous inquiète. Le premier regard est gratuit.

[M'écrire](mailto:marine@codingresearcher.com?subject=Prototype%20IA%20-%20premier%20regard)

marine@codingresearcher.com
