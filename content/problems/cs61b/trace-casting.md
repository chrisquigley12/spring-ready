---
id: trace-casting
title: Compile error, crash, or fine?
area: cs61b
type: trace
topic: casting
pattern: type of the variable, type of the object
difficulty: 2
minutes: 10
day: 15
runner: none
answers:
  - ["runs", "ok", "fine"]
  - ["compile error", "compiler error", "ce", "does not compile", "compilation error"]
  - ["compile error", "compiler error", "ce", "does not compile", "compilation error"]
  - ["runs", "ok", "fine"]
  - ["ClassCastException", "crash", "crashes", "re", "runtime error", "class cast exception", "exception"]
  - ["moo cow", "\"moo cow\""]
  - ["false", "no"]
links: [61b-textbook-old-casting]
---
## Prompt

```java
class Cow {
    String name() {
        return "cow";
    }
}

class LoudCow extends Cow {
    @Override
    String name() {
        return "moo " + super.name();
    }

    void shout() {
        IO.println("MOO");
    }
}
```

Two variables exist before each question:

```java
Cow quiet = new Cow();
Cow loud = new LoudCow();
```

For questions 1 to 5, answer `runs`, `compile error` or `ClassCastException`.

1. `Cow c = new LoudCow();`
2. `LoudCow c = new Cow();`
3. `loud.shout();`
4. `((LoudCow) loud).shout();`
5. `((LoudCow) quiet).shout();`
6. What does `loud.name()` return?
7. What is `quiet instanceof LoudCow`?

## Hint 1

Take each line twice. First pretend you are the compiler and can see only the types of the variables. Then, if it passed, run it and look at the objects.

## Hint 2

A `LoudCow` is a `Cow`, so an arrow to one fits in a `Cow` box. The reverse isn't allowed without a cast. A cast gets you past the compiler, but the running program still checks the object.

## Hint 3

`loud` and `quiet` have the same variable type, so the compiler treats them the same. They hold different kinds of object, so the running program doesn't.

## Solution

1. Runs.
2. Compile error. Not every cow is a loud cow.
3. Compile error. The variable's type is `Cow`, which has no `shout`.
4. Runs, and prints `MOO`.
5. `ClassCastException`. It compiles, but the object is a plain `Cow`.
6. `moo cow`. The object's version runs, and it calls the parent's version through `super`.
7. `false`

## Why it works

Questions 4 and 5 look the same to the compiler: both ask it to trust you. In question 4 you were right. In question 5 you weren't, and Java checked at the moment of the cast.

`instanceof` does the same check but answers `true` or `false`, so you can test before you cast.
