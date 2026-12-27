---
id: git-and-junit
title: Git and JUnit on one page
area: cs61b
summary: "The commands for saving work, the shape of a test, and how to read a failure."
---
## Git: save your work

```bash
git status
git add .
git commit -m "Say what changed"
git log --oneline
```

| I want to | Command |
|---|---|
| see what changed since I last staged | `git diff` |
| see what is staged | `git diff --staged` |
| take a file out of the staging area | `git restore --staged FILE` |
| throw away my changes to a file | `git restore FILE` (they are gone for good) |
| start tracking a folder | `git init` |
| copy a repo from GitHub | `git clone ADDRESS` |
| send commits to GitHub | `git push origin main` |
| get commits from GitHub | `git pull origin main` |

Commit when a test goes from failing to passing. Don't run a command you found online until you know what it does, and never force push in a course repo.

| Git says | It means |
|---|---|
| `nothing to commit, working tree clean` | everything is saved |
| `no changes added to commit` | you skipped `git add` |
| `not a git repository` | you are in the wrong folder |

## JUnit: the shape of a test

```java
import static com.google.common.truth.Truth.assertThat;

import org.junit.jupiter.api.Test;

public class MaxTest {

    @Test
    public void worksWithNegatives() {
        int actual = Math.max(-3, -8);
        assertThat(actual).isEqualTo(-3);
    }
}
```

In IntelliJ, the green arrow beside the class runs every test. The one beside a method runs only that test. Choose Debug instead of Run to stop at breakpoints.

## Truth: common checks

| Check | Code |
|---|---|
| equal, arrays included | `assertThat(actual).isEqualTo(expected);` |
| true or false | `assertThat(x > 0).isTrue();` |
| nothing there | `assertThat(x).isNull();` |
| the very same object | `assertThat(a).isSameInstanceAs(b);` |
| decimals | `assertThat(x).isWithin(1e-9).of(2.5);` |
| a list, in order | `assertThat(list).containsExactly(1, 2).inOrder();` |
| with your own message | `assertWithMessage("empty list").that(x).isEqualTo(0);` |

## Read a failure

```text
expected: 2
but was : 1
    at day08.CountTest.evenFirst(CountTest.java:14)
```

1. `but was` is what your code gave.
2. The line that names your test file tells you which check failed.
3. For an exception, click the first line that is in your own code.
4. `UnsupportedOperationException: TODO` means the method isn't written yet.

## Inputs worth testing

- an ordinary case
- empty, one item, 0
- `null`, if it's allowed
- the first and last positions
- exactly at a limit, and ties
- negative numbers
- the input afterward: changed, or left alone?
