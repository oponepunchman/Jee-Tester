# JEE Tester

A free, single-page **JEE Main practice platform** that runs entirely in your browser. Import your own question bank, practise chapter-wise or by year, take timed sessions, review your mistakes and track your progress. There is no server and no account is required. Your data stays on your device unless you choose to back it up.

It is also an installable **PWA**, so it works offline once loaded.

## Features

| Tab | What it does |
| --- | --- |
| **Dashboard** | Overview of your progress, chapter-wise performance and weak topics. |
| **Practice** | Full, subject-wise, chapter-wise or custom practice, plus mock tests. Filter by status (unattempted, wrong, bookmarked and so on) and by **one or more years**. |
| **Sessions** | Resume unfinished sessions. Progress is auto-saved. |
| **Timer** | Focus/study timer with layouts and an optional music source. |
| **Question Bank** | Browse, search, edit, bookmark and add notes to questions. Deleted chapters go to a trash you can restore from. |
| **History** | Past sessions with scores and per-question review. |
| **Data & Backup** | Import and export questions, full backups, Google Drive cloud backup, and AI keys. |
| **Flashcards** | Spaced-repetition cards with decks, plus Anki import and export. |
| **Settings** | Theme and other preferences. |

Other highlights:

- **Question types:** single-correct (MCQ), multiple-correct and numerical (with accepted ranges and tolerance).
- **JEE marking:** configurable marks per type (default +4 / −1).
- **Maths rendering:** LaTeX through KaTeX, bundled in `katex/` so it works offline. If KaTeX can't load, a built-in fallback renderer is used.
- **Solutions:** step-by-step solutions on questions that have them. Optional AI helpers (Groq coach and Gemini detailed solutions) use *your own* API key, stored only in your browser and never included in backups.
- **Safe storage:** data is saved to IndexedDB with a localStorage mirror, plus a one-time safety copy of your bank.

## Getting started

### Use it online
Host the folder on any static host (GitHub Pages, Netlify, Vercel and so on) and open the URL. On Chrome, Edge or Android, use *Install app* to add it to your device.

### Run it locally
Service workers and Google sign-in need `http(s)`, so serve the folder rather than opening the file directly:

```bash
# any static server works
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly with `file://` still works for practice, but offline caching and cloud backup are unavailable.

## Adding questions

The app ships with an empty bank. Go to **Data & Backup** and import a JSON file of questions. Each question looks roughly like this:

```json
{
  "id": "phy-elec-2020-s6e-136",
  "subject": "Physics",
  "chapter": "Electrostatics",
  "topic": "Gauss's law",
  "type": "mcq",
  "year": 2020,
  "origNum": "Q136",
  "text": "Consider the force F on a charge q due to a charged shell ...",
  "options": ["...", "...", "...", "..."],
  "answer": "B",
  "solution": { "formula": "...", "steps": ["...", "..."] }
}
```

- `type` is `mcq`, `multi` or `numerical`.
- `answer` is a letter (`"B"`), an array for `multi` (`["A","C"]`), or a number for `numerical` (optionally with `answerRange: [min, max]`).
- Question text and options accept HTML and LaTeX. Use `$...$` for inline maths and `$$...$$` for display maths.
- `year` is a number such as `2020`. The Practice year filter reads this field.
- Fields such as `text2`, `diagramSvg` and `solution.whyOthersWrong` are optional.

Use **Export** to see the exact format the app produces and match it.

## Practising by year

In **Practice**, pick a mode and scope, then use **Which years?** to select any number of years. With nothing selected, all years are included. The counts on each year and the *Start* button update with your subject, chapter and status filters.

## Backup and sync

- **Export / import:** download a full JSON backup at any time.
- **Google Drive backup:** optional, stored in the app-data folder of your own Drive. It needs the page to be served over `http(s)`.
- **Anki:** import and export flashcards.

## Project structure

```
index.html        The whole app (HTML, CSS and JS)
sw.js             Service worker for offline use
manifest.json     PWA manifest
icon-192.png      App icons
icon-512.png
katex/            Bundled KaTeX for maths rendering
```

After changing files, bump `VERSION` in `sw.js` so installed copies pick up the update.

## Troubleshooting

- **Maths shows as raw `$...$`:** KaTeX hasn't loaded. Check that the `katex/` folder is deployed next to `index.html`.
- **Text cut off after a `<` sign (for example `$r<R$`):** the app escapes stray `<` characters automatically. If something still looks wrong, check the question's raw text for an unclosed tag.
- **Changes don't appear after an update:** the service worker is serving a cached copy. Bump `VERSION` in `sw.js`, or hard-refresh.
- **Lost data:** check the one-time safety copy and the trash in **Data & Backup**, or restore from a backup file.

## Privacy

Everything is stored locally in your browser. Nothing is sent anywhere unless you turn on an optional feature (Google Drive backup, Groq or Gemini AI), and then only to that provider using your own credentials.

## Disclaimer

This is an independent practice tool and is not affiliated with the NTA or JEE. Use only question content you have the right to use.
