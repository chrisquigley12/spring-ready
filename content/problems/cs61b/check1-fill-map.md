---
id: check1-fill-map
title: "Checkpoint: group words in a map"
area: cs61b
type: fill
topic: maps
pattern: group by key
difficulty: 2
minutes: 8
day: 7
runner: none
answers:
  - ["HashMap", "TreeMap"]
  - ["String"]
  - ["containsKey"]
  - ["ArrayList", "LinkedList"]
  - ["add", "addLast"]
---
## Prompt

Fill in the blanks on paper first. `groupByFirstLetter(["ant", "bee", "ape"])` returns `{a=[ant, ape], b=[bee]}`. No word is empty.

## Starter

```java
public static Map<Character, List<String>> groupByFirstLetter(List<String> words) {
    Map<Character, List<String>> groups = new __1__<>();
    for (__2__ word : words) {
        char letter = word.charAt(0);
        if (!groups.__3__(letter)) {
            groups.put(letter, new __4__<>());
        }
        groups.get(letter).__5__(word);
    }
    return groups;
}
```

## Hint 1

`Map` and `List` describe what a thing can do. You can't write `new Map<>()`. What do you write?

## Hint 2

The `if` makes sure there is a list for this letter before the last line uses it. How do you ask a map whether it has a key?

## Hint 3

`groups.get(letter)` is a list. In Python the whole body would be:

```python
if letter not in groups:
    groups[letter] = []
groups[letter].append(word)
```

## Solution

```java
public static Map<Character, List<String>> groupByFirstLetter(List<String> words) {
    Map<Character, List<String>> groups = new HashMap<>();
    for (String word : words) {
        char letter = word.charAt(0);
        if (!groups.containsKey(letter)) {
            groups.put(letter, new ArrayList<>());
        }
        groups.get(letter).add(word);
    }
    return groups;
}
```

## Why it works

`get` returns an arrow to the list that is in the map, so adding to it changes the map's list. You don't need to `put` it back. With counts you did, because a number has no inside to change.
