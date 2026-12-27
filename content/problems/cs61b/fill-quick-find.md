---
id: fill-quick-find
title: Quick find
area: cs61b
type: fill
topic: disjoint sets
pattern: group numbers
difficulty: 1
minutes: 8
day: 21
runner: none
answers:
  - ["i"]
  - ["id[p] == id[q]", "id[q] == id[p]", "this.id[p] == this.id[q]"]
  - ["id[p]", "this.id[p]"]
  - ["id[q]", "this.id[q]"]
  - ["id[i] == oldId", "oldId == id[i]"]
  - ["newId"]
links: [61b-textbook-ch15]
---
## Prompt

In this version, `id[p]` is the number of the group that item `p` belongs to. At the start every item is alone. `connect` moves everyone in `p`'s group into `q`'s group. Fill in the blanks.

## Starter

```java
public class QuickFind {
    private int[] id;

    public QuickFind(int n) {
        id = new int[n];
        for (int i = 0; i < n; i += 1) {
            id[i] = __1__;
        }
    }

    public boolean isConnected(int p, int q) {
        return __2__;
    }

    public void connect(int p, int q) {
        int oldId = __3__;
        int newId = __4__;
        for (int i = 0; i < id.length; i += 1) {
            if (__5__) {
                id[i] = __6__;
            }
        }
    }
}
```

## Hint 1

If everyone starts alone, how many different group numbers do you need? What is an easy choice?

## Hint 2

Being connected means having the same group number. To join two groups, every member of one has to change its number, not just `p`. So the loop looks at every item and changes the ones that have the old number.

## Hint 3

```java
int oldId = id[p];
```

What could go wrong if the loop compared with `id[p]` each time, and not with this saved copy?

## Solution

```java
public class QuickFind {
    private int[] id;

    public QuickFind(int n) {
        id = new int[n];
        for (int i = 0; i < n; i += 1) {
            id[i] = i;
        }
    }

    public boolean isConnected(int p, int q) {
        return id[p] == id[q];
    }

    public void connect(int p, int q) {
        int oldId = id[p];
        int newId = id[q];
        for (int i = 0; i < id.length; i += 1) {
            if (id[i] == oldId) {
                id[i] = newId;
            }
        }
    }
}
```

## Why it works

The saved copy matters. The loop changes `id[p]` when it reaches `p`. If it compared with `id[p]` after that, it would be looking for the new number, and members of the old group that come after `p` would be left behind.

`isConnected` is one comparison, and `connect` always looks at all N items. The other versions trade some of the first for a lot of the second.
