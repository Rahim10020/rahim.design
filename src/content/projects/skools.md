---
title: "Skools"
order: 1
category: "Web"
description: "A web application that brings a school's grades, report cards, attendance, timetables and tuition fees together."
tags: ["Web", "Education", "Management", "React"]
imageHeight: "h-120"
role: "Design & Development"
platform: "Web"
year: "2026"
imageSrc: "/images/projects/skools/couverture.webp"
---

| ROLE                 | PLATFORM | YEAR |
| -------------------- | -------- | ---- |
| Design & Development | Web      | 2026 |

![A class timetable in Skools, with sample data](/images/projects/skools/emploi-du-temps.webp)

_The screenshots show sample data: the school, the students and the amounts are made up._

## The context

**It all starts with a problem.**

In a school, grades, attendance, timetables and payments are often tracked separately. At the end of the term, everything has to be gathered, averages recalculated and report cards prepared. Skools brings this information together, so it only has to be entered once.

## The challenge

**The challenge: one application for people who don't have the same needs.**

A principal wants to see the whole school. A teacher only wants to see their own classes. A parent wants to know how their child is doing. The real challenge was to serve each of them without showing what doesn't concern them.

## The approach

**So how to solve this?**

Everything starts from the role of the person who signs in. Principal, administration, vice principal, supervisor, teacher, student, parent: each one has their own menu, pages and permissions. What a role can't do isn't greyed out, it simply isn't there. Screens stay short, even when the school is large.

## UX

**Before we think about pixels, let's think about the journey.**

![A student report card in Skools, with sample data](/images/projects/skools/bulletin.webp)

The journey follows the school year: create the classes, enroll the students, enter the grades, close the term, print the report cards. The report card keeps the layout that Togolese schools know, with the class average, the final exam, the coefficients and the rank. The teacher enters the grades, the application does the math.

## UI Design

**Once the route was clear, we could finally talk about the interface.**

![Payment tracking by class in Skools, with sample data](/images/projects/skools/paiements.webp)

The interface is light and calm, with color only where it helps: recognizing a subject, spotting a late payment. Tables stay readable on a phone, and a dark mode is included.

## Important decisions

Some decisions that changed the experience.

- **One menu per role.** Everyone opens the application on what concerns them, without searching.
- **The school's own formula.** Averages follow the Togolese formula, and each school can adjust the weights for every year.
- **Terms that can be closed.** Once a period is closed, grades and ranks no longer move.
- **A receipt for every payment.** Payments are numbered, and a cancelled payment stays visible with its reason.

## Development

**The design was ready. Now it had to be brought to life.**

Skools is built with React and TypeScript for the interface, NestJS and a relational database for the server. Permissions are checked by the server, not just hidden on screen. Automated tests cover permissions, sign-in and report card calculations, among others.

## The result

**And finally, it looks like this.**

An application that follows a school from enrollment to report card. It isn't open to the public yet: to see it running, [write to me](/contact) and I'll show it to you.

## What I learned

Building Skools taught me that the hardest part of a management tool isn't the tables, it's the rules. Who sees what, when a grade becomes final, how to fix a mistake without erasing its trace: every answer changes the interface as much as the code.
