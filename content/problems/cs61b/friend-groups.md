---
id: friend-groups
title: Friend groups
area: cs61b
type: write
topic: disjoint sets
pattern: merge smaller into bigger
difficulty: 3
minutes: 30
day: 21
runner: java
javaFile: day21/FriendGroups.java
javaTest: day21/FriendGroupsTest.java
---
## Prompt

People at an event make friends, and friends of friends count as one group. `FriendGroups` in `day21/FriendGroups.java` keeps track. People are named by strings, and can arrive at any time.

- `arrive(name)` adds a person in a group of their own. If they are already here, it does nothing.
- `befriend(a, b)` joins the groups of `a` and `b`. If they are already in one group, it does nothing. Throw `IllegalArgumentException` if either person hasn't arrived.
- `sameGroup(a, b)` returns whether they are in one group. Same exception.
- `groupSize(name)` returns how many people are in this person's group, including them. Same exception.
- `groupCount()` returns the number of groups.

**The design.** Keep a map from each person to a `List<String>` of everyone in their group. All members of a group map to **the same list object**. `befriend` moves the members of the **smaller** group into the bigger group's list. `sameGroup`, `groupSize` and `groupCount` don't use loops.

This isn't the parent array from the lesson. It is a different way to get the same behavior, and it uses what you know about aliasing.

## Starter

```java
package day21;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** Day 21: keeps track of who is in the same group of friends. */
public class FriendGroups {

    /** Each person's group. Everyone in a group maps to the same list object. */
    private Map<String, List<String>> groupOf = new HashMap<>();
    // Add another field if it helps.

    /** Adds a person in a group of their own. Does nothing if they are already here. */
    public void arrive(String name) {
        throw new UnsupportedOperationException("TODO: arrive");
    }

    /** Joins the groups of a and b. Throws IllegalArgumentException if either hasn't arrived. */
    public void befriend(String a, String b) {
        throw new UnsupportedOperationException("TODO: befriend");
    }

    /** Returns true if a and b are in one group. Throws IllegalArgumentException if either hasn't arrived. */
    public boolean sameGroup(String a, String b) {
        throw new UnsupportedOperationException("TODO: sameGroup");
    }

    /** Returns how many people are in this person's group. Throws IllegalArgumentException if they aren't here. */
    public int groupSize(String name) {
        throw new UnsupportedOperationException("TODO: groupSize");
    }

    /** Returns the number of groups. */
    public int groupCount() {
        throw new UnsupportedOperationException("TODO: groupCount");
    }
}
```

## Hint 1

If two people share one list object, how can you test whether they are in the same group without looking inside the list?

## Hint 2

`arrive` makes a list with one name in it. `befriend` finds both lists and works out which is smaller. For each person in the smaller list, two things happen: they are added to the bigger list, and the map is updated so that they point at it. A counter goes up in `arrive` and down in `befriend`.

## Hint 3

```java
for (String person : smaller) {
    bigger.add(person);
    // and what else has to change for this person?
}
```

Is `==` or `equals` the right test for "the same group"? Which one looks at every name?

## Solution

```java
package day21;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** Day 21: keeps track of who is in the same group of friends. */
public class FriendGroups {

    /** Each person's group. Everyone in a group maps to the same list object. */
    private Map<String, List<String>> groupOf = new HashMap<>();
    private int groupCount = 0;

    /** Adds a person in a group of their own. Does nothing if they are already here. */
    public void arrive(String name) {
        if (groupOf.containsKey(name)) {
            return;
        }
        List<String> group = new ArrayList<>();
        group.add(name);
        groupOf.put(name, group);
        groupCount += 1;
    }

    /** Joins the groups of a and b. Throws IllegalArgumentException if either hasn't arrived. */
    public void befriend(String a, String b) {
        List<String> smaller = find(a);
        List<String> bigger = find(b);
        if (smaller == bigger) {
            return;
        }
        if (smaller.size() > bigger.size()) {
            List<String> temp = smaller;
            smaller = bigger;
            bigger = temp;
        }
        for (String person : smaller) {
            bigger.add(person);
            groupOf.put(person, bigger);
        }
        groupCount -= 1;
    }

    /** Returns true if a and b are in one group. Throws IllegalArgumentException if either hasn't arrived. */
    public boolean sameGroup(String a, String b) {
        return find(a) == find(b);
    }

    /** Returns how many people are in this person's group. Throws IllegalArgumentException if they aren't here. */
    public int groupSize(String name) {
        return find(name).size();
    }

    /** Returns the number of groups. */
    public int groupCount() {
        return groupCount;
    }

    /** Returns the list for this person's group, or throws if they haven't arrived. */
    private List<String> find(String name) {
        List<String> group = groupOf.get(name);
        if (group == null) {
            throw new IllegalArgumentException(name + " hasn't arrived");
        }
        return group;
    }
}
```

## Why it works

A shared list means every member sees the change at once. Adding a name to the bigger list updates the group for everyone already in it, and only the people who move need a new arrow in the map.

Moving the smaller group is the same idea as weighted quick union. A person moves only when their group at least doubles in size, so each person moves at most log₂ N times. If you always moved `a`'s group, one popular group could be moved again and again.
