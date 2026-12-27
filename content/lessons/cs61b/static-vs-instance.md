---
id: static-vs-instance
title: Static and instance
area: cs61b
day: 4
minutes: 12
summary: "What belongs to one object, what belongs to the whole class, and what main's old first line means."
links: [61b-textbook-ch02, 61b-lec02-slides-fa26, 61b-devjava-classes]
---
## Recall

Answer from memory. The lesson to check is "Writing a class" (Day 4).

1. What does a constructor have that other methods don't, and what does it lack?
2. When do you have to write `this.name` instead of `name`?

## Whose is it?

An **instance** variable belongs to one object. Ten objects have ten copies. A **static** variable belongs to the class. There is one copy, however many objects there are.

```java
public class Plant {
    static int count = 0;
    int height;

    public Plant(int height) {
        this.height = height;
        count += 1;
    }

    public void grow() {
        height += 1;
    }

    public static Plant taller(Plant a, Plant b) {
        if (b.height > a.height) {
            return b;
        }
        return a;
    }
}
```

```java
Plant x = new Plant(3);
Plant y = new Plant(5);
x.grow();
IO.println(x.height); // 4
IO.println(y.height); // 5
IO.println(Plant.count); // 2
IO.println(Plant.taller(x, y).height); // 5
```

```text
class Plant        x                 y
+-----------+      +-----------+     +-----------+
| count: 2  |      | height: 4 |     | height: 5 |
+-----------+      +-----------+     +-----------+
```

In Python, `count` would be a class attribute and `taller` a `@staticmethod`.

## Methods work the same way

An instance method is called on an object: `x.grow()`. Inside it, `this` is that object.

A static method is called on the class: `Plant.taller(x, y)`. There is no `this`, so it can only use what it is given and other static things.

To choose, ask: **does the question make sense without one particular object?** "Grow" needs a plant. "Which of these two is taller?" is given both plants. That is also why all your methods so far were static. `sumTo(5)` belongs to nobody.

## Now you can read main

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}
```

`public`: Java can call it from outside. `static`: no `Hello` object is needed. `void`: it returns nothing. `String[] args`: words typed after the program's name. Java 25 lets you leave most of this out, but past exams and most code online use the long form.

## Worked example

**Task:** each `Order` gets its own number: 1, 2, 3 and so on.

1. *What does one order remember?* Its number. That is an instance variable.
2. *Who knows the next number?* No single order can. The class has to: a static variable.
3. *When does it change?* Each time an order is made, so in the constructor.

```java
public class Order {
    private static int next = 1;
    private int number;

    public Order() {
        number = next;
        next += 1;
    }

    public int number() {
        return number;
    }
}
```

```java
Order a = new Order();
Order b = new Order();
IO.println(a.number()); // 1
IO.println(b.number()); // 2
```

4. *What if `number` were static too?* Both lines would print 2. All orders would share the last number.

## Your turn

For a `Song` class, decide which are static and which are instance: the title, how many songs exist, `play()`, the longer of two songs, the maximum length allowed for any song. Then do the static counter trace.

## Common mistakes

- **Using an instance variable in a static method.** The compiler says `non-static variable height cannot be referenced from a static context`. Ask which object's `height` you meant, and take that object as a parameter.
- **Making it static to silence that error.** The code compiles, but now every object shares one value. If changing one object changes them all, look for a stray `static`.
- **Calling an instance method on the class.** `Plant.grow()` doesn't compile. Which plant should grow?
