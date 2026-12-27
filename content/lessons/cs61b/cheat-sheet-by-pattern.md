---
id: cheat-sheet-by-pattern
title: Cheat sheet by pattern
area: cs61b
day: 24
minutes: 15
summary: "Match the words in a problem to the pattern that solves it, then write your own one-page version."
links: [61b-guide-exam-study-tips, 61b-exam-mt1-fa25, 61b-exam-mt1-sp25-refcard, 61b-exam-archive]
---
## Recall

Before you read on, take a blank page and write every pattern you remember from Days 1 to 23. Next to each one, name a problem that used it. Compare with the table afterwards.

## Words in the problem, pattern to try

| The problem says | Try |
|---|---|
| "returns a new list", "does not change" | Recursion that builds with `new` |
| "in place", "no `new`" | Move arrows. Stand on the node before |
| "removes", "inserts" in a linked list | A sentinel, and look one node ahead |
| "removes every" in an array | Read index and write index |
| "most", "first", "smallest" | Best so far |
| "how many of each" | A map from item to count |
| "the last few", "wraps around" | A circular array and `%` |
| "ordered by ... then by ..." | A comparator with an `if` for each rule |
| "works in a for-each loop" | `Iterable`, plus an inner iterator class |
| "skips", "only those that" with an iterator | Find the next item early |
| "two objects are equal when" | `equals(Object o)` with `instanceof` |
| "connected", "same group" | Disjoint sets |
| "every node", "height", "count" in a tree | Ask both sides, then combine |
| "smallest above", "in the range" in a BST | Follow one path, skip a side |

## Five checks before you hand it in

1. Empty, and one item.
2. The first position and the last position.
3. `null` items, and `equals` in place of `==`.
4. Is `size` updated on every path?
5. Did I change something I was told not to?

## Worked example

**Task:** "Return the word that appears most often in a list. If several tie, return the one that appears first."

1. *Mark the words.* "Most often" needs a count for each item: a map. "Most" is also best so far. "Ties: first" decides between `>` and `>=`.
2. *Two patterns, so two loops.* Count, then pick.
3. *How do I find the first of a tie?* Go through the original list the second time, since a `HashMap` has no useful order.

```java
static String mostCommon(List<String> words) {
    Map<String, Integer> counts = new HashMap<>();
    for (String w : words) {
        counts.put(w, counts.getOrDefault(w, 0) + 1);
    }
    String best = null;
    for (String w : words) {
        if (best == null || counts.get(w) > counts.get(best)) {
            best = w;
        }
    }
    return best;
}
```

```java
IO.println(mostCommon(List.of("b", "a", "a", "b", "c"))); // b
```

4. *Checks.* Empty list: returns `null`. One item: returns it. Θ(N) time, if map lookups are constant.

## Your turn

Write your own page. Use your words, not this table. One rule: next to each pattern, write the two or three lines of code that you keep forgetting. The act of writing it is what helps, more than having it.

Whether you may bring a sheet to an exam changes by term and by exam. The first midterm in Fall 2026 allowed none and handed out a reference sheet. Check the Spring 2027 site.

## Common mistakes

- **Copying full solutions onto the sheet.** You won't have time to search it. Write triggers and short lines.
- **Starting to code before naming the pattern.** Ten seconds of naming saves ten minutes of rewriting.
- **Only reading the sheet.** Cover the right column and see whether you can fill it in.
