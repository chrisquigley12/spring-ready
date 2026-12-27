---
id: trace-equals
title: Same or equal?
area: cs61b
type: trace
topic: equals
pattern: override or overload
difficulty: 2
minutes: 8
day: 19
runner: none
answers:
  - ["false", "no"]
  - ["true", "yes"]
  - ["true", "yes"]
  - ["false", "no"]
  - ["false", "no"]
  - ["true", "yes"]
  - ["false", "no"]
links: [61b-textbook-ch11-4]
---
## Prompt

```java
class Coin {
    int cents;

    Coin(int cents) {
        this.cents = cents;
    }

    @Override
    public boolean equals(Object o) {
        if (o instanceof Coin other) {
            return cents == other.cents;
        }
        return false;
    }
}

class Stamp {
    int cents;

    Stamp(int cents) {
        this.cents = cents;
    }
}
```

```java
Coin a = new Coin(25);
Coin b = new Coin(25);
Coin c = a;
Stamp s = new Stamp(25);
Stamp t = new Stamp(25);
```

Give the value of each expression.

1. `a == b`
2. `a.equals(b)`
3. `a == c`
4. `a.equals(s)`
5. `a.equals(null)`
6. `List.of(a).contains(b)`
7. `List.of(s).contains(t)`

## Hint 1

How many coins and how many stamps exist? Which class wrote its own `equals`?

## Hint 2

`==` on objects asks "is this one object?" and can't be changed. `equals` runs the object's own version if there is one, and otherwise the version from `Object`, which is the same as `==`. `contains` uses `equals`.

## Hint 3

For questions 4 and 5, follow `equals` in `Coin` line by line. What does `o instanceof Coin other` give for a stamp? For `null`?

## Solution

1. `false`. Two objects.
2. `true`. Same cents.
3. `true`. One object with two names.
4. `false`. A stamp isn't a coin, so the `if` is skipped.
5. `false`. `null instanceof` anything is false.
6. `true`. `contains` uses the coin's `equals`.
7. `false`. `Stamp` never wrote one, so it gets the version from `Object`.

## Why it works

Questions 6 and 7 look alike, and the lists look alike. The only difference is six lines inside `Coin`. Library code such as `contains` was written long before your class, but it calls `equals` on your object, and the object's own version runs.

`instanceof` covers both odd cases, wrong type and `null`, so the body never needs a separate check for `null`.
