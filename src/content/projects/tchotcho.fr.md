---
title: "Tchotcho"
order: 5
category: "Mobile"
description: "Un jeu de mémoire avec de vraies cartes à jouer, seul contre l'ordinateur, à deux sur le même téléphone ou en ligne."
tags: ["Mobile", "Jeu", "Flutter", "Firebase"]
imageHeight: "h-120"
role: "Design d'interface & Développement, avec Crépin"
platform: "Mobile"
year: "2026"
imageSrc: "/images/projects/tchotcho/accueil.webp"
---

| RÔLE                                            | PLATEFORME | ANNÉE |
| ----------------------------------------------- | ---------- | ----- |
| Design d'interface & Développement, avec Crépin | Mobile     | 2026  |

<div class="media-grid cols-3">
  <img class="grid-cell" src="/images/projects/tchotcho/accueil.webp" alt="Écran d'accueil de Tchotcho" loading="lazy" />
  <img class="grid-cell" src="/images/projects/tchotcho/plateau.webp" alt="Une partie de Tchotcho contre l'ordinateur" loading="lazy" />
  <img class="grid-cell" src="/images/projects/tchotcho/modes.webp" alt="Choix du mode de jeu dans Tchotcho" loading="lazy" />
</div>

## Le contexte

**Tout commence par une règle que tout le monde connaît.**

Retourner deux cartes, se souvenir, retrouver la paire. Le jeu de mémoire se comprend en quelques secondes, mais il se joue souvent seul et on s'en lasse vite. Tchotcho reprend cette règle avec un vrai jeu de cartes et ajoute ce qui manque : un adversaire.

## Le défi

**Le défi : ajouter beaucoup de choses sans perdre la simplicité.**

Plusieurs modes de jeu, des missions, des récompenses, une boutique, un classement. Le vrai défi était de garder un écran d'accueil où l'on sait tout de suite où appuyer pour jouer.

## L'approche

**Alors, comment résoudre ça ?**

Un seul grand bouton, « Jouer », et tout le reste passe derrière. On choisit ensuite son duel : à deux en se passant le téléphone, contre l'ordinateur, ou en Blitz contre la montre. Le jeu en ligne et le défi du jour restent à un geste de l'accueil.

## UX

**Avant de penser aux pixels, pensons au parcours.**

<div class="media-grid cols-3">
  <img class="grid-cell" src="/images/projects/tchotcho/tutoriel.webp" alt="Tutoriel de 30 secondes de Tchotcho" loading="lazy" />
  <img class="grid-cell" src="/images/projects/tchotcho/en-ligne.webp" alt="Jouer en ligne : inviter un ami ou trouver un adversaire" loading="lazy" />
  <img class="grid-cell" src="/images/projects/tchotcho/missions.webp" alt="Missions du jour de Tchotcho" loading="lazy" />
</div>

Un tutoriel de trente secondes explique la règle en la faisant jouer. En ligne, on invite un ami avec un code à six lettres, ou on laisse le jeu trouver un adversaire. Chaque jour, un défi propose le même plateau à tout le monde, avec un seul essai.

## Design d'interface

**Une fois la route tracée, on pouvait enfin parler de l'interface.**

<div class="media-grid cols-3">
  <img class="grid-cell" src="/images/projects/tchotcho/table-et-cartes.webp" alt="Personnalisation de la table et des cartes" loading="lazy" />
  <img class="grid-cell" src="/images/projects/tchotcho/roue.webp" alt="Roue des bonus de Tchotcho" loading="lazy" />
  <img class="grid-cell" src="/images/projects/tchotcho/recompense.webp" alt="Récompense du jour dans Tchotcho" loading="lazy" />
</div>

L'ambiance est celle d'une table de jeu : un tapis sombre, des boutons en bois, un doré réservé à ce qui compte. Les menus s'ouvrent par-dessus l'accueil au lieu de changer de page, et le joueur peut choisir son tapis et le dos de ses cartes.

## Décisions importantes

Quelques choix qui ont changé l'expérience.

- **Un vrai jeu de cartes.** Des dames, des piques et des carreaux plutôt que des dessins au hasard.
- **Pas d'inscription.** On ouvre l'application et on joue, le profil se crée tout seul.
- **Trois langues.** Le jeu est disponible en français, en anglais et en espagnol.

## Développement

**Le design était prêt. Il fallait maintenant le faire vivre.**

Tchotcho est développé avec Flutter, et Firebase s'occupe des parties en ligne et des classements. C'est un projet à deux, avec Crépin : il a écrit une grande partie du jeu, et j'ai surtout travaillé sur l'interface, de l'accueil aux réglages, en passant par les icônes et les décors.

## Le résultat

**Et au final, voilà ce que ça donne.**

![Écran de lancement de Tchotcho](/images/projects/tchotcho/lancement.webp)

Un jeu qui s'apprend en trente secondes et se joue à deux, sur le même téléphone ou à distance. Il n'est pas encore sur les stores.

## Ce que j'ai appris

Tchotcho m'a appris à travailler à deux sur la même interface, et à ranger. Chaque nouvelle idée avait sa place quelque part, mais rarement sur l'accueil.
