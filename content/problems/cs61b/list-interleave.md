---
id: list-interleave
title: Take turns
area: cs61b
type: write
topic: linked lists
pattern: build new or change links
difficulty: 2
minutes: 25
day: 17
runner: java
javaFile: day17/Interleave.java
javaTest: day17/InterleaveTest.java
---
## Prompt

Interleaving two lists means taking turns: one node from `a`, one from `b`, and so on. When one list runs out, the rest of the other follows. `1 -> 2 -> 3` and `8 -> 9` give `1 -> 8 -> 2 -> 9 -> 3`.

Write both versions in `day17/Interleave.java`. The empty list is `null`.

- `interleaveNew(a, b)` returns a list made of brand new nodes. Neither original changes, and the result shares no nodes with them.
- `interleaveInPlace(a, b)` relinks the nodes that already exist and returns the first one. You may not use `new`.

## Starter

```java
package day17;

/** Day 17: two lists take turns. The empty list is null. */
public class Interleave {

    /** Returns a new list that takes turns between a and b. Shares no nodes with a or b. */
    public static IntList interleaveNew(IntList a, IntList b) {
        throw new UnsupportedOperationException("TODO: interleaveNew");
    }

    /** Relinks the nodes of a and b so that they take turns. Returns the first node. Doesn't use new. */
    public static IntList interleaveInPlace(IntList a, IntList b) {
        throw new UnsupportedOperationException("TODO: interleaveInPlace");
    }
}
```

## Hint 1

After you take the first node of `a`, whose turn is it? Can you describe what is left as another call to the same method?

## Hint 2

Taking turns is the same as swapping the two arguments: after `a`'s first node comes the interleaving of `b` with the rest of `a`. If `a` is empty, the answer is what remains of `b`. For the new version, "what remains of `b`" has to be a copy.

## Hint 3

The in-place version changes one arrow in each call:

```java
a.rest = interleaveInPlace(b, a.rest);
```

Which base case has to come before this line?

## Solution

```java
package day17;

/** Day 17: two lists take turns. The empty list is null. */
public class Interleave {

    /** Returns a new list that takes turns between a and b. Shares no nodes with a or b. */
    public static IntList interleaveNew(IntList a, IntList b) {
        if (a == null && b == null) {
            return null;
        }
        if (a == null) {
            return new IntList(b.first, interleaveNew(null, b.rest));
        }
        return new IntList(a.first, interleaveNew(b, a.rest));
    }

    /** Relinks the nodes of a and b so that they take turns. Returns the first node. Doesn't use new. */
    public static IntList interleaveInPlace(IntList a, IntList b) {
        if (a == null) {
            return b;
        }
        a.rest = interleaveInPlace(b, a.rest);
        return a;
    }
}
```

## Why it works

Swapping the arguments does the turn-taking for you, so there is no need for a flag that says whose turn it is. Every call has one job: place one node, then hand over the rest.

In `interleaveInPlace`, `a.rest` is read as an argument before it is overwritten, so nothing is lost. In `interleaveNew`, returning `b` when `a` is empty would look right when printed, but the result would share nodes with `b`, and a later change to one would show up in the other.
