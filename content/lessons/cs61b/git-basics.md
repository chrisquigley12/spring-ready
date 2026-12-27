---
id: git-basics
title: Git, the part you need first
area: cs61b
day: 2
minutes: 12
summary: "Save snapshots of your work, read the history, and undo a change you haven't committed."
links: [61b-guide-git, 61b-guide-git-wtfs, 61b-lab04-fa26]
---
## Recall

Answer from memory. The lesson to check is "Set up Java, IntelliJ and Git on a Mac" (Day 1).

1. Which file tells IntelliJ which libraries the project needs?
2. Which three Git commands did you run in the practice project?

## What Git does

Git saves **snapshots** of a folder. Each snapshot is called a **commit**. It has a message, a date and an ID, and you can always go back to it. A folder that Git keeps track of is called a **repository**, or repo. The history sits in a hidden folder called `.git` on your own computer. Nothing goes online unless you push it.

CS 61B hands out and collects its assignments with Git, so these commands should feel ordinary before the term starts.

## Three places a change can be

```text
your files  --git add-->  staging area  --git commit-->  history
```

The **staging area** is the list of changes that will go into the next commit. That is why saving takes two commands: `add` chooses, and `commit` saves.

## The everyday loop

```bash
git status
git add .
git commit -m "Finish digit tools"
git log --oneline
```

- `git status` shows what changed and what is staged. Run it whenever you are unsure. It never changes anything.
- `git add .` stages every change in this folder and below it.
- `git commit -m "..."` saves the snapshot. Say what changed in a few words.
- `git log --oneline` lists the commits, newest first. Press `q` if it fills the screen.

## Look before you save

```bash
git diff
git restore src/main/java/day02/DigitTools.java
```

`git diff` shows the lines you changed since you last staged. A `+` line is new and a `-` line is gone. `git restore` puts one file back the way it was when you last staged or committed it. It throws away your changes to that file for good, so run `git diff` first.

## Worked example

**Task:** you finished `first-methods`, tried a change to it, and broke it.

1. *Where am I?* `git status` says `modified: src/main/java/day01/FirstMethods.java`.
2. *What did I change?* `git diff` shows the edited lines.
3. *Do I want any of it?* No. `git restore src/main/java/day01/FirstMethods.java`.
4. *Did it work?* `git status` says `nothing to commit, working tree clean`. The tests pass again.

That only worked because the good version had been committed. Commit whenever tests go from failing to passing.

## Later: a copy online

In the course you also use a copy of your repo on GitHub. `git push` sends your commits there and `git pull` brings new ones back. You don't need either for this practice project.

## Your turn

After the string tools problem, run `git status`, `git add .`, `git commit` with a message, and `git log --oneline`. How many commits do you have? Could you say what is in each one from its message alone?

## Common mistakes

- **Forgetting `-m`.** Git opens an editor and waits for a message. In nano, type one, then press Control-O, Return, and Control-X.
- **Committing without `add`.** You see `no changes added to commit`. Your work is still there. Add it and try again.
- **`fatal: not a git repository`.** You are in the wrong folder. Check with `pwd` and `cd` into the project.
- **Copying a fix you don't understand from the web.** Some Git commands erase history. The course guide says to stop and ask first, and never to force push.
