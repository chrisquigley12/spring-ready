---
id: java-lists-and-maps
title: Lists and maps
area: cs61b
day: 3
minutes: 12
summary: "Java's growable list and dictionary, and how to count things with a map."
links: [61b-devjava-collections, 61b-api-list, 61b-api-map, 61b-lec03-slides-fa26, 61b-textbook-ch03]
---
## Recall

Answer from memory. The lesson to check is "Arrays" (Day 3).

1. What can a Python list do that a Java array can't?
2. Why does `for (int x : a) { x = 0; }` leave `a` unchanged?

## A list that grows

```python
names = []
names.append("Ada")
names.append("Lin")
names[0] = "Eve"
print(names[0], len(names), "Lin" in names)
```

```java
List<String> names = new ArrayList<>();
names.add("Ada");
names.add("Lin");
names.set(0, "Eve");
IO.println(names.get(0)); // Eve
IO.println(names.size()); // 2
IO.println(names.contains("Lin")); // true
```

`List<String>` says what is inside. `ArrayList` is the kind of list you are making. Square brackets don't work on lists. Use `get` and `set`.

In a normal class you need imports at the very top of the file, under the `package` line:

```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
```

IntelliJ offers to add them when it doesn't know a name.

## int and Integer

The angle brackets need an object type, and `int` isn't one. Write `Integer` there. Java converts between the two for you.

```java
List<Integer> nums = new ArrayList<>();
nums.add(7);
int first = nums.get(0);
IO.println(first + 1); // 8
```

The others are `Double`, `Boolean` and `Character`.

## A dictionary

```java
Map<String, Integer> ages = new HashMap<>();
ages.put("Ada", 36);
ages.put("Ada", 37);
IO.println(ages.get("Ada")); // 37
IO.println(ages.containsKey("Lin")); // false
IO.println(ages.get("Lin")); // null
for (String name : ages.keySet()) {
    IO.println(name + " " + ages.get(name)); // Ada 37
}
```

`put` is `d[key] = value`. A missing key gives `null` instead of a `KeyError`. Like the order of a set, the order of the keys isn't something to rely on.

## Worked example

**Task:** given a list of dice rolls, return a map from each roll to how often it came up.

In Python:

```python
def tally(rolls):
    counts = {}
    for r in rolls:
        if r not in counts:
            counts[r] = 0
        counts[r] += 1
    return counts

print(tally([3, 5, 3]))
```

1. *What types are the key and the value?* Both are whole numbers: `Map<Integer, Integer>`.
2. *What happens the first time?* Put in a 0, so that there is something to add to.
3. *What happens every time?* Read, add 1, put it back. Java has no `counts[r] += 1`.

```java
public static Map<Integer, Integer> tally(List<Integer> rolls) {
    Map<Integer, Integer> counts = new HashMap<>();
    for (int r : rolls) {
        if (!counts.containsKey(r)) {
            counts.put(r, 0);
        }
        counts.put(r, counts.get(r) + 1);
    }
    return counts;
}
```

4. *Edge?* An empty list gives an empty map, not `null`.

## Your turn

Change the worked example so that it takes a list of words and tells you how many start with each letter. What is the key's type? Which two lines change?

## Common mistakes

- **`Map<String, int>`.** The compiler says `unexpected type`. Use `Integer`.
- **Using `get` before checking.** `int n = counts.get("missing");` throws a `NullPointerException`, because `null` can't become an `int`.
- **`new List<>()`.** The message is `List is abstract; cannot be instantiated`. Write `new ArrayList<>()`.
- **Removing while looping.** Calling `names.remove(...)` inside `for (String s : names)` usually throws `ConcurrentModificationException`.
