---
id: fill-junit-test
title: Finish a test class
area: cs61b
type: fill
topic: testing
pattern: arrange, act, assert
difficulty: 1
minutes: 8
day: 8
runner: none
answers:
  - ["@Test", "Test"]
  - ["assertThat"]
  - ["isEqualTo"]
  - ["void"]
  - ["10"]
  - ["0"]
---
## Prompt

`Clamp.clamp(x, low, high)` returns `x` pushed into the range from `low` to `high`. For example, `clamp(12, 0, 10)` is 10. Fill in its tests.

## Starter

```java
import static com.google.common.truth.Truth.assertThat;

import org.junit.jupiter.api.Test;

public class ClampTest {

    __1__
    public void insideTheRangeStaysTheSame() {
        int actual = Clamp.clamp(5, 0, 10);
        __2__(actual).__3__(5);
    }

    @Test
    public __4__ aboveTheRangeBecomesHigh() {
        assertThat(Clamp.clamp(99, 0, 10)).isEqualTo(__5__);
    }

    @Test
    public void belowTheRangeBecomesLow() {
        assertThat(Clamp.clamp(-3, 0, 10)).isEqualTo(__6__);
    }
}
```

## Hint 1

How does JUnit know which methods in a class are tests and which are helpers?

## Hint 2

The actual value goes in the first parentheses and the expected value in the second. A test method hands nothing back. It either finishes or fails.

## Hint 3

The two imports at the top are there because two of the blanks use them. One is a static method and the other marks a method.

## Solution

```java
import static com.google.common.truth.Truth.assertThat;

import org.junit.jupiter.api.Test;

public class ClampTest {

    @Test
    public void insideTheRangeStaysTheSame() {
        int actual = Clamp.clamp(5, 0, 10);
        assertThat(actual).isEqualTo(5);
    }

    @Test
    public void aboveTheRangeBecomesHigh() {
        assertThat(Clamp.clamp(99, 0, 10)).isEqualTo(10);
    }

    @Test
    public void belowTheRangeBecomesLow() {
        assertThat(Clamp.clamp(-3, 0, 10)).isEqualTo(0);
    }
}
```

## Why it works

Each test covers one kind of input: inside, above, below. If you forget `@Test`, nothing fails. The method just never runs, which is worse. If you put the expected value first, the test still passes and fails at the right times, but the message has the two numbers the wrong way around.
