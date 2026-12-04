# Misiunea Curiozitate · launch edition

Version 1.8.8 · 04-Dec-2026

A free app for curious children aged about 8, to be used together with an adult. The child goes on missions with the little robot **Lumi**. The main language is Romanian; the top bar also offers **English, French and German**.

## Contents

- **Acasă (Home):** the map of worlds, the "Dar de ce?" question jar, the child's question notebook and the gallery.
- **1 · Calculatorul:** the guide "Lumi descoperă calculatorul și telefonul", plus:
  - 30 notions and a final mission;
  - computer parts and open–save–find;
  - binary code, algorithms, programming, languages and AI.
- **2 · Jocuri și internet:** video games, iOS and Android, pixels, the internet and passwords, the browser and web addresses, email, real or made up.
- **3 · Viața digitală:**
  - the phone and its features;
  - apps suited to age 8;
  - a balanced day and kind messages;
  - well-known AIs;
  - online safety.
- **4 · Prietenie și curaj:** bullying and online safety.
- **5 · În jurul lumii:** geography, with the explorer's passport.
- **6 · Meserii:** jobs, money, the piggy bank, the bank and digital jobs.
- **7 · Bune maniere:** politeness, community, children's rights, Romania's symbols and voting.
- **👪 Pentru părinți (For parents):** general notes, disclaimer and reset.

The notice "📣 Urmează și alte aventuri!" ("More adventures are coming!") announces these future sections:

- Curajul de a vorbi în public (public speaking);
- Povestea invențiilor (the story of inventions);
- Minunile ingineriei (engineering wonders);
- Europa și instituțiile statului pe înțelesul copiilor (Europe and state institutions explained to children);
- Ceasul (the clock);
- Matematica (maths);
- Minecraft Education;
- Limbaje de programare pentru copii (programming languages for children).

It is an installable web app (PWA):

- it opens from a link;
- it installs with an icon on the screen;
- it works offline after the first visit;
- it has no accounts, ads or tracking, and all data stays on the device.

## Changes in 1.8.8

- **Currency:** in English, French and German the money games show EUR instead of lei (pocket-money jars, piggy bank with a goal, lemonade stand and its quiz). The amounts are unchanged, so prices are small-number "play money".
- **Thousands separator** follows the language: 2.544 m becomes 2,544 m in English and 2 544 m in French; German keeps 2.544.
- Chamois (capra neagră) checked: "chamois / Le chamois / die Gämse" is the right translation.

## Changes in 1.8.7

- **After the settings window closes** (Save, Close, Escape, click outside), the app returns to the Home page.
- **Translations fixed:** "Prelucrare" (Processing / Traitement / Verarbeitung) in chapter 1, four planner activities (homework, reading, family time, cartoons), "An example of training an AI".
- **Examples follow the selected language:** the web address example uses en./fr./de.wikipedia.org with the matching page (Cat / Chat / Hauskatze); the practice email address becomes grandma@ / mamie@ / oma@example.com; "directly in English / français / Deutsch"; the puppy that speaks the child's language.

## Changes in 1.8.6

- **Install button on the Home page** ("📲 Instalează aplicația"), above the version line. In browsers that allow it (Chrome and Edge on Android and computers) it opens the install window. Where the browser gives no install window (iPhone and iPad Safari, Firefox), it shows short instructions with a link to the full ones in "Pentru părinți". The button is hidden when the app is already installed. Translated into English, French and German.
- The button in "Pentru părinți" and the Home button now share one install routine.

## Changes in 1.8.5

- **Phone top bar:** the "☰ Capitole" button is now always on the same row as the language selector. On the Home page, if the star counter does not fit on that row (screens about 360 px wide or narrower), the counter moves to the row below.

## Changes in 1.8.4

- **Language selector** shows the short codes RO, EN, FR and DE instead of the full names.
- **Star counter** (★ 0/43) appears in the top bar only on the Home page, not in the chapters. The count is still kept and shown again on Home.
- **Phone top bar:** the "☰ Capitole" button joins the first row when there is room (always inside chapters), so the bar is lower.

## Changes in 1.8.3

- **Phone top bar.** Below 760 px the row of chapter buttons, which scrolled sideways and showed only one and a half buttons, is replaced by a full-width "☰ Capitole" button (translated: Chapters, Chapitres, Kapitel). It opens a panel with all chapters in two columns (buttons at least 44 px high) and the links inside the chapter; it closes after a choice, with Escape, or when the screen becomes wider. The top bar on tablets and computers is unchanged.

## Changes in 1.8.2

- **National number 119** (reporting abuse, neglect or exploitation of a child) added next to 112 and 116 111, in the disclaimer and in the parents' note for "Prietenie și curaj". Source: Romanian news reports (Digi24, Euronews România), not an official site.

## Changes in 1.8.1

- **Contact line** in "Pentru părinți" → "Despre aplicație", translated into English, French and German.

## Changes in 1.8.0

- **Built from the current app (v1.13.0)** instead of v1.6.0. The fact-checked texts from the v1.12.x audit are included, for example on the processor and memory, AI training, touch screens, passwords, debit and credit cards, children's rights and the notes for parents.
- **Cross-references updated** to the edition's chapter names, for example "the chapter “The computer”, Mission 3".
- **The Home page shows the edition's version.**
- New and changed texts are translated into English, French and German.

## Changes in 1.7.1

- **Code samples follow the chosen language.** This covers the Python rules, Lumi's program and the colours, for example `score`, `lives` and `game_over` in English.
- **The notice is readable on the dark "Pentru părinți" header.**
- **The language selector shows the language name:** Română, English, Français, Deutsch. Before, Windows showed the flag emoji as letters, as in "FR FR".
- **Spacing fix:** the space in "0/43 étoiles" is back.

## Changes in 1.7.0

- Launch edition with 7 chapters, numbered 1–7.
- Language switch: Romanian, English, French and German. The translations were made by Claude and **have not been reviewed by a professional translator**.
- The notice "📣 Urmează și alte aventuri!".
- "Finalul părții …" now carries the right number in each chapter.
- Texts built by the games (hints, messages, the treasure map, family greetings) appear in the chosen language.

## Checks (03-Dec-2026, edition 1.8.0, automated, Chromium)

- 0 JavaScript errors in all 4 languages.
- 0 duplicate IDs and 0 broken anchors.
- No page overflow at 400 px.
- No Romanian text left in EN/FR/DE apart from proper names.
- All 31 Part 1 guide notions checked in all 4 languages.
- Offline mode, local fonts and the manifest work.

## Folder contents

| File | Purpose |
|---|---|
| `index.html` | The app, with the translations included |
| `manifest.webmanifest` | Name, colours and icons for installation |
| `sw.js` | Offline mode (service worker) |
| `icons/` | App icons |
| `fonts/` | Bundled fonts (SIL Open Font License 1.1, see `LICENSE-*.txt`) |
| `.nojekyll` | Tells GitHub Pages to publish the files as they are |

## Publishing on GitHub Pages

1. Create a **public** repository. On the free plan, Pages works only with public repositories.
2. Upload **the whole content of this folder** to the repository root, including `icons`, `fonts` and `.nojekyll`.
3. Open **Settings → Pages** and choose **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. After 1–2 minutes the app is at `https://ACCOUNT.github.io/REPOSITORY/`.

GitHub's menu names can change; see https://docs.github.com/pages.

## Updates

Rebuild with `lansare/build_lansare.py`, which writes a new cache name into `sw.js`, then upload the files again. Phones pick up the new version the next time the app opens online. The child's progress is kept.

## Disclaimer (summary)

The app is educational material, not a scientifically validated programme, and does not replace school, teachers or specialists. The bullying activities are discussion prompts. In an emergency call 112; in Romania, children can call Telefonul Copilului, 116 111, and abuse of a child can be reported to the national number 119.

Brand names mentioned belong to their owners and the app is not affiliated with them. These include Apple, Google, YouTube, Spotify, Scratch, Code.org, Minecraft, ChatGPT, Gemini, Copilot and WhatsApp.

Information about apps, ages and rules was checked on 4 November 2026; the emergency numbers and some age limits were checked again on 4 December 2026. It is not tracked live and may have changed.
