---
id: static-vs-dynamic-type
title: What an interface variable can hold
area: cs61b
day: 14
minutes: 15
summary: "A variable's type limits what you can ask for. The object decides what happens."
links: [61b-textbook-ch09, 61b-lec09-slides-fa26, 61b-lec12-slides-fa26, 61b-textbook-old-casting]
---
## Recall

Answer from memory. The lesson to check is "Interfaces" (today) and "References and the golden rule" (Day 5).

1. After `Dog a = new Dog(); Dog b = a;`, how many dogs are there?
2. What does `@Override` ask the compiler to check?

## The box and what is in it

A variable is a box with a type. The box can hold an arrow to any object that **is a** kind of that type. A class that implements an interface counts.

```java
interface Animal {
    String sound();

    default String greet() {
        return "The animal says " + sound();
    }
}

class Dog implements Animal {
    @Override
    public String sound() {
        return "woof";
    }

    void fetch() {
        IO.println("got it");
    }
}

class Fish implements Animal {
    @Override
    public String sound() {
        return "...";
    }

    @Override
    public String greet() {
        return "The fish stares";
    }
}
```

`Animal a = new Dog();` is fine, because a dog is an animal. `Dog d = new Animal();` is not. There is no such object.

## The object's own method runs

When you call a method through an interface variable, Java looks at the object, not the variable. If the object's class wrote its own version, that version runs.

```java
Animal a = new Dog();
IO.println(a.sound()); // woof
IO.println(a.greet()); // The animal says woof
a = new Fish();
IO.println(a.greet()); // The fish stares
```

Look at the second line. `Dog` doesn't have its own `greet`, so the default runs. That default calls `sound()`, and the object is still a dog, so you get the dog's `sound`.

Python works the same way: it looks up the method on the object. The difference in Java is the next part.

## The variable limits what you can ask

The compiler sees only the variable's type. `Animal` has no `fetch`, so this doesn't compile, even though the object is a dog:

```java
Animal a = new Dog();
a.fetch();
```

```text
error: cannot find symbol
  symbol:   method fetch()
  location: variable a of type Animal
```

## A cast means "trust me"

If you know more than the compiler does, you can say so. `(Dog) a` tells it to treat the arrow as pointing at a `Dog`. The object isn't changed or converted.

```java
Animal a = new Dog();
((Dog) a).fetch(); // got it
```

If you are wrong, you find out while the program runs, with a `ClassCastException`. To check first, use `instanceof`. It tests the object and gives you a new variable of the right type:

```java
Animal a = new Fish();
if (a instanceof Dog d) {
    d.fetch();
} else {
    IO.println("not a dog"); // not a dog
}
```

You will use this in `equals` on Day 19. Elsewhere, needing a cast often means the interface is missing a method.

## Worked example

**Task:** what does this print?

```java
List<Animal> zoo = List.of(new Fish(), new Dog());
for (Animal a : zoo) {
    IO.println(a.sound());
}
```

1. *Does it compile?* `Animal` has `sound()`. Yes.
2. *First item:* the object is a fish, and `Fish` has its own `sound`. It prints `...`.
3. *Second item:* the object is a dog. It prints `woof`.

## In older exams

Fall 2026 lectures skipped this part and listed it as out of scope, but published midterms from Fall 2023 have puzzles about it. Read it once, then move on. Re-check the scope on the Spring 2027 site.

Those exams call the variable's type the **static type** and the object's type the **dynamic type**. They mix overriding with overloading. The rule has two steps:

1. **When compiling**, Java looks only at static types, for the variable before the dot and for the arguments. It picks one signature.
2. **When running**, Java looks at the dynamic type of the object before the dot. If that class overrides *exactly the signature picked in step 1*, its version runs.

The arguments' dynamic types are never used.

## Your turn

Write `Cat`, which implements `Animal` and doesn't override `greet`. Predict what `new Cat().greet()` returns before you run it.

## Common mistakes

- **Thinking the variable's type picks the method.** `Animal a = new Fish()` still gives you the fish's `greet`.
- **Casting to make an error go away.** The code compiles, then stops with `ClassCastException` when it runs.
- **Expecting a cast to change the object.** A dog cast to `Animal` still says `woof`.
