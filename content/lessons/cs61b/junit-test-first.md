---
id: junit-test-first
title: Write the test first
area: cs61b
day: 8
minutes: 12
summary: "What a JUnit test looks like, how to read a failing one, and how to choose inputs that catch mistakes."
links: [61b-textbook-ch05, 61b-lec05-slides-fa26, 61b-truth, 61b-junit-current-guide]
---
## Recall

Answer from memory. The lessons to check are "Arrays" (Day 3) and "Equality and null" (Day 5).

1. Which inputs usually break an array method?
2. How do you check that two arrays hold the same values?
3. Look at any test file you have run. What do all its test methods have in common?

## A test is a small method

In 61A you used doctests: an example call and the answer you expect. A JUnit test is the same idea in its own class. **JUnit** finds and runs the tests. **Truth** gives you `assertThat`.

```java
import static com.google.common.truth.Truth.assertThat;

import org.junit.jupiter.api.Test;

public class AbsTest {

    @Test
    public void negativeBecomesPositive() {
        int actual = Math.abs(-4);
        assertThat(actual).isEqualTo(4);
    }
}
```

- `@Test` marks a method JUnit should run. Without it, the method is skipped silently.
- The method is `public void` and takes nothing. It passes if it reaches the end.
- The name says what should be true.
- `assertThat(actual).isEqualTo(expected)`: what the code gave goes first.

More checks you will use: `isTrue()`, `isFalse()`, `isNull()`, `isNotEqualTo(x)`. For a list, there is `containsExactly(1, 2).inOrder()`. Arrays of numbers work with `isEqualTo` too. For a `double`, write `isWithin(1e-9).of(2.5)`.

## Reading a failure

Suppose the method under test returned 1:

```text
expected: 2
but was : 1
    at day08.CountTest.evenFirst(CountTest.java:14)
```

`expected` is what the test wanted. `but was` is what your code gave. The last line names the test and its line. An **exception** looks different. It has a name, such as `NullPointerException`, and a list of lines. Click the first line that is in your own code.

Fix one failure at a time, starting with the simplest input.

## Why before?

Writing tests first makes you decide what the method should do. If you can't write the expected answer, you don't understand the problem yet, and that is cheap to find out now. It also stops you from testing what the code does instead of what it should do.

Pick one input for each of these:

1. An ordinary case.
2. The smallest input: empty, one item, 0, `null` if it's allowed.
3. The edges of any rule: exactly at a limit, first position, last position.
4. Negative numbers and ties.
5. If the method shouldn't change its input, a check that it didn't.

## Worked example

**Task:** `toNearestTen(n)` rounds a non-negative number to the nearest ten. 5 rounds up.

1. *Tests first.* Ordinary: 14 gives 10, 18 gives 20. Smallest: 0 gives 0. Edges of the rule: 15 gives 20, and 20 stays 20.

```java
import static com.google.common.truth.Truth.assertThat;

import org.junit.jupiter.api.Test;

public class RoundingTest {

    @Test
    public void roundsDownAndUp() {
        assertThat(Rounding.toNearestTen(14)).isEqualTo(10);
        assertThat(Rounding.toNearestTen(18)).isEqualTo(20);
    }

    @Test
    public void fiveRoundsUp() {
        assertThat(Rounding.toNearestTen(15)).isEqualTo(20);
    }

    @Test
    public void exactTensStayTheSame() {
        assertThat(Rounding.toNearestTen(0)).isEqualTo(0);
        assertThat(Rounding.toNearestTen(20)).isEqualTo(20);
    }
}
```

2. *Run them.* They should fail. A test that passes before the code exists is testing nothing.
3. *Now the code.* Adding 5 pushes 15 to 20 and 14 only to 19. Int division then drops the last digit.

```java
public class Rounding {
    public static int toNearestTen(int n) {
        return (n + 5) / 10 * 10;
    }
}
```

4. *Run again.* All three pass. If you had written `n / 10 * 10`, which tests would have caught it?

## Your turn

A method `longest(String[] words)` returns the longest word, and the first one wins a tie. Write down five inputs and their expected answers. Don't write the method.

## Common mistakes

- **Expected and actual swapped.** The test still passes and fails at the right times, but the message has the numbers the wrong way around.
- **Testing only the example you were given.** A method that starts its loop at 1 can pass that and fail on the first position.
- **Many asserts in one test.** The first failure stops the method, so you don't see the others. Keep a test to one idea.
