---
id: d8-chance
title: Finding chances
area: data8
day: 14
minutes: 11
summary: Three rules for exact chances, and how to check an answer by simulation.
links: [d8-cit-9-5-finding-probabilities, d8-lec-chance]
---
## Recall

1. What are the three steps for collecting simulated results? (Day 13, Random choices and repeating.)
2. Is `np.random.choice(x, 5)` with or without replacement? (Day 13, same lesson.)

## Equally likely outcomes

A chance is a number from 0 to 1. When all outcomes are equally likely:

chance of an event = outcomes that make it happen ÷ all outcomes

A die shows an even number with chance 3/6.

## And: multiply

The chance that A happens **and then** B happens is the chance of A times the chance of B *given that A happened*.

Two tickets are drawn without replacement from a box with 3 red and 2 blue. Both are red with chance:

```python
print(3/5 * 2/4)
```

```text
0.3
```

The second factor is 2/4 because one red ticket is gone. If you put the first ticket back, it would be 3/5 again.

## Or: add, if they can't both happen

If an event can happen in different ways that never overlap, add their chances. One red and one blue can come as red-blue or blue-red:

```python
print(round(3/5 * 2/4 + 2/5 * 3/4, 3))
```

```text
0.6
```

If the ways **can** overlap, adding counts the overlap twice. The chance that at least one of two dice shows a 6 is not 1/6 + 1/6.

## At least one: use the opposite

"At least one" has many cases. Its opposite, "none", has one case. So find the chance of none and subtract it from 1.

```python
print(round(1 - (5/6) ** 2, 4))
```

```text
0.3056
```

## Worked example

**Task:** a bus is late with chance 0.2 each day, whatever happened on other days. What is the chance it is late at least once in 5 days?

1. *Which words matter?* "At least once". Use the opposite.
2. *Chance of never late?* On time each day with chance 0.8, five days in a row: 0.8 to the 5th.
3. *Subtract from 1.*

```python
exact = 1 - 0.8 ** 5
print(round(exact, 3))
```

```text
0.672
```

4. *Check by simulating.* One trial is 5 days. Then count the trials with at least one late day.

```python
day = make_array('late', 'on time', 'on time', 'on time', 'on time')
late_weeks = 0
for i in np.arange(5000):
    week = np.random.choice(day, 5)
    if np.count_nonzero(week == 'late') >= 1:
        late_weeks = late_weeks + 1
print(abs(late_weeks / 5000 - exact) < 0.05)
```

```text
True
```

The array has one `late` in five entries, which gives a chance of 0.2. The simulation is only close, not exact. When the two disagree by a lot, one of them has a bug.

## Your turn

Three cards are drawn without replacement from 4 aces and 48 others. Write, without computing it, the chance that none is an ace. Then write the chance of at least one.

## Common mistakes

- **Forgetting that "without replacement" changes the second chance.** The total drops by 1 every draw.
- **Adding chances that overlap.** If your total goes above 1, this is why.
- **Taking "at least one" as "exactly one".** At least one includes two, three and so on.
