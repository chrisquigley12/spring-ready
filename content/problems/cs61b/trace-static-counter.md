---
id: trace-static-counter
title: One shared variable
area: cs61b
type: trace
topic: static vs. instance
pattern: shared vs. per-object state
difficulty: 2
minutes: 8
day: 4
runner: none
answers:
  - ["1"]
  - ["15"]
  - ["25"]
  - ["3"]
  - ["3"]
---
## Prompt

Draw one box for `sold`. Then draw a separate box for each object.

```java
public class Ticket {
    static int sold = 0;
    int number;
    int price;

    public Ticket(int price) {
        sold += 1;
        number = sold;
        this.price = price;
    }

    public void discount() {
        price -= 5;
    }
}
```

```java
Ticket a = new Ticket(20);
Ticket b = new Ticket(30);
a.discount();
Ticket c = b;
c.discount();
c = new Ticket(10);
```

At the end, what is

1. `a.number`
2. `a.price`
3. `b.price`
4. `c.number`
5. `Ticket.sold`

## Hint 1

How many times does `new` run? That is how many Ticket objects exist. How many copies of `sold` exist?

## Hint 2

Each object keeps the `number` it was given when it was made. `c = b` makes no new ticket. After it, `c` and `b` name the same one.

## Hint 3

The calls to `discount` change two different tickets. The first changes the one `a` points to. For the second, ask which object `c` points to **at that moment**, not at the end.

## Solution

1. `1`
2. `15`
3. `25`
4. `3`
5. `3`

## Why it works

`sold` belongs to the class, so every constructor call adds to the same variable. `number` and `price` belong to each object. When `c.discount()` ran, `c` and `b` were the same ticket, so `b.price` dropped. Pointing `c` at a new ticket afterward doesn't undo that.
