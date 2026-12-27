---
id: trace-override-overload
title: "Older exam puzzle: override and overload"
area: cs61b
type: trace
topic: interfaces
pattern: overriding and overloading
difficulty: 3
minutes: 10
day: 14
runner: none
answers:
  - ["cat meets pet", "\"cat meets pet\""]
  - ["cat meets cat", "\"cat meets cat\""]
  - ["cat meets pet", "\"cat meets pet\""]
  - ["cat meets pet", "\"cat meets pet\""]
  - ["dog meets pet", "\"dog meets pet\""]
  - ["no", "n", "false", "it does not compile", "compile error", "compiler error", "does not compile"]
links: [61b-lec12-slides-fa26, 61b-exam-mt1-fa23]
---
## Prompt

**Optional extra practice.** Fall 2026 listed this kind of question as out of scope. It is here because older midterms include it (Fall 2023, for example). Skip it if you are short of time.

Use the two steps in "In older exams" from today's second lesson.

```java
interface Pet {
    String meet(Pet other);
}

class Cat implements Pet {
    @Override
    public String meet(Pet other) {
        return "cat meets pet";
    }

    public String meet(Cat other) {
        return "cat meets cat";
    }
}

class Dog implements Pet {
    @Override
    public String meet(Pet other) {
        return "dog meets pet";
    }
}
```

This code runs:

```java
Pet p = new Cat();
Cat c = new Cat();
Dog d = new Dog();
```

What does each call return? For question 6, answer yes or no.

1. `p.meet(c)`
2. `c.meet(c)`
3. `c.meet(p)`
4. `c.meet(d)`
5. `d.meet(c)`
6. Does `String s = c.meet("cat");` compile?

## Hint 1

`Cat` has two methods called `meet`. Which one overrides something, and which one only shares the name?

## Hint 2

First, cover up every `new` and look only at the types on the left. List the signatures the variable's type has, and pick the one that fits the argument's variable type. Only then look at the object.

## Hint 3

In question 1, `p` has static type `Pet`. `Pet` knows exactly one `meet`, and it takes a `Pet`. So that signature is chosen before the program runs.

## Solution

1. `cat meets pet`. `Pet` only has `meet(Pet)`, and `Cat` overrides it.
2. `cat meets cat`. `Cat` has both, and `meet(Cat)` is the closer fit.
3. `cat meets pet`. The argument variable has type `Pet`.
4. `cat meets pet`. A `Dog` isn't a `Cat`, but it is a `Pet`.
5. `dog meets pet`
6. No. A `String` isn't a `Pet`.

## Why it works

Question 1 surprises people, because both objects are cats and a `meet(Cat)` method exists. But the choice between overloads is made by the compiler, which only knows that `p` is a `Pet`. When the program runs, Java looks for `Cat`'s version of `meet(Pet)`, not for a better fit.

Overriding is settled by the object. Overloading is settled by the variables.
