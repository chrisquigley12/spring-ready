---
id: java-classes
title: Writing a class
area: cs61b
day: 4
minutes: 12
summary: "Instance variables, constructors, this and private, next to the same class in Python."
links: [61b-textbook-ch02, 61b-devjava-classes, 61b-lec02-slides-fa26]
---
## Recall

Answer from memory. The lessons to check are both from Day 3.

1. How do you make an empty list of strings in Java?
2. What does `map.get(key)` return when the key is missing?
3. In Python, what is `self`?

## The same class twice

```python
class Mug:
    def __init__(self, owner, size):
        self.owner = owner
        self.size = size
        self.filled = 0

    def pour(self, amount):
        self.filled = min(self.size, self.filled + amount)

    def is_full(self):
        return self.filled == self.size

m = Mug("Ada", 300)
m.pour(200)
print(m.is_full())
```

```java
public class Mug {
    private String owner;
    private int size;
    private int filled;

    public Mug(String owner, int size) {
        this.owner = owner;
        this.size = size;
        this.filled = 0;
    }

    public void pour(int amount) {
        filled = Math.min(size, filled + amount);
    }

    public boolean isFull() {
        return filled == size;
    }
}
```

```java
Mug m = new Mug("Ada", 300);
m.pour(200);
IO.println(m.isFull()); // false
m.pour(200);
IO.println(m.isFull()); // true
```

Four differences:

- **Instance variables are declared** at the top, with types. In Python they appear when `__init__` assigns them.
- **The constructor** has the class's name and no return type. You call it with `new`.
- **`this` is `self`**, but it isn't in the parameter list. You can leave it out when nothing else has the same name. In the constructor, the parameter `size` hides the variable `size`, so `this.size` is needed.
- **`private`** means only code inside this class can use the name. `public` means anyone can.

## Why private

If `filled` were public, any code could write `m.filled = 9000` and break the rule that a mug never holds more than its size. With `private`, every change goes through `pour`, so the rule only has to be right in one place. The usual habit is private variables and public methods.

## Worked example

**Task:** write a `Counter` that starts at 0, goes up by 1 on `press()`, and goes back to 0 on `reset()`. `best()` returns the highest value it ever reached.

1. *What must one object remember between calls?* The current count and the best so far. Those are two instance variables.
2. *What are their starting values?* Both 0. The constructor sets them.
3. *What does each method change?* `press` changes the count and maybe the best. `reset` changes only the count. `best` changes nothing and returns a number.

```java
public class Counter {
    private int count;
    private int best;

    public Counter() {
        count = 0;
        best = 0;
    }

    public void press() {
        count += 1;
        if (count > best) {
            best = count;
        }
    }

    public void reset() {
        count = 0;
    }

    public int best() {
        return best;
    }
}
```

```java
Counter c = new Counter();
c.press();
c.press();
c.reset();
c.press();
IO.println(c.best()); // 2
```

## Your turn

Add a method `undo()` that takes back the last `press()`. What should it do when the count is already 0? Does `best` change? Decide before you write it.

## Common mistakes

- **`size = size;` in the constructor.** The parameter is copied to itself and the instance variable stays 0. The code compiles, and your tests see 0 or `null`.
- **`public void Mug(...)`.** With a return type it is an ordinary method, not a constructor. `new Mug("Ada", 300)` then says the constructor can't be applied to those types.
- **Declaring again in the constructor.** `int size = size;` or `List<String> names = new ArrayList<>();` inside it makes a new local variable. The instance variable stays `null`, and the first method that uses it throws `NullPointerException`.
