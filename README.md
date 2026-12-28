# Cite It

Short daily drills for learning the VEX V5RC **Override** (2026-2027) rules, so you can name the rule, quote it, and stay inside it during a match.

- **Learn:** 15 lessons. Read the rule, then answer questions like "Legal or Violation?"
- **Ref talk:** practice conversations with a Head Referee. Sometimes the ref is right.
- **Review:** questions you miss come back right away, then after 1, 3 and 7 days.
- **Rules:** search by number or plain word ("pinning") and get the exact line to quote.

## Run it

Open `index.html` in a browser. There is nothing to install.

To use it on your phone, turn on GitHub Pages (Settings, then Pages, then deploy from a branch, folder `/`). Open the site once while online and it will also work offline. Progress is saved in that browser only.

## Which manual is this?

Quotes are word for word from the official **version 1.1** PDF. The current manual is **2.2** (December 3, 2026). Rules marked **Updated** were revised after 1.1, and each has a short summary of the change. Those summaries come from search results for the 2.2 manual and its changelog, not a full read of it. Always check the [current manual](https://manuals.vex.com/v5/override/v2.2/game/) before you quote a rule at an event.

## Updating the content

Rules are in `content/rules.js` and lessons are in `content/course.js`. In a question, the first option is the right answer. After editing, run:

```bash
node tests/check.js
```

Add the path to a `pdftotext -layout` copy of the version 1.1 PDF to also check every quote and page number.

This is an unofficial study tool with no connection to VEX Robotics or event organizers. Quoted rules belong to their owners. The Archivo font is under the SIL Open Font License (`fonts/OFL.txt`).
