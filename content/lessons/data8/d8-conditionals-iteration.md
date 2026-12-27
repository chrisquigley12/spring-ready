---
id: d8-conditionals-iteration
title: Random choices and repeating
area: data8
day: 13
minutes: 11
summary: Make a random choice, decide with if, and repeat an experiment while collecting the results.
links: [d8-cit-9-randomness, d8-cit-9-1-conditional-statements, d8-cit-9-2-iteration, d8-cit-9-3-simulation]
---
## Recall

1. Two tables share a key. It appears 2 times in one and 4 times in the other. How many rows does `join` make for it? (Day 11, Joining two tables.)
2. Does `np.append(a, 5)` change `a`? (Day 2, Arrays.)

## A random choice

`np.random.choice(array)` picks one element. Every element is equally likely. Add a number to pick that many, **with replacement**: the same element can come up again.

```python
die = np.arange(1, 7)
print(np.random.choice(die))
print(len(np.random.choice(die, 10)))
```

Your first number will differ from run to run. The second is always 10.

## Deciding

`if`, `elif` and `else` work as in any Python. Data C8 often puts them in a function that turns a random outcome into a result.

```python
def points(roll):
    if roll == 6:
        return 10
    elif roll >= 4:
        return 2
    else:
        return 0

print(points(6), points(4), points(3))
```

```text
10 2 0
```

Python checks from the top and stops at the first true condition. If the first two tests were swapped, a 6 would score 2.

## Repeating and collecting

This is the pattern behind every simulation in the course. Learn it by heart:

1. Start with an empty array.
2. Loop `repetitions` times.
3. Each time, do the experiment once and append the result.

```python
def one_turn():
    return points(np.random.choice(die))

results = make_array()
for i in np.arange(1000):
    results = np.append(results, one_turn())

print(len(results))
```

```text
1000
```

`i` counts the turns. Nothing in the loop uses it, and that is normal.

## Worked example

**Task:** flip a coin 10 times and count heads. Repeat that 2,000 times. What fraction of the time do you get 8 or more heads?

1. *What is one trial?* Ten flips, reduced to one number. Write that as a function.
2. *How do I repeat it?* The three-step pattern.
3. *What do I do with the results?* Count those at least 8 and divide by the number of trials.

```python
coin = make_array('heads', 'tails')

def heads_in_ten():
    flips = np.random.choice(coin, 10)
    return np.count_nonzero(flips == 'heads')

repetitions = 2000
counts = make_array()
for i in np.arange(repetitions):
    counts = np.append(counts, heads_in_ten())

print(np.count_nonzero(counts >= 8) / repetitions)
```

You should see a number near 0.055.

`flips == 'heads'` compares every element, so it gives an array of `True` and `False`. `np.count_nonzero` counts the `True`s.

## Your turn

Change the example on paper so one trial is 5 rolls of a die and the result is their sum. Which lines change? Only the body of the function should.

## Common mistakes

- **Losing the append.** `np.append(counts, x)` on its own line does nothing useful. Write `counts = np.append(counts, x)`.
- **Resetting inside the loop.** If `counts = make_array()` is indented under `for`, you end with one result.
- **Choosing once, before the loop.** Then every repetition reuses the same outcome and all your results are equal.
