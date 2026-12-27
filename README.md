# Spring Ready

**Live site:** <https://chrisquigley12.github.io/spring-ready/>

A 24-day study site for the winter break before Spring 2027 at UC Berkeley: December 26, 2026 to January 18, 2027, three hours a day. It prepares for CS 61B (data structures in Java) and Data C8 (data science in Python), and keeps interview practice going.

Open it and **Today** says what to do next. Problems ask for an attempt before they show any help. Progress stays in your browser.

It isn't an official Berkeley site. Course details come from the Fall 2026 offerings and are labeled that way, because the Spring 2027 sites weren't up when this was written.

## Run it

You need Node 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Add `?date=2027-01-05` to the address to see the site as it looks on another day.

## Edit the content

Everything you read on the site is in `content/`. No component code is involved.

| To change | Edit |
|---|---|
| A day's blocks, minutes or minimum version | `content/plan.json` |
| A lesson | `content/lessons/<area>/<id>.md` |
| A problem, its hints or solution | `content/problems/<area>/<id>.md` |
| Flashcards | `content/cards/*.json` |
| Links | `content/links/*.json` |
| Reference sheets and checklists | `content/reference/`, `content/checklists/` |

Then check it:

```bash
npm run content -- --check
```

This catches unknown ids, days that don't add up to 180 minutes, minimum days that don't add up to 45, and missing hints. The build runs the same check, so a mistake can't reach the live site. `scripts/schema.ts` has the exact format and `CLAUDE.md` has the writing rules.

A Java problem also needs a stub in `java/starter/`, tests next to it, and a solution in `java/solutions/`.

## Test it

| Command | Checks |
|---|---|
| `npm test` | Planning, streak, review and import logic |
| `npm run test:e2e` | The site in a real browser, including offline and accessibility |
| `npm run test:python` | Every Python solution and lesson example, in the runtime the site uses |
| `npm run links` | Every external link |
| `mvn test` in `java/solutions` | Every Java solution (needs JDK 25 and Maven) |

## How it's published

Pushing to `main` runs the checks in `.github/workflows/site.yml`, then publishes to GitHub Pages. The link check reports separately and doesn't block publishing, so a course site going down can't stop a fix.

## Your progress

Progress is saved in your browser's `localStorage`, so it survives new versions but not clearing site data or switching browsers. Use **Settings → Export** weekly.

## Decisions

- **React and Vite**, because almost every page is interactive. Content is still plain Markdown and JSON.
- **Java runs in IntelliJ, not on the page.** That is how CS 61B works. The practice project uses JUnit 6 and Truth, like the course library.
- **Python runs on the page** with Pyodide and the real `datascience` library. Interactive maps and plotly charts are left out. The first run downloads about 45 MB, then works offline.
- **No early solutions to course work.** Practice problems are original and avoid current homework, labs and projects, which may be reused for credit.
- **Missed days don't double up.** Must-do blocks move into later days in place of lower-priority ones. Java stays in order, so later topics slide back and the lowest-value work drops off the end. Checkpoints wait until the topics they test have been covered. The site lists what moved and what was dropped.
- **Hard interview problems are left out** to protect time for Java.

## Re-check when the Spring 2027 course sites are up

- Every link labeled Fall 2026 or Spring 2026.
- JDK version and setup steps for CS 61B.
- Topic order, midterm dates and format for both courses.
- Policies on AI tools, reusing earlier work, and lateness.
