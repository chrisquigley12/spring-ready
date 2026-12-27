---
id: d8-fill-iteration
title: The simulation skeleton
area: data8
type: fill
topic: iteration
pattern: simulate and collect
difficulty: 1
minutes: 6
day: 13
runner: none
answers:
  - ["make_array()", "np.array([])", "[]"]
  - ["np.arange(repetitions)", "np.arange(0, repetitions)", "range(repetitions)", "np.arange(0, repetitions, 1)", "range(0, repetitions)"]
  - ["coin, 20", "coin, 20, replace=True", "coin, size=20", "coin, 20, True", "a=coin, size=20"]
  - ["np.append(results, heads)"]
compareWith:
  id: d8-simulate-loop
  because: "one trial makes one number, and a loop appends it to an array that began empty"
---
## Prompt

Fill in the blanks. The code flips a coin 20 times, counts the heads, and repeats that `repetitions` times. At the end, `results` is an array with one count per repetition.

## Starter

```python
coin = make_array('heads', 'tails')
repetitions = 500
results = __1__
for i in __2__:
    flips = np.random.choice(__3__)
    heads = np.count_nonzero(flips == 'heads')
    results = __4__
```

## Hint 1

What should `results` hold before anything has happened?

## Hint 2

Start empty. Loop once per repetition. Each time, choose from the coin 20 times. Then make a new array that is the old one plus this count.

## Hint 3

```python
flips = np.random.choice(coin, ...)
results = np.append(results, ...)
```

## Solution

```python
coin = make_array('heads', 'tails')
repetitions = 500
results = make_array()
for i in np.arange(repetitions):
    flips = np.random.choice(coin, 20)
    heads = np.count_nonzero(flips == 'heads')
    results = np.append(results, heads)
```

## Why it works

There are two numbers and they do different jobs. 20 is the size of one trial. 500 is how many trials you run. `np.append` returns a new array, so its result must be stored back in `results`. Both this and "Repeat and collect" are simulate-and-collect problems because one trial makes one number, and a loop appends it to an array that began empty.
