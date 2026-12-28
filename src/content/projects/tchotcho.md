---
title: "Tchotcho"
order: 5
category: "Mobile"
description: "A memory game with real playing cards: against the computer, with a friend on the same phone, or online."
tags: ["Mobile", "Game", "Flutter", "Firebase"]
imageHeight: "h-120"
role: "UI Design & Development, with Crépin"
platform: "Mobile"
year: "2026"
imageSrc: "/images/projects/tchotcho/accueil.webp"
---

| ROLE                                 | PLATFORM | YEAR |
| ------------------------------------ | -------- | ---- |
| UI Design & Development, with Crépin | Mobile   | 2026 |

<div class="media-grid cols-3">
  <img class="grid-cell" src="/images/projects/tchotcho/accueil.webp" alt="Tchotcho home screen" loading="lazy" />
  <img class="grid-cell" src="/images/projects/tchotcho/plateau.webp" alt="A Tchotcho game against the computer" loading="lazy" />
  <img class="grid-cell" src="/images/projects/tchotcho/modes.webp" alt="Choosing a game mode in Tchotcho" loading="lazy" />
</div>

## The context

**It all starts with a rule everyone knows.**

Turn over two cards, remember, find the pair. The memory game takes seconds to understand, but it is often played alone and quickly gets old. Tchotcho takes that rule, uses a real deck of cards, and adds what was missing: an opponent.

## The challenge

**The challenge: add a lot without losing the simplicity.**

Several game modes, missions, rewards, a shop, a leaderboard. The real challenge was to keep a home screen where you know right away where to tap to play.

## The approach

**So how to solve this?**

One big button, "Play", and everything else comes after. You then pick your duel: two players passing the phone, against the computer, or Blitz against the clock. Online play and the daily challenge stay one tap away from the home screen.

## UX

**Before we think about pixels, let's think about the journey.**

<div class="media-grid cols-3">
  <img class="grid-cell" src="/images/projects/tchotcho/tutoriel.webp" alt="Tchotcho's 30-second tutorial" loading="lazy" />
  <img class="grid-cell" src="/images/projects/tchotcho/en-ligne.webp" alt="Playing online: invite a friend or find an opponent" loading="lazy" />
  <img class="grid-cell" src="/images/projects/tchotcho/missions.webp" alt="Tchotcho daily missions" loading="lazy" />
</div>

A thirty-second tutorial explains the rule by having you play it. Online, you invite a friend with a six-letter code, or let the game find an opponent. Every day, a challenge gives everyone the same board, with a single try.

## UI Design

**Once the route was clear, we could finally talk about the interface.**

<div class="media-grid cols-3">
  <img class="grid-cell" src="/images/projects/tchotcho/table-et-cartes.webp" alt="Customizing the table and the cards" loading="lazy" />
  <img class="grid-cell" src="/images/projects/tchotcho/roue.webp" alt="Tchotcho bonus wheel" loading="lazy" />
  <img class="grid-cell" src="/images/projects/tchotcho/recompense.webp" alt="Tchotcho daily reward" loading="lazy" />
</div>

The mood is that of a card table: a dark felt, wooden buttons, and gold kept for what matters. Menus open over the home screen instead of changing pages, and players can choose their felt and the back of their cards.

## Important decisions

Some decisions that changed the experience.

- **A real deck of cards.** Queens, spades and diamonds rather than random drawings.
- **No sign-up.** You open the app and play, the profile creates itself.
- **Three languages.** The game is available in French, English and Spanish.

## Development

**The design was ready. Now it had to be brought to life.**

Tchotcho is built with Flutter, and Firebase handles online games and leaderboards. It is a two-person project with Crépin: he wrote a large part of the game, and I mostly worked on the interface, from the home screen to the settings, including the icons and backgrounds.

## The result

**And finally, it looks like this.**

![Tchotcho launch screen](/images/projects/tchotcho/lancement.webp)

A game you learn in thirty seconds and play with someone else, on the same phone or remotely. It isn't on the app stores yet.

## What I learned

Tchotcho taught me to share an interface with another developer, and to tidy up. Every new idea had a place somewhere, but rarely on the home screen.
