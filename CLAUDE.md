# Spring Ready: project conventions

A static study site: 24 days, 3 hours a day, December 26, 2026 to January 18, 2027, preparing for CS 61B (Java) and Data C8 (Python) at UC Berkeley, plus interview practice.

## Rules that are never broken

1. **Privacy.** The site and repo are public. Never add a name, grade, score, email or personal detail. Never describe how the reader is doing or what they find hard. Personal notes live only in the reader's browser.
2. **Accuracy.** Never invent a URL, date, policy, exam question or staff statement. Every link goes in `content/links/` after someone has opened it and confirmed it is the right page. If something isn't known, say so.
3. **Every code sample runs.** Java compiles on JDK 25 and passes its tests. Python passes in Pyodide.
4. **Original work.** Link to course materials and summarize in your own words. Write original problems. Never publish a solution to a current CS 61B homework, lab or project, or a problem so close to one that solving it here is solving it there.
5. **Attempt first.** Never reveal an answer outside `## Solution` or `## Why it works`. Hints lead there without giving it away.
6. **Past terms are labeled.** Links carry a `term`. Text that depends on a past offering says so.

## Where things are

| Path | What |
|---|---|
| `content/plan.json` | The 24 days: blocks, minimum days, checkpoints, reteach versions |
| `content/lessons/<area>/<id>.md` | Lessons |
| `content/problems/<area>/<id>.md` | Problems with hints and solutions |
| `content/cards/*.json` | Flashcards |
| `content/links/*.json` | Every external link, with the date it was checked |
| `content/reference/*.md` | One-page reference sheets |
| `content/checklists/*.json` | Checklists (ethics course, first week) |
| `scripts/schema.ts` | The exact shape of all of the above |
| `java/starter/` | The practice project: stubs plus all tests. Offered as a zip on the site |
| `java/solutions/` | Solved versions. Uses the starter's tests |
| `src/` | The app |

## Commands

- `npm run dev`: compile content and start the site
- `npm run content -- --check`: check content only
- `npm test`, `npm run test:e2e`, `npm run test:python`
- `cd java/solutions && mvn test`: all solutions must pass
- `cd java/starter && mvn test-compile`: stubs must compile

## Writing content

Reader: someone who knows Python and is new to Java. Write to "you". Plain words, short sentences, no filler, no pep talk, no emoji. Say what something is before naming it. Explain Java by comparing it with Python they already know.

**Lesson** (`content/lessons/<area>/<id>.md`), about 350 to 700 words:
1. `## Recall` first: 2 or 3 questions to answer from memory, about earlier days. No answers given; say which lesson to check.
2. One idea per section, each with a small runnable example. For Java, show the Python next to it when that helps.
3. `## Worked example`: a full problem, with the thinking shown step by step.
4. `## Your turn`: the same shape with parts removed, or a short prompt that leads into the day's problems.
5. `## Common mistakes`: 2 to 4, each with what you would see happen.

No links in the text. List link ids in frontmatter; the site shows them under the lesson. Code fences are `java`, `python`, `bash`, `json`, `xml` or `text`. All `python` blocks in one lesson run together, top to bottom, so they must work that way (use `text` for output or for code that fails on purpose). For Data C8 the site has already run `from datascience import *`, `import numpy as np` and `import matplotlib.pyplot as plt`.

**Problem** (`content/problems/<area>/<id>.md`): frontmatter, then these sections in order: `## Prompt`, `## Starter`, `## Tests` (Python write only), `## Hint 1`, `## Hint 2`, `## Hint 3`, `## Solution`, `## Why it works`.
- `write`: Starter is the stub. Java also needs the stub in `java/starter/src/main/java/`, tests in `java/starter/src/test/java/`, and the solution in `java/solutions/src/main/java/`. In the Markdown, Starter and Solution show whole files, including the `package` line, so they can be pasted. Stubs throw `UnsupportedOperationException("TODO: name")`. Tests cover empty, one element, `null` and leaves where they apply.
- `trace`: Prompt has the code and numbered questions. `answers` holds one list of accepted answers per question. Matching ignores case and spaces.
- `fill`: Starter has blanks `__1__`, `__2__`; `answers` holds one list of accepted answers per blank. Include every reasonable spelling (`i++`, `i += 1`, `i = i + 1`).
- Hint 1 asks a question that points at the idea. Hint 2 gives the plan in words. Hint 3 shows part of the code, never all of it.
- Why it works ends with a comparison when `compareWith` is set: "Both are ___ because ___."

**Card**: one fact per card. The front is a question that has one answer.
