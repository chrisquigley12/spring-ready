---
id: d8-simulation-mix
title: "Mixed simulation: collect the stickers"
area: data8
type: write
topic: simulation
pattern: one trial, repeat, summarize
difficulty: 3
minutes: 20
day: 21
runner: python
datascience: true
links: [d8-cit-9-3-simulation, d8-cit-10-3-empirical-distribution-of-a-statistic]
compareWith:
  id: d8-simulate-chance
  because: "they reduce each trial to one result and then find the proportion of trials that meet a condition"
---
## Prompt

Each pack of gum has one of `kinds` different stickers inside, all equally likely. You buy `packs` packs.

1. `one_collection(kinds, packs)` simulates buying the packs once. Return how many **different** stickers you got.
2. `simulate_collections(kinds, packs, repetitions)` returns an array of that number over many repetitions.
3. `chance_complete(kinds, packs, repetitions)` returns the proportion of repetitions in which you got every kind.
4. `packs_needed(kinds, target, repetitions)` returns the smallest number of packs for which `chance_complete` is at least `target`. Try 1 pack, then 2, and so on. `target` is less than 1.

Write one trial and test it before you go on.

## Starter

```python
def one_collection(kinds, packs):
    pass

def simulate_collections(kinds, packs, repetitions):
    pass

def chance_complete(kinds, packs, repetitions):
    pass

def packs_needed(kinds, target, repetitions):
    pass
```

## Tests

```python
np.random.seed(21)
assert one_collection(1, 5) == 1, "only one kind exists"
assert one_collection(6, 1) == 1, "one pack holds one sticker"
assert one_collection(6, 0) == 0, "no packs"
assert all(1 <= one_collection(4, 10) <= 4 for _ in range(100)), "never more kinds than exist"
counts = simulate_collections(5, 5, 1500)
assert len(counts) == 1500
assert abs(np.average(counts) - 5 * (1 - 0.8 ** 5)) < 0.25, "about 3.4 different stickers from 5 packs of 5 kinds"
assert len(simulate_collections(5, 5, 0)) == 0, "no repetitions"
assert chance_complete(5, 4, 100) == 0, "4 packs can't hold 5 kinds"
assert abs(chance_complete(2, 3, 2000) - 0.75) < 0.07, "2 kinds, 3 packs: exactly 3/4"
assert chance_complete(1, 1, 20) == 1
assert packs_needed(1, 0.9, 50) == 1, "one kind, one pack"
assert packs_needed(2, 0.6, 2000) == 3, "2 packs give 0.5 and 3 give 0.75"
```

## Hint 1

What does one pack look like as a random choice? Once you have an array of stickers, how can you count the different ones?

## Hint 2

Number the stickers with `np.arange(kinds)` and choose `packs` of them with replacement. `np.unique(array)` returns the different values, or you can put them in a table and `group`. Functions 2 and 3 build on function 1. Function 4 is a `while` loop around function 3.

## Hint 3

```python
def packs_needed(kinds, target, repetitions):
    packs = 1
    while chance_complete(kinds, packs, repetitions) < target:
        # what changes before you try again?
```

## Solution

```python
def one_collection(kinds, packs):
    stickers = np.random.choice(np.arange(kinds), packs)
    return len(np.unique(stickers))

def simulate_collections(kinds, packs, repetitions):
    results = make_array()
    for i in np.arange(repetitions):
        results = np.append(results, one_collection(kinds, packs))
    return results

def chance_complete(kinds, packs, repetitions):
    results = simulate_collections(kinds, packs, repetitions)
    return np.count_nonzero(results == kinds) / repetitions

def packs_needed(kinds, target, repetitions):
    packs = 1
    while chance_complete(kinds, packs, repetitions) < target:
        packs = packs + 1
    return packs
```

## Why it works

Each function does one job and trusts the one before it, so a bug is easy to locate. The last answer is itself an estimate: if the true chance at some number of packs is very close to `target`, two runs can disagree. More repetitions make that less likely. Both this and "Estimate a chance" are chance estimates because they reduce each trial to one result and then find the proportion of trials that meet a condition.
