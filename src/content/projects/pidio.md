---
title: Pidio
summary: A Madrid food app built around one question at the table, what should I order here, with dishes ranked only by real ratings. In closed beta on iPhone.
role: Product, priorities and design. I review and approve every change; Claude Code implements. I run it on my own today.
period:
  start: 2026-06-24
depth: full
featured: true
order: 1
tech:
  - expo ~58.0.26
  - expo-router ~58.0.32
  - "@supabase/supabase-js ^2.108.2"
  - typescript ~6.0.3
links: {}
cover: ../../assets/images/pidio/pidio-ficha-oscuro.png
coverAlt: "Pidio's restaurant page for Casa Ezequiel in dark mode, showing a header photo and a ranked “What should I order here?” list: Revuelto de morcilla (9), Natillas caseras (9) and Pulpo a la gallega (8), each with a thumbnail."
draft: false
---

## Context

Pidio is a food app centred on Madrid. Its core is one question: "¿Qué pido aquí?" ("What should I order here?"). You find a restaurant, open its menu and see the dishes people have rated, from best to worst, with real photos and short reviews.

It started in June 2026 as an Expo Router app over a single Supabase database, so everything one person adds is visible to everyone else. It is distributed to iPhone through TestFlight, built in the cloud with EAS.

## Problem

The moment Pidio serves is narrow on purpose: you are sitting at a table in a Madrid restaurant, the menu is in front of you, and you do not know what to order. The job is a decision in about ten seconds, not inspiration and not a feed.

That answer is only as good as what people have contributed, which makes a second audience as important as the first: whoever has already eaten and rates the dish. Rating has to be close to one tap. If the dish is not there yet, it has to be created on the phone at the table, and that friction, at the exact moment of contributing, is where the loop dies.

Underneath both sits a cold-start problem. A new user searches for the place where they are sitting; if it is not there, they close the app.

## Role

I decide the product, the priorities and the design, and I review and approve every change before it lands. Claude Code implements, under a written protocol: it measures before it claims, it never decides on my behalf, and nothing is recorded as accepted until I say so. Database changes that write anything are drafted by Claude Code and executed by me. I run it on my own today.

## Approach

The approach was to make the app assert only what its data supports, and to record each decision with its reasoning. The larger ones state what changed, why, the cost accepted and what would reverse them. When a decision is later overturned, the original text stays and a dated note explains what replaced it.

Two consequences shaped the interface. Taxonomies became closed lists in the app, because the search filters match values exactly and any free-text value fragments navigation. And a rating requires a photo: the rating screen says so in its own words, because real photos of real dishes are what make the answer trustworthy.

![Pidio's rating screen for Revuelto de morcilla in dark mode: photo buttons, a 1 to 10 score grid, an empty review field and a disabled publish button.](../../assets/images/pidio/pidio-valorar-oscuro.png)

## Key Decisions

### Rank by the real rating, never by reputation

The first version of a restaurant page ordered dishes partly by an editorial "fame" score, assigned by hand from a restaurant's public reviews. That practice was retired in August 2026: it competed for the same hours as loading menus, so fame stopped growing and stayed frozen in the original seed data.

The alternative considered was a two-block page: a "Te recomendamos" ("We recommend") block of famous dishes above the menu ranked by ratings. It was discarded. The block could only ever appear in the handful of seeded restaurants; its cap of three would have cut tied dishes alphabetically, and hiding a dish without a criterion asserts as much as ranking it; and a single low rating would have put a dish at the top of the whole menu.

The decision taken in September 2026 removed fame from the app entirely. Nobody could say where the fame of a new restaurant would come from, and a recommendation whose provenance cannot be stated is not published. The cost was accepted on the record: until someone rates, Pidio is a menu viewer, because that is the true state of the catalogue.

The same decision fixed a threshold. A restaurant ranks dishes only once two of them have been rated, because a ranking of one is not a ranking. Below that, the menu is grouped by type of dish and prioritises nothing. A dish with a single rating shows its score in its own row but does not lead.

### Neighbourhoods as Madrid people use them

Pidio needed a list of neighbourhoods for search, and the obvious source was the administrative map. Neither of its levels works. "Centro" is a district that covers Malasaña, La Latina, Sol and others, and its administrative neighbourhoods carry names almost nobody uses to arrange dinner.

The rule adopted is one of use: if someone from Madrid would say "he cenado en X" ("I had dinner in X"), X is a neighbourhood. That gives a closed, canonical list of 22. Widening it requires an explicit decision, never free text, because the search filters are built from the stored values and an unlisted spelling splits one place into two.

### Two zones for the catalogue, and setting them aside

Neither pure way of building a catalogue worked. Purely organic growth does not start: a few early contributors cannot cover enough places for a stranger to find theirs. Purely editorial growth is not sustainable at this team's size: hundreds of complete menus kept up to date is a permanent mortgage, not a sprint.

The model adopted in August 2026 split the city. In a dense zone, complete menus were loaded editorially, and the app promised that the place you were sitting in would be there. Everywhere else, contributors added only the dishes they ordered, and the app promised only what the community had tried. Every Monday, places that fell inside the zone or gained traction moved into the editorial queue: the community points, the editor completes.

In November 2026 the model was set aside. The catalogue now grows across all of Madrid, the editorial tool only registers restaurants, and dishes are created by whoever rates them.

### A closed beta on iPhone, without a Mac

The beta is closed and iPhone-only, because everyone in it uses an iPhone. No Android channel, and no Android build profile, was set up for it. Recruiting food creators was postponed too: it makes sense once there is density to show, not inside a close circle.

The iOS app is compiled in the cloud with EAS, from Windows, without a Mac, and distributed through TestFlight. The one cost is Apple's developer membership.

## Outcome

As of 28 November 2026: 165 restaurants, 163 of them across 22 Madrid neighbourhoods; 44 with at least one dish; 449 dishes. The beta is closed, on iPhone, through TestFlight.

What is built: search by neighbourhood, a restaurant page ranked by real ratings, a dish page, and rating with a score, an optional short review and a required photo. The cover image shows the page of a restaurant outside Madrid that I rated. It is not yet public.

## Learnings

Hiding is an assertion. The reasoning that removed the reputation score applies to anything that orders or omits: if nothing sustains it, it is not shown.

A falsification criterion needs a ceiling as well as a window. One bet on a target neighbourhood was to be judged four weeks into the beta, with no limit after that, so it could never fail: there would always be room to say "not yet".

Closing an input does not authorise rewriting what was already stored. The closed lists apply to new entries; older free-text values remain, and migrating them is a decision of its own that is still open.

Next, the closed beta has two jobs: filling the catalogue with real restaurants and dishes, and using the app daily to find what breaks and what does not work in the design. Once both hold up, Pidio goes to the App Store, and the work shifts from building it to getting it known: to people who eat out in Madrid, and to the restaurants themselves.
