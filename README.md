# Cite It

Short daily drills for learning the VEX V5RC **Override** (2026-2027) rules, so you can name the rule, quote it, and stay inside it during a match.

- **Learn:** 31 lessons, from Goals and Autonomous to disconnects, inspection, Eliminations and Skills. Read the rule, then answer questions like "Legal or Violation?"
- **Drills:** a lesson for each single rule. Rebuild its quote, name it from its number, then say it from memory. Pass on three different days and the rule counts as known. There is also a 60 second speed round.
- **Ref talk:** practice conversations with a Head Referee. Sometimes the ref is right.
- **Review** (in Drills): questions you miss come back right away, then after 1, 3 and 7 days.
- **Look up:** type what happened ("they pinned us") and get the line to say, when it holds up, and the quote in large type to show the ref. You can also search every rule in the app.
- **Account:** log in with an email to keep progress on every device (needs the setup below), or reset all progress.

## Run it

Open `index.html` in a browser. There is nothing to install.

To use it on your phone, turn on GitHub Pages (Settings, then Pages, then deploy from a branch, folder `/`). Open the site once while online and it will also work offline. Progress is saved in that browser only.

## Turn on email login

Login uses [Firebase](https://console.firebase.google.com), which has a free plan. Until it is set up, progress stays on each device.

1. Create a project, or use one you already have (read the next section first). You can skip Google Analytics.
2. Open **Authentication**, choose **Get started**, and turn on **Email/Password**.
3. Open **Firestore Database** and create a database in production mode. In its **Rules** tab, publish this:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /citeItProgress/{uid} {
         allow read, delete: if request.auth.uid == uid;
         allow create, update: if request.auth.uid == uid
           && request.resource.data.keys().hasOnly(['data'])
           && request.resource.data.data is string
           && request.resource.data.data.size() < 100000;
       }
     }
   }
   ```

4. In **Project settings**, add a web app. Copy its `apiKey` and `projectId` into `app/config.js`.

Both values are public by design. The rules above are what stop people from reading each other's progress, so don't skip them. Firebase stores each person's email address, and passwords never touch this repository.

### Using a project you already have

- **Don't replace its Firestore rules.** Copy only the `match /citeItProgress/{uid} { ... }` block, and paste it inside the existing `match /databases/{database}/documents { ... }`. Make sure no other rule there opens every collection, such as `match /{document=**}` with `allow read, write: if true`.
- If it already has a Firestore database, keep it. Progress goes in its own `citeItProgress` collection.
- Logins are shared with that project's other apps. Someone who deletes their account in Cite It loses their login there too.

## Which manual is this?

Every quote is word for word from manual **version 2.2** (December 3, 2026), with its page number. Rules marked **Changed in** meant something different earlier in the season, so a ref or teammate may remember the old version. Version 3.0 is scheduled for January 28, 2027. Check the [current manual](https://manuals.vex.com/v5/override/v2.2/game/) before an event.

## New manual versions

The app knows the scheduled release dates. If a new version is out and this app hasn't been updated, it shows a warning. After updating the content, change `version`, `date`, `effective` and `schedule` at the top of `content/rules.js` to clear it.

## Updating the content

Rules are in `content/rules.js`, lessons are in `content/course.js`, and the Look up situations are in `content/cases.js`. In a question, the first option is the right answer. One-rule drills are built from the rule itself, so a new rule gets one automatically. After editing, run:

```bash
node tests/check.js
```

To also check every quote and page number, save the full manual as a PDF, run `pdftotext -layout` on it, and add the text file's path to the command.

This is an unofficial study tool with no connection to VEX Robotics or event organizers. Quoted rules belong to their owners. The Archivo font is under the SIL Open Font License (`fonts/OFL.txt`).
