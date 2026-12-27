---
id: fill-intlist-append
title: Join two lists
area: cs61b
type: fill
topic: linked lists
pattern: change arrows vs. build new nodes
difficulty: 2
minutes: 10
day: 9
runner: none
answers:
  - ["b"]
  - ["p.rest != null", "null != p.rest"]
  - ["p.rest"]
  - ["a"]
  - ["a.first"]
  - ["joined(a.rest, b)"]
compareWith:
  id: fill-intlist-size
  because: one version walks a pointer and the other trusts the call on the rest
---
## Prompt

Both methods return the values of `a` followed by the values of `b`. The first changes `a`. The second doesn't.

## Starter

```java
/** Hooks b onto the end of a by changing a's last node. Returns the start of the joined list. */
public static IntList joinInPlace(IntList a, IntList b) {
    if (a == null) {
        return __1__;
    }
    IntList p = a;
    while (__2__) {
        p = p.rest;
    }
    __3__ = b;
    return __4__;
}

/** Returns a joined list without changing a. New nodes hold a's values, and the last one points to b. */
public static IntList joined(IntList a, IntList b) {
    if (a == null) {
        return b;
    }
    return new IntList(__5__, __6__);
}
```

## Hint 1

To hook something onto the end, where must `p` be when the loop stops: on the last node, or past it?

## Hint 2

The loop that counts nodes ran until `p` was `null`. Here that is one step too far, because `null` has no `rest` to change. Stop while `p` is still a real node. For `joined`, make a node for `a`'s first value. What should come after it?

## Hint 3

```java
while (p.rest != null) {
    p = p.rest;
}
```

In `joined`, the rest of the answer is the rest of `a` joined with `b`. Which method does that?

## Solution

```java
public static IntList joinInPlace(IntList a, IntList b) {
    if (a == null) {
        return b;
    }
    IntList p = a;
    while (p.rest != null) {
        p = p.rest;
    }
    p.rest = b;
    return a;
}

public static IntList joined(IntList a, IntList b) {
    if (a == null) {
        return b;
    }
    return new IntList(a.first, joined(a.rest, b));
}
```

## Why it works

`joinInPlace` changes one arrow, so it needs the last node itself. Setting `p = b` would move only the variable. `joined` never assigns to a `rest` that already exists. It calls `new` once per value of `a`, so `a` is safe. It does share `b`'s nodes, so a later change to `b` would show up in the result.

Both this and `fill-intlist-size` come in two shapes because one version walks a pointer and the other trusts the call on the rest.
