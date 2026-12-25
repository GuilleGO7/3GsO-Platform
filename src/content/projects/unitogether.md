---
title: UniTogether
summary:
  en: "A web platform for Computer Science students at Complutense: shared notes, activities, and reports sent without a name. A bachelor’s thesis."
  es: "Una plataforma web para estudiantes de Informática de la Complutense: apuntes, actividades e incidencias sin dar el nombre. Un trabajo de fin de grado."
headline:
  en:
    text: Shared notes, activities, and a report sent without a name
    em: without a name
  es:
    text: Apuntes compartidos, actividades y una incidencia sin nombre
    em: sin nombre
lead:
  en: UniTogether is a web platform for Computer Science students at Complutense. Run by students, with no ads, and closed to anyone without a university account.
  es: UniTogether es una plataforma web para estudiantes de Informática de la Complutense. La llevan estudiantes, no tiene anuncios y solo se entra con una cuenta de la universidad.
role:
  en: Full stack
  es: Full stack
period:
  start: 2025-09-01
  end: 2026-06-01
status:
  en: Working prototype, tested with users
  es: Prototipo que funciona, probado con usuarios
tech:
  - Python
  - Flask
  - SQLAlchemy
depth: brief
featured: true
order: 2
links: {}
drawing: unitogether
ogImage: /og/unitogether.png
note:
  en: Bachelor’s thesis, full stack, 2026. For Computer Science students at Complutense.
  es: Trabajo de fin de grado, full stack, 2026. Para estudiantes de Informática de la Complutense.
# In the place of Fig. 1: the three tasks of its usability test, to be done
# by the visitor (D-058).
test:
  screens: unitogether
  heading:
    en:
      text: Two classmates tested it. Your turn.
      em: Your turn.
    es:
      text: Dos compañeros la probaron. Ahora tú.
      em: Ahora tú.
  lead:
    en: The same three tasks, with nobody helping. They finished all three without trouble.
    es: Las mismas tres tareas, y sin que nadie ayude. Ellos hicieron las tres sin problema.
  tasks:
    - title:
        en: Rate a subject
        es: Valora una asignatura
      text:
        en: Your rating moves the average at once. It is worked out each time, never stored.
        es: Tu nota mueve la media al momento. Se calcula cada vez, nunca se guarda.
    - title:
        en: Take a seat
        es: Coge tu plaza
      text:
        en: One person, one place. When the room is full, it closes by itself.
        es: Una persona, una plaza. Cuando se llena, se cierra sola.
    - title:
        en: Report it without a name
        es: Avisa sin dar tu nombre
      text:
        en: The name is not just hidden. It never reaches the database.
        es: "El nombre no solo se oculta: nunca llega a la base de datos."
  findings:
    heading:
      en:
        text: It isn’t finished until you watch someone use it
        em: watch someone use it
      es:
        text: No está terminado hasta que ves a alguien usarlo
        em: ves a alguien usarlo
    lead:
      en: The tasks went well. Watching them still showed two things we had missed.
      es: Las tareas salieron bien. Aun así, al verlos usarla aparecieron dos cosas que se nos habían escapado.
    items:
      - drawing: large-type
        title:
          en: The large type was not large
          es: La letra grande no era grande
        text:
          en: High contrast barely made the letters grow. Now they grow enough to help.
          es: El alto contraste apenas agrandaba la letra. Ahora crece lo suficiente para ayudar.
      - drawing: broken-page
        title:
          en: The page broke on their phones
          es: La página se rompía en sus móviles
        text:
          en: An empty strip opened on the right. Now the page fills the screen and stays inside it.
          es: Se abría una franja vacía a la derecha. Ahora la página llena la pantalla y no se sale.
standing:
  # Counted in the thesis, dated 25 May 2026; the document stays outside the
  # repository (D-030).
  measured: 2026-05-25
  figures:
    - label:
        en: User stories
        es: Historias de usuario
      value: "19"
    - label:
        en: Database tables
        es: Tablas de datos
      value: "10"
    - label:
        en: Releases
        es: Entregas
      value: "3"
  halves:
    - title:
        en: It works.
        es: Funciona.
      text:
        en: University sign-in, subjects and shared notes, activities, announcements, reports, moderation and a high-contrast mode.
        es: Acceso con la cuenta de la universidad, asignaturas y apuntes compartidos, actividades, anuncios, incidencias, moderación y un modo de alto contraste.
    - title:
        en: It never went live.
        es: Nunca se abrió al público.
      text:
        en: It ran on our own computers. Opening it to a whole faculty would take PostgreSQL, files kept outside the server, and HTTPS.
        es: Funcionó en nuestros propios ordenadores. Abrirla a toda una facultad pediría PostgreSQL, guardar los archivos fuera del servidor y HTTPS.
draft: false
---
