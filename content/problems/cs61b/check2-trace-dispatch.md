---
id: check2-trace-dispatch
title: "Checkpoint 2: whose method?"
area: cs61b
type: trace
topic: interfaces
pattern: overriding
difficulty: 2
minutes: 10
day: 16
runner: none
answers:
  - ["12", "12.0"]
  - ["6", "6.0"]
  - ["small", "\"small\""]
  - ["huge", "\"huge\""]
  - ["40", "40.0"]
  - ["line 2", "2", "second", "line two", "the second", "b.sides()"]
---
## Prompt

Work on paper, without running anything.

```java
interface Room {
    int area();

    default int tiles(int perTile) {
        return area() / perTile;
    }

    default String label() {
        if (tiles(2) > 10) {
            return "big";
        }
        return "small";
    }
}

class Closet implements Room {
    @Override
    public int area() {
        return 12;
    }
}

class Hall implements Room {
    private int length;

    Hall(int length) {
        this.length = length;
    }

    @Override
    public int area() {
        return length * 10;
    }

    @Override
    public String label() {
        return "huge";
    }

    public int sides() {
        return 4;
    }
}
```

```java
Room a = new Closet();
Room b = new Hall(8);
```

What does each call return?

1. `a.area()`
2. `a.tiles(2)`
3. `a.label()`
4. `b.label()`
5. `b.tiles(2)`

6. Exactly one of these two lines does not compile. Which one: line 1 or line 2?

```java
int x = b.area();
int y = b.sides();
```

## Hint 1

For each call, which class made the object? Does that class have its own version of the method?

## Hint 2

If there is no version in the class, use the default. Inside a default method, every call goes back to the same object, so ask the question again.

## Hint 3

`a.label()` runs the default. It calls `tiles(2)`, also a default, which calls `area()` on a `Closet`.

## Solution

1. `12`
2. `6`
3. `small`, because 6 is not greater than 10.
4. `huge`
5. `40`. `Hall` didn't override `tiles`, so the default runs with the hall's area of 80.
6. Line 2. `b` has type `Room`, and `Room` has no `sides`.

## Why it works

A default method is shared code with gaps in it. Each object fills the gaps with its own methods. `tiles` is written once and gives 6 for one room and 40 for the other, because `area()` inside it means "this object's area".

The compiler never looks at which object `b` holds, so it can only allow what every `Room` can do.
