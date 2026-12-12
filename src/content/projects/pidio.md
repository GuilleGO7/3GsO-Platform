---
title: Pidio
summary: A Madrid food app built around one question at the table, what should I order here, with dishes ranked only by real ratings. In closed beta on iPhone.
headline:
  text: A menu ranked by what people actually rated
  em: actually
lead: "Pidio is a Madrid food app for one moment: you are at the table, the menu is in front of you, and you need to know what to order in about ten seconds."
role: Product and design. I run it on my own today.
period:
  start: 2026-06-24
status: Closed beta on iPhone, through TestFlight
tech:
  - Expo
  - Supabase
  - TypeScript
depth: full
featured: true
order: 1
links: {}
cover: ../../assets/images/pidio/pidio-catapa-oscuro.jpg
coverAlt: "Pidio's restaurant page for La Catapa in dark mode: under What do I order here, dish number one, Milhojas de foie rated 10, then Croquetas de jamon and boquerones en vinagre, both rated 9."
coverCaption: Ranked by real ratings
# The "10" badge of dish number one, in pixels of the 1170 × 2402 cover;
# the leader runs along the empty row below the dish card (D-053).
coverMark:
  box: [894, 1234, 1062, 1354]
  leaderY: 1478
  label: Dish No. 1 · rated 10
figures:
  - image: ../../assets/images/pidio/pidio-buscar-chamberi-oscuro.jpg
    alt: "Pidio's search screen in dark mode, filtered to the Chamberí neighbourhood, led by Jingping E Hijo with a 9.3 score."
    caption: Search by neighbourhood
    note: "If you would say “I had dinner in X”, X is a neighbourhood."
    # The "En Chamberí" chip, in pixels of the 1170 × 2402 screenshot.
    pointer: [60, 300, 410, 382]
  - image: ../../assets/images/pidio/pidio-hundred-oscuro.jpg
    alt: "Pidio's page for Hundred in dark mode with a single rated dish, Singular Burguer, and no ranking."
    caption: One dish rated, no ranking yet
    note: A menu ranks only once two dishes are rated.
decisions:
  - title: Rank by real ratings, never by reputation
    reason: "A hand-assigned “fame” score went in September 2026: nobody could say where a new restaurant’s fame would come from."
    figures: [1, 3]
    ruledOut:
      label: Ruled out
      alternative: "A “We recommend” block above the ranking"
  - title: Neighbourhoods as people in Madrid say them
    reason: Search matches stored values exactly, so the list is closed at 22 and only grows by decision.
    figures: [2]
    ruledOut:
      label: Ruled out
      alternative: The administrative map
  - title: An iPhone beta, without a Mac
    reason: Everyone in the beta uses an iPhone. The app is compiled in the cloud from Windows and shipped through TestFlight.
    ruledOut:
      label: Ruled out, for now
      alternative: An Android channel
standing:
  # Measured 2026-12-09 19:35 UTC, read-only (D-041); the query and its
  # result are recorded outside the repository (D-030).
  measured: 2026-12-09
  figures:
    - label: Restaurants
      value: "170"
    - label: Madrid neighbourhoods
      value: "22"
    - label: Dishes
      value: "467"
  built: "Built: search by neighbourhood, a restaurant page ranked by real ratings, a dish page, and rating with a score, an optional short review and a required photo. Not yet public."
  learning:
    text: Hiding is an assertion. If nothing sustains an order, it is not shown.
    em: Hiding is an assertion.
  next: "Next, the closed beta has two jobs: filling the catalogue with real restaurants and dishes, and using the app daily to find what breaks and what does not work in the design. Once both hold up, Pidio goes to the App Store, and the work shifts from building it to getting it known: to people who eat out in Madrid, and to the restaurants themselves."
draft: false
---
