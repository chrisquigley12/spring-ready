---
id: extends-and-super
title: Extending a class
area: cs61b
day: 15
minutes: 10
summary: "Build a class on top of another class with extends, and reuse its code with super."
links: [61b-lec17-slides-fa26, 61b-textbook-old-extends, 61b-devjava-inheritance]
---
## Recall

Answer from memory. The lesson to check is "What an interface variable can hold" (Day 14).

1. `Animal a = new Dog();`. Whose `sound()` runs when you call `a.sound()`?
2. What happens when you cast an object to a type it doesn't have?

This is a small topic. Fall 2026 reached `extends` in Lecture 17, near the middle of the term. Learn to read it, then put your time into the next lesson.

## extends is class Dog(Animal)

`implements` connects a class to an interface. `extends` connects a class to another class, and it brings code along: every field and method of the parent.

```python
class Account:
    def __init__(self, cents):
        self.cents = cents

    def describe(self):
        return f"{self.cents} cents"

class Savings(Account):
    def __init__(self, cents, rate):
        super().__init__(cents)
        self.rate = rate

    def describe(self):
        return super().describe() + " in savings"
```

```java
class Account {
    int cents;

    Account(int cents) {
        this.cents = cents;
    }

    String describe() {
        return cents + " cents";
    }
}

class Savings extends Account {
    double rate;

    Savings(int cents, double rate) {
        super(cents);
        this.rate = rate;
    }

    @Override
    String describe() {
        return super.describe() + " in savings";
    }
}
```

`super(cents)` runs the parent's constructor. `super.describe()` runs the parent's version of a method you overrode.

```java
Account a = new Savings(500, 0.04);
IO.println(a.describe()); // 500 cents in savings
```

The same rule as with interfaces: the object's own version runs.

## Every class extends something

A class with no `extends` gets `extends Object` for free. That is where `toString` and `equals` come from, which you will write on Day 19.

A class can extend only one class, but it can implement many interfaces.

## Worked example

**Task:** `CountingList` is an `ArrayList` that also remembers how many times `add` was called, even if items are removed later.

1. *What do I reuse?* Everything in `ArrayList`. So extend it.
2. *What is new?* One field.
3. *What changes?* `add` must do its old job and then count.

```java
class CountingList<T> extends ArrayList<T> {
    int adds = 0;

    @Override
    public boolean add(T x) {
        adds += 1;
        return super.add(x);
    }
}
```

4. *What if I leave out `super.`?* `add` would call itself, and again, until the program stops with a `StackOverflowError`.

## Your turn

Write `Checking`, which extends `Account` and has a `describe` that puts "checking: " in front of the parent's text.

## Common mistakes

- **No `super(...)` call when the parent's constructor needs arguments.** The compiler says the constructor `cannot be applied to given types`.
- **Using a parent's `private` field.** It exists in the object, but your class can't name it: `has private access`.
- **Repeating the parent's field in the child.** You get two fields with one name, and each class changes its own.
