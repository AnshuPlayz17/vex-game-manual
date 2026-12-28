# Cite It

Short daily drills for learning the VEX V5RC **Override** (2026-2027) rules, so you can name the rule, quote it, and stay inside it during a match.

- **Learn:** 15 lessons. Read the rule, then answer questions like "Legal or Violation?"
- **Drills:** a lesson for each single rule. Rebuild its quote, name it from its number, then say it from memory. Pass on three different days and the rule counts as known. There is also a 60 second speed round.
- **Ref talk:** practice conversations with a Head Referee. Sometimes the ref is right.
- **Review** (in Drills): questions you miss come back right away, then after 1, 3 and 7 days.
- **Rules:** search by number or plain word ("pinning") and get the exact line to quote.

## Run it

Open `index.html` in a browser. There is nothing to install.

To use it on your phone, turn on GitHub Pages (Settings, then Pages, then deploy from a branch, folder `/`). Open the site once while online and it will also work offline. Progress is saved in that browser only.

## Which manual is this?

Every quote is word for word from manual **version 2.2** (December 3, 2026), with its page number. Rules marked **Changed in** meant something different earlier in the season, so a ref or teammate may remember the old version. Version 3.0 is scheduled for January 28, 2027. Check the [current manual](https://manuals.vex.com/v5/override/v2.2/game/) before an event.

## New manual versions

The app knows the scheduled release dates. If a new version is out and this app hasn't been updated, it shows a warning. After updating the content, change `version`, `date`, `effective` and `schedule` at the top of `content/rules.js` to clear it.

## Updating the content

Rules are in `content/rules.js` and lessons are in `content/course.js`. In a question, the first option is the right answer. One-rule drills are built from the rule itself, so a new rule gets one automatically. After editing, run:

```bash
node tests/check.js
```

To also check every quote and page number, save the full manual as a PDF, run `pdftotext -layout` on it, and add the text file's path to the command.

This is an unofficial study tool with no connection to VEX Robotics or event organizers. Quoted rules belong to their owners. The Archivo font is under the SIL Open Font License (`fonts/OFL.txt`).
