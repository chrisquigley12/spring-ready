---
id: check1-trace-static
title: "Checkpoint: shared or not?"
area: cs61b
type: trace
topic: static vs. instance
pattern: shared vs. per-object state
difficulty: 2
minutes: 7
day: 7
runner: none
answers:
  - ["3"]
  - ["1"]
  - ["4"]
  - ["2", "two"]
  - ["no", "false", "it can't", "cannot"]
---
## Prompt

Work on paper, without running anything.

```java
public class Door {
    static int opened = 0;
    int times = 0;

    public void open() {
        times += 1;
        opened += 1;
    }

    public static int total() {
        return opened;
    }
}
```

```java
Door front = new Door();
Door back = new Door();
Door same = front;
front.open();
back.open();
same.open();
front.open();
```

1. What is `front.times`?
2. What is `back.times`?
3. What does `Door.total()` return?
4. How many `Door` objects were made?
5. Could `total()` say `return times;` instead? (yes or no)

## Hint 1

Which variable has one copy for the whole class, and which has one copy per object?

## Hint 2

`same` isn't a third door. For each call to `open`, write down which object it changes. The shared variable grows on every call.

## Hint 3

For question 5: `Door.total()` is called on the class. If it needed `times`, whose `times` would it be?

## Solution

1. `3`
2. `1`
3. `4`
4. `2`
5. `no`

## Why it works

`times` lives in each object, so calls through `front` and `same` add to one box and calls through `back` add to another. `opened` lives in the class, so all four calls add to it. A static method has no `this`, so the plain name `times` means nothing there and the code wouldn't compile.
