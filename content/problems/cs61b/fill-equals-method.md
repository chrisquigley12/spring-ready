---
id: fill-equals-method
title: Equal playing cards
area: cs61b
type: fill
topic: equals
pattern: instanceof, then compare fields
difficulty: 1
minutes: 8
day: 19
runner: none
answers:
  - ["Object o"]
  - ["o instanceof PlayingCard other", "(o instanceof PlayingCard other)"]
  - ["rank == other.rank", "other.rank == rank", "this.rank == other.rank", "other.rank == this.rank"]
  - ["suit.equals(other.suit)", "other.suit.equals(suit)", "this.suit.equals(other.suit)", "other.suit.equals(this.suit)", "Objects.equals(suit, other.suit)", "Objects.equals(other.suit, suit)", "Objects.equals(this.suit, other.suit)"]
  - ["false"]
  - ["rank + \" of \" + suit", "this.rank + \" of \" + this.suit"]
---
## Prompt

Two playing cards are equal when they have the same rank and the same suit. Printing a card should look like `7 of hearts`. `suit` is never `null`. Fill in the blanks. Compare the rank first, then the suit. Use `o` and `other` as the names of your variables.

## Starter

```java
public class PlayingCard {
    private int rank;
    private String suit;

    public PlayingCard(int rank, String suit) {
        this.rank = rank;
        this.suit = suit;
    }

    @Override
    public boolean equals(__1__) {
        if (__2__) {
            return __3__ && __4__;
        }
        return __5__;
    }

    @Override
    public String toString() {
        return __6__;
    }
}
```

## Hint 1

What types of thing might someone pass to `equals`? Which type covers all of them?

## Hint 2

First ask whether you were given a card, and get a variable of the right type at the same time. Then compare field by field. One field is a number and one is an object, so they need different comparisons.

## Hint 3

The test that checks the type and names the result looks like this, for a class called `Dog`:

```java
if (o instanceof Dog uddaDog)
```

## Solution

```java
public class PlayingCard {
    private int rank;
    private String suit;

    public PlayingCard(int rank, String suit) {
        this.rank = rank;
        this.suit = suit;
    }

    @Override
    public boolean equals(Object o) {
        if (o instanceof PlayingCard other) {
            return rank == other.rank && suit.equals(other.suit);
        }
        return false;
    }

    @Override
    public String toString() {
        return rank + " of " + suit;
    }
}
```

## Why it works

If the parameter were `PlayingCard`, the method would only share a name with the one in `Object`, and `@Override` would refuse to compile. With `Object`, it replaces the original, so `contains` and test assertions use it too.

`other.rank` is private, but this code is inside `PlayingCard`, and a class can see the private fields of any object of its own type.
