---
id: word-counts
title: Three uses for a map
area: cs61b
type: write
topic: maps
pattern: tally in a map
difficulty: 2
minutes: 20
day: 3
runner: java
javaFile: day03/WordCounts.java
javaTest: day03/WordCountsTest.java
---
## Prompt

Write three methods in `day03/WordCounts.java`. A `Map` is Java's dictionary.

- `countByLength(["to", "be", "or", "not"])` is `{2=3, 3=1}`: three words have length 2, one has length 3.
- `firstPositions(["go", "bears", "go"])` is `{go=0, bears=1}`.
- `keyWithLargestValue({tea=4, milk=9})` is `"milk"`. Return `null` for an empty map.

## Starter

```java
package day03;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** Day 3: maps from words to numbers and from numbers to counts. */
public class WordCounts {

    /**
     * Returns a map from each word length to how many words have that length.
     * For ["to", "be", "or", "not"] the map is {2=3, 3=1}. Lengths nobody has are left out.
     */
    public static Map<Integer, Integer> countByLength(List<String> words) {
        throw new UnsupportedOperationException("TODO: countByLength");
    }

    /**
     * Returns a map from each word to the position where it first appears.
     * For ["go", "bears", "go"] the map is {go=0, bears=1}.
     */
    public static Map<String, Integer> firstPositions(List<String> words) {
        throw new UnsupportedOperationException("TODO: firstPositions");
    }

    /** Returns a key with the largest value. If there is a tie, any of the tied keys is fine. Returns null for an empty map. */
    public static String keyWithLargestValue(Map<String, Integer> counts) {
        throw new UnsupportedOperationException("TODO: keyWithLargestValue");
    }
}
```

## Hint 1

Write `countByLength` in Python first. What do you do the first time you see a length, and what do you do after that?

## Hint 2

`map.get(key)` returns `null` when the key is missing, so ask `map.containsKey(key)` first. `firstPositions` needs the index, so use a counting loop with `words.get(i)`. Only store a word if it isn't there yet. `keyWithLargestValue` is "best so far" again, over `map.keySet()`.

## Hint 3

```java
Map<Integer, Integer> counts = new HashMap<>();
for (String word : words) {
    if (counts.containsKey(word.length())) {
        // add 1 to the old count and store it
    }
    // and if it isn't there?
}
return counts;
```

For `keyWithLargestValue`, starting the best key at `null` handles the empty map for free. What has to be checked before you compare?

## Solution

```java
package day03;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** Day 3: maps from words to numbers and from numbers to counts. */
public class WordCounts {

    /**
     * Returns a map from each word length to how many words have that length.
     * For ["to", "be", "or", "not"] the map is {2=3, 3=1}. Lengths nobody has are left out.
     */
    public static Map<Integer, Integer> countByLength(List<String> words) {
        Map<Integer, Integer> counts = new HashMap<>();
        for (String word : words) {
            int length = word.length();
            if (counts.containsKey(length)) {
                counts.put(length, counts.get(length) + 1);
            } else {
                counts.put(length, 1);
            }
        }
        return counts;
    }

    /**
     * Returns a map from each word to the position where it first appears.
     * For ["go", "bears", "go"] the map is {go=0, bears=1}.
     */
    public static Map<String, Integer> firstPositions(List<String> words) {
        Map<String, Integer> positions = new HashMap<>();
        for (int i = 0; i < words.size(); i += 1) {
            String word = words.get(i);
            if (!positions.containsKey(word)) {
                positions.put(word, i);
            }
        }
        return positions;
    }

    /** Returns a key with the largest value. If there is a tie, any of the tied keys is fine. Returns null for an empty map. */
    public static String keyWithLargestValue(Map<String, Integer> counts) {
        String best = null;
        for (String key : counts.keySet()) {
            if (best == null || counts.get(key) > counts.get(best)) {
                best = key;
            }
        }
        return best;
    }
}
```

## Why it works

`put` replaces the old value, so counting is "read, add 1, put back". In `firstPositions` you want the opposite: the first value should stay, so you skip words that are already there. In `keyWithLargestValue`, `best == null ||` lets the first key in whatever its value is, so negative values work.
