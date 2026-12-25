---
title: Pidio
summary:
  en: A Madrid food app built around one question at the table, what should I order here, with dishes ranked only by real ratings. In closed beta on iPhone.
  es: Una app para comer en Madrid que responde a una pregunta en la mesa, ¿qué pido aquí?, con platos ordenados solo por valoraciones reales. En beta cerrada.
headline:
  en:
    text: A menu ranked by what people actually rated
    em: actually
  es:
    text: Una carta ordenada por lo que la gente ha valorado de verdad
    em: de verdad
lead:
  en: "Pidio is a Madrid food app for one moment: you are at the table, the menu is in front of you, and you want to know what to order."
  es: "Pidio es una app para comer en Madrid pensada para un momento: estás en la mesa, tienes la carta delante y quieres saber qué pedir."
role:
  en: Founder. Product and design.
  es: Fundador. Producto y diseño.
period:
  start: 2026-06-24
status:
  en: Closed beta on iPhone, through TestFlight
  es: Beta cerrada en iPhone, con TestFlight
tech:
  - Expo
  - Supabase
  - TypeScript
depth: full
featured: true
order: 1
links: {}
icon: ../../assets/images/pidio/pidio-icon.png
drawing: pidio
ogImage: /og/pidio.png
note:
  en: Founder. Product and design. In closed beta on iPhone.
  es: Fundador. Producto y diseño. En beta cerrada en iPhone.
cover: ../../assets/images/pidio/pidio-catapa-oscuro.jpg
coverAlt:
  en: "Pidio's restaurant page for La Catapa in dark mode: under What do I order here, dish number one, Milhojas de foie rated 10, then Croquetas de jamon and boquerones en vinagre, both rated 9."
  es: Ficha de La Catapa en Pidio, en modo oscuro. En «¿Qué pido aquí?», el plato número uno es Milhojas de foie, con un 10; después, Croquetas de jamón y boquerones en vinagre, los dos con un 9.
coverCaption:
  en: Ranked by real ratings
  es: Por valoraciones reales
# The "10" badge of dish number one, in pixels of the 1170 × 2402 cover;
# the leader runs along the empty row below the dish card (D-053).
coverMark:
  box: [894, 1234, 1062, 1354]
  leaderY: 1478
  label:
    en: Dish No. 1
    es: Plato nº 1
rulesLead:
  en: Two things Pidio will not do, and where you can see it on screen.
  es: Dos cosas que Pidio no va a hacer, y dónde se ven en la pantalla.
rules:
  - label:
      en: Hundred
      es: Hundred
    rule:
      en: A menu is ranked only once two dishes are rated.
      es: Una carta solo se ordena cuando hay dos platos valorados.
    why:
      en: Hundred has one rated dish. It shows with its score, but nothing is put in order until a second one is rated.
      es: Hundred tiene un solo plato valorado. Sale con su nota, pero nada se ordena hasta que haya un segundo.
    image: ../../assets/images/pidio/pidio-hundred-oscuro.jpg
    alt:
      en: "Pidio's page for Hundred in dark mode with a single rated dish, Singular Burguer, and no ranking."
      es: Ficha de Hundred en Pidio, en modo oscuro, con un solo plato valorado, Singular Burguer, y sin orden.
    caption:
      en: Hundred, one dish rated
      es: Hundred, con un plato
    note:
      en: 1 rated · not ranked
      es: 1 valorado · sin orden
    # The "9" badge and "1 valoración", in pixels of the 1170 × 2402
    # screenshot; the line to the note runs right along the empty row
    # under the dish (D-053).
    ring:
      box: [258, 1100, 580, 1172]
      leaderY: 1206
    drawing:
      kind: podium
      label:
        en: No podium with one dish
        es: Con un plato no hay podio
  - label:
      en: Rating a dish
      es: Valorar un plato
    rule:
      en: No rating goes out without a real photo.
      es: Ninguna valoración sale sin una foto real.
    why:
      en: Publish stays off until there is a photo of the dish and a score. The review is optional; the photo is not.
      es: El botón de publicar sigue apagado hasta que hay una foto del plato y una nota. La reseña es opcional; la foto, no.
    image: ../../assets/images/pidio/pidio-valorar-oscuro.jpg
    alt:
      en: "Pidio's rating screen in dark mode: the publish button is off and reads that the photo and the score are missing."
      es: "Pantalla de valorar de Pidio, en modo oscuro: el botón de publicar está apagado y avisa de que faltan la foto y la nota."
    caption:
      en: Rating, before the photo
      es: Valorar, sin la foto
    note:
      en: Off until photo + score
      es: Apagado sin foto y nota
    # "Falta la foto y la nota" and the disabled button, in pixels of the
    # 1170 × 2402 screenshot; the line to the note runs left along the
    # empty row below. The underline marks "La foto es obligatoria…".
    ring:
      box: [60, 1980, 1110, 2205]
      leaderY: 2262
    underline: [60, 690, 1052, 720]
    drawing:
      kind: camera
      label:
        en: The photo comes first
        es: Primero, la foto
decisions:
  - title:
      en: Rank by real ratings, never by reputation
      es: Ordenar por valoraciones reales, nunca por reputación
    reason:
      en: A recommendation whose source can’t be stated is not published.
      es: Si no se puede decir de dónde sale una recomendación, no se publica.
    figures: [1, 3]
    ruledOut:
      label:
        en: Ruled out
        es: Descartado
      alternative:
        en: A hand-assigned fame score
        es: Una nota de fama puesta a mano
  - title:
      en: A restaurant’s score is the average of its rated dishes
      es: La nota de un restaurante es la media de sus platos valorados
    reason:
      en: It needs two rated dishes or more; with fewer, the restaurant has no score and no order.
      es: Hacen falta dos platos valorados o más; con menos, el restaurante no tiene ni nota ni orden.
    figures: [2]
    ruledOut:
      label:
        en: Ruled out
        es: Descartado
      alternative:
        en: The No. 1 dish’s score as the restaurant’s
        es: La nota del plato nº 1 como nota del restaurante
  - title:
      en: An iPhone beta, without a Mac
      es: Una beta en iPhone, sin tener un Mac
    reason:
      en: Everyone in the beta uses an iPhone. The app is compiled in the cloud from Windows and shipped through TestFlight.
      es: Toda la gente de la beta usa iPhone. La app se compila en la nube desde Windows y se reparte con TestFlight.
    ruledOut:
      label:
        en: Ruled out, for now
        es: Descartado, por ahora
      alternative:
        en: An Android channel
        es: Un canal para Android
inUse:
  heading:
    en:
      text: Before, during and after the meal
      em: after
    es:
      text: Antes, durante y después de comer
      em: después
  # Full screens, 1170 × 2532: the status bar is covered, not cropped, and
  # two were edited, as D-041 (amended 2026-12-21) records.
  screens:
    - label:
        en: The map
        es: El mapa
      title:
        en: Where to eat
        es: Dónde comer
      text:
        en: Restaurants with rated dishes carry their score on the map.
        es: Los restaurantes con platos valorados llevan su nota en el mapa.
      image: ../../assets/images/pidio/pidio-mapa-oscuro.jpg
      alt:
        en: "Pidio’s map of central Madrid in dark mode, with restaurant scores pinned around El Retiro."
        es: Mapa del centro de Madrid en Pidio, en modo oscuro, con las notas de los restaurantes alrededor de El Retiro.
    - label:
        en: Bar Mistela
        es: Bar Mistela
      title:
        en: What to order
        es: Qué pedir
      text:
        en: Dish No. 1 first, then the rest, each with its score and its price.
        es: Primero el plato nº 1 y después el resto, cada uno con su nota y su precio.
      image: ../../assets/images/pidio/pidio-mistela-oscuro.jpg
      alt:
        en: "Pidio’s page for Bar Mistela in dark mode: dish number one, meatballs with chips, rated 9.5."
        es: "Ficha de Bar Mistela en Pidio, en modo oscuro: el plato número uno, albóndigas con patatas fritas, tiene un 9,5."
    - label:
        en: The profile
        es: El perfil
      title:
        en: What you ate
        es: Qué has comido
      text:
        en: "Every dish you rate stays with you: your photo and your score."
        es: "Cada plato que valoras se queda contigo: tu foto y tu nota."
      image: ../../assets/images/pidio/pidio-perfil-oscuro.jpg
      alt:
        en: "A Pidio profile in dark mode: a grid of dish photos, each with its score."
        es: "Un perfil de Pidio en modo oscuro: una cuadrícula de fotos de platos, cada una con su nota."
standing:
  # Measured 2026-12-13 by the Pidio project, read-only; the query and its
  # result are recorded outside the repository (D-030).
  measured: 2026-12-13
  figures:
    - label:
        en: Restaurants
        es: Restaurantes
      value: "170"
    - label:
        en: Madrid neighbourhoods
        es: Barrios de Madrid
      value: "22"
    - label:
        en: Dishes
        es: Platos
      value: "467"
  built:
    en: "Built: search by city, neighbourhood, cuisine or distance, with a map; restaurant pages ranked by real ratings; rating with a score, a required photo and an optional short review; following people and sharing to Instagram. Not yet public."
    es: "Hecho: búsqueda por ciudad, barrio, tipo de cocina o distancia, con mapa; fichas de restaurantes ordenadas por valoraciones reales; valorar con nota, foto obligatoria y reseña corta opcional; seguir a gente y compartir en Instagram. Todavía no es pública."
  learning:
    en:
      text: Hiding is an assertion. If nothing sustains an order, it is not shown.
      em: Hiding is an assertion.
    es:
      text: Ocultar también es afirmar. Si nada sostiene un orden, no se enseña.
      em: Ocultar también es afirmar.
  next:
    en: "Next: fill the catalogue and use it daily in the closed beta. Then Sign in with Apple and the App Store, and the work shifts to getting it known, to diners and to restaurants."
    es: "Lo siguiente: llenar el catálogo y usarla a diario en la beta cerrada. Después, Iniciar sesión con Apple y la App Store, y el trabajo pasa a ser darla a conocer, a quien sale a comer y a los restaurantes."
draft: false
---
