---
title: "Skools"
order: 1
category: "Web"
description: "Une application web qui réunit les notes, les bulletins, les présences, les emplois du temps et les frais de scolarité d'une école."
tags: ["Web", "Éducation", "Gestion", "React"]
imageHeight: "h-120"
role: "Design & Développement"
platform: "Web"
year: "2026"
imageSrc: "/images/projects/skools/couverture.webp"
---

| RÔLE                   | PLATEFORME | ANNÉE |
| ---------------------- | ---------- | ----- |
| Design & Développement | Web        | 2026  |

![Emploi du temps d'une classe dans Skools, avec des données d'exemple](/images/projects/skools/emploi-du-temps.webp)

_Les captures montrent des données d'exemple : l'établissement, les élèves et les montants sont inventés._

## Le contexte

**Tout commence par un problème.**

Dans une école, les notes, les présences, les emplois du temps et les paiements sont souvent suivis chacun de leur côté. À la fin du trimestre, il faut tout rassembler, recalculer les moyennes et préparer les bulletins. Skools réunit ces informations au même endroit, pour qu'elles ne soient saisies qu'une fois.

## Le défi

**Le défi : une seule application pour des gens qui n'ont pas les mêmes besoins.**

Un directeur veut voir toute son école. Un enseignant ne veut voir que ses classes. Un parent veut savoir où en est son enfant. Le vrai défi était de servir chacun sans lui montrer ce qui ne le concerne pas.

## L'approche

**Alors, comment résoudre ça ?**

Tout part du rôle de la personne connectée. Direction, administration, censeur, surveillant, enseignant, élève, parent : chacun a son menu, ses pages et ses droits. Ce qu'un rôle ne peut pas faire n'est pas grisé, c'est absent. Les écrans restent donc courts, même quand l'école est grande.

## UX

**Avant de penser aux pixels, pensons au parcours.**

![Bulletin de notes d'un élève dans Skools, avec des données d'exemple](/images/projects/skools/bulletin.webp)

Le parcours suit l'année scolaire : créer les classes, inscrire les élèves, saisir les notes, clôturer le trimestre, imprimer les bulletins. Le bulletin reprend la présentation connue des écoles togolaises, avec la moyenne de classe, la composition, les coefficients et le rang. L'enseignant saisit ses notes, l'application fait les calculs.

## Design d'interface

**Une fois la route tracée, on pouvait enfin parler de l'interface.**

![Suivi des paiements par classe dans Skools, avec des données d'exemple](/images/projects/skools/paiements.webp)

L'interface est claire et posée, avec de la couleur seulement là où elle aide : reconnaître une matière, repérer un retard de paiement. Les tableaux restent lisibles sur téléphone, et un mode sombre est inclus.

## Décisions importantes

Quelques choix qui ont changé l'expérience.

- **Un menu par rôle.** Chacun ouvre l'application sur ce qui le concerne, sans chercher.
- **La formule de calcul de l'école.** Les moyennes suivent la formule togolaise, et l'établissement peut régler les poids pour chaque année.
- **Des trimestres qu'on clôture.** Une fois la période fermée, les notes et les rangs ne bougent plus.
- **Un reçu pour chaque versement.** Les paiements sont numérotés, et un versement annulé reste visible avec son motif.

## Développement

**Le design était prêt. Il fallait maintenant le faire vivre.**

Skools est construit avec React et TypeScript côté interface, NestJS et une base de données relationnelle côté serveur. Les droits sont vérifiés par le serveur, pas seulement cachés à l'écran. Des tests automatiques couvrent notamment les droits, la connexion et le calcul des bulletins.

## Le résultat

**Et au final, voilà ce que ça donne.**

Une application qui suit une école de l'inscription jusqu'au bulletin. Elle n'est pas encore ouverte au public : pour la voir fonctionner, [écris-moi](/contact) et je te la montre.

## Ce que j'ai appris

Construire Skools m'a appris que le plus dur dans un outil de gestion, ce ne sont pas les tableaux, ce sont les règles. Qui voit quoi, quand une note devient définitive, comment on corrige une erreur sans effacer sa trace : chaque réponse change l'interface autant que le code.
