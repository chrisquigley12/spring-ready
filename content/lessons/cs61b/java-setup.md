---
id: java-setup
title: Set up Java, IntelliJ and Git on a Mac
area: cs61b
day: 1
minutes: 15
summary: Install the tools CS 61B uses, open the practice project, and run your first test.
links: [61b-hw01-setup-fa26, 61b-intellij-download, 61b-guide-intellij-wtfs, 61b-guide-terminal, 61b-policies-fa26]
---
## Recall

Answer from memory.

1. In a terminal, which command shows the folder you are in? Which one changes it?
2. When you run a Python file, is there a separate step before the code starts?

## What you are installing

These steps follow the Fall 2026 setup homework, minus the parts that need enrollment. Check them again on the Spring 2027 site when it is up.

| Tool | What it does |
|---|---|
| Git | Saves snapshots of your code |
| JDK 25 | Compiles and runs Java |
| IntelliJ IDEA | The editor the course uses, with a debugger and a test runner |

Skip the section form, Beacon, the course repository and the submission. They are for enrolled students.

## 1. Git

The course asks for at least 40 GB of free disk space for everything. Open Terminal with Command-Space, type `Terminal`, and press Return. Then run:

```bash
xcode-select --install
git --version
```

The first command opens a window. Say yes and wait. If it says the tools are already installed, go on. The second should print a version number.

Tell Git who you are, using your own name and email. Your commits will carry them:

```bash
git config --global user.name "your name"
git config --global user.email "your email"
git config --global init.defaultBranch main
git config --global pull.rebase false
git config --global core.editor "nano -w"
```

## 2. IntelliJ

Download IntelliJ IDEA from JetBrains. On a Mac with an M-series chip, choose Apple Silicon. Drag it to Applications and open it.

Open **Settings** (Command-comma):

- **Plugins > Marketplace:** install Java Visualizer. It draws box-and-pointer diagrams.
- **Editor > General > Code Completion > Inline:** clear the box for inline completion with language models, if you have it. Suggested code would do your practice for you.
- Don't install AI Assistant or Copilot. In Fall 2026, AI tools were not allowed to read or write course code.

## 3. The practice project

Download the practice project from this site and unzip it. Put it in its own folder, not inside a future course repository.

1. Choose **File > Open** and pick the folder that contains `pom.xml`. Trust the project if asked.
2. Wait for the progress bar at the bottom. The first time, IntelliJ downloads the test libraries, so you need to be online.
3. Choose **File > Project Structure > Project**. Set the SDK to 25. If 25 isn't in the list, choose **Download JDK**, version 25.

`pom.xml` lists the libraries the project needs. A tool called Maven reads it. IntelliJ has Maven built in, so you install nothing else.

## Worked example

**Task:** run one test and read what it says.

1. In the project panel, open `src/test/java/day01/FirstMethodsTest`.
2. Click the green arrow next to `public class FirstMethodsTest` and choose Run.
3. All three tests fail with `UnsupportedOperationException: TODO`. That is right: nothing is written yet, and it shows the tools work.
4. The code you will write is in `src/main/java/day01/FirstMethods`. Tests live under `test`, your code under `main`.

## Your turn

Save the untouched project as your first Git snapshot. In Terminal, type `cd` and a space, drag the project folder onto the window, and press Return. Then:

```bash
git init
git add .
git commit -m "Start the practice project"
```

Tomorrow's Git lesson explains each command.

## Common mistakes

- **Opening the wrong folder.** If there are no green arrows and `src` looks plain gray, you probably opened the folder above or below the one with `pom.xml`. Close the project and open the right one.
- **The wrong JDK.** `release version 25 not supported` means the project uses an older JDK. Set the SDK to 25 again.
- **`Cannot resolve symbol 'Test'`.** The libraries didn't download. Go online, right-click `pom.xml`, and choose the Maven option that syncs or reloads the project.
