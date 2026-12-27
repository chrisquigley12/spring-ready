---
id: fill-constructor
title: Finish the Lamp class
area: cs61b
type: fill
topic: classes
pattern: write a class
difficulty: 1
minutes: 8
day: 4
runner: none
answers:
  - ["String"]
  - ["Lamp"]
  - ["this.room"]
  - ["this.brightness"]
  - ["void"]
  - ["brightness", "this.brightness"]
  - ["boolean"]
---
## Prompt

Here is the class in Python:

```python
class Lamp:
    def __init__(self, room, brightness):
        self.room = room
        self.brightness = brightness

    def brighten(self, amount):
        self.brightness += amount

    def is_on(self):
        return self.brightness > 0
```

Fill in the Java version.

## Starter

```java
public class Lamp {
    private __1__ room;
    private int brightness;

    public __2__(String room, int brightness) {
        __3__ = room;
        __4__ = brightness;
    }

    public __5__ brighten(int amount) {
        __6__ += amount;
    }

    public __7__ isOn() {
        return brightness > 0;
    }
}
```

## Hint 1

Java's version of `__init__` has a special name and no return type. What is it named after?

## Hint 2

Inside the constructor there are two things called `room`: the parameter and the instance variable. The plain name means the parameter. How does Python tell them apart?

## Hint 3

```java
this.room = room;
```

`brighten` gives nothing back. `isOn` gives back the result of a comparison. What are the Java words for those two types?

## Solution

```java
public class Lamp {
    private String room;
    private int brightness;

    public Lamp(String room, int brightness) {
        this.room = room;
        this.brightness = brightness;
    }

    public void brighten(int amount) {
        brightness += amount;
    }

    public boolean isOn() {
        return brightness > 0;
    }
}
```

## Why it works

`this` is Java's `self`, but you don't list it as a parameter, and you only need to write it when a parameter hides the instance variable. In `brighten` nothing else is called `brightness`, so the plain name is enough. In the constructor, `room = room` would copy the parameter to itself and leave the instance variable `null`.
