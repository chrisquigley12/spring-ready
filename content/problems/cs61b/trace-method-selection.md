---
id: trace-method-selection
title: Whose method runs?
area: cs61b
type: trace
topic: interfaces
pattern: overriding
difficulty: 2
minutes: 12
day: 14
runner: none
answers:
  - ["beep", "\"beep\""]
  - ["door: beep", "\"door: beep\""]
  - ["ring ring", "\"ring ring\""]
  - ["phone here", "\"phone here\""]
  - ["phone here", "\"phone here\""]
  - ["no", "n", "false", "it does not compile", "does not compile", "compile error", "compiler error"]
  - ["2", "two"]
links: [61b-textbook-ch09]
---
## Prompt

```java
interface Alarm {
    String noise();

    default String report() {
        return "door: " + noise();
    }

    default int volume() {
        return noise().length() / 2;
    }
}

class Buzzer implements Alarm {
    @Override
    public String noise() {
        return "beep";
    }
}

class Phone implements Alarm {
    @Override
    public String noise() {
        return "ring ring";
    }

    @Override
    public String report() {
        return "phone here";
    }

    public void unlock() {
        IO.println("open");
    }
}
```

This code runs:

```java
Alarm a = new Buzzer();
Alarm b = new Phone();
Alarm c = b;
```

1. What does `a.noise()` return?
2. What does `a.report()` return?
3. What does `b.noise()` return?
4. What does `b.report()` return?
5. What does `((Alarm) new Phone()).report()` return?
6. Does `c.unlock();` compile? Answer yes or no.
7. Now `c = a;` runs. What does `c.volume()` return?

## Hint 1

For each call, ask two separate questions. Does the variable's type have this method? What kind of object is it?

## Hint 2

If the object's class has its own version, that one runs. If not, the default from the interface runs. When a default method calls another method, ask the same question again about the same object.

## Hint 3

`a` holds a `Buzzer`, which has no `report` of its own. So the default runs, and inside it `noise()` is called on a `Buzzer`.

## Solution

1. `beep`
2. `door: beep`
3. `ring ring`
4. `phone here`
5. `phone here`. The cast changes what you may ask for, not the object.
6. No. `c` has type `Alarm`, and `Alarm` has no `unlock`.
7. `2`. The object is now a `Buzzer`, `"beep"` has 4 characters, and 4 / 2 is 2.

## Why it works

There are two jobs, done at two different times. The compiler checks that the variable's type has the method. The running program picks the version that belongs to the object. Question 6 is about the first job, and the others are about the second.

A default method doesn't change the object it runs on. When `report` calls `noise`, it is still the same buzzer, so it gets the buzzer's noise.
