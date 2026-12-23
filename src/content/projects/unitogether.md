---
title: UniTogether
summary: "A web platform for Computer Science students at Complutense: shared notes, activities, and reports sent without a name. A bachelor’s thesis."
headline:
  text: Shared notes, activities, and a report sent without a name
  em: without a name
lead: UniTogether is a web platform for Computer Science students at Complutense. Run by students, with no ads, and closed to anyone without a university account.
role: Full stack
period:
  start: 2025-09-01
  end: 2026-06-01
status: Working prototype, tested with users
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
note: Bachelor’s thesis, full stack, 2026. For Computer Science students at Complutense.
# In the place of Fig. 1: the three tasks of its usability test, to be done
# by the visitor (D-058).
test:
  screens: unitogether
  heading:
    text: Two classmates tested it. Your turn.
    em: Your turn.
  lead: The same three tasks, with nobody helping. They finished all three without trouble.
  tasks:
    - title: Rate a subject
      text: Your rating moves the average at once. It is worked out each time, never stored.
    - title: Take a seat
      text: One person, one place. When the room is full, it closes by itself.
    - title: Report it without a name
      text: The name is not just hidden. It never reaches the database.
  findings:
    heading:
      text: It isn’t finished until you watch someone use it
      em: watch someone use it
    lead: The tasks went well. Watching them still showed two things we had missed.
    items:
      - drawing: large-type
        title: The large type was not large
        text: High contrast barely made the letters grow. Now they grow enough to help.
      - drawing: broken-page
        title: The page broke on their phones
        text: An empty strip opened on the right. Now the page fills the screen and stays inside it.
standing:
  # Counted in the thesis, dated 25 May 2026; the document stays outside the
  # repository (D-030).
  measured: 2026-05-25
  figures:
    - label: User stories
      value: "19"
    - label: Database tables
      value: "10"
    - label: Releases
      value: "3"
  halves:
    - title: It works.
      text: University sign-in, subjects and shared notes, activities, announcements, reports, moderation and a high-contrast mode.
    - title: It never went live.
      text: It ran on our own computers. Opening it to a whole faculty would take PostgreSQL, files kept outside the server, and HTTPS.
draft: false
---
