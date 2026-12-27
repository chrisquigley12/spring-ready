---
id: d8-arrays
title: Arrays
area: data8
day: 2
minutes: 10
summary: One kind of value, many of them, and arithmetic that happens to every element at once.
links: [d8-cit-5-1-arrays, d8-cit-5-2-ranges, d8-cit-5-3-more-on-arrays]
---
## Recall

1. In plain Python, what is `[1, 2] * 2`? Say it, then run it to check.
2. In Java, what must you write before a new variable's name that Python leaves out? (Day 1, Your first Java program.)

## An array is a sequence that does math

Data C8 stores a column of data in an **array**: a sequence whose values all have the same type. You make one with `make_array`.

```python
minutes = make_array(12, 25, 8)
print(minutes * 2)
print(minutes + 10)
```

```text
[24 50 16]
[22 35 18]
```

A list would repeat itself under `* 2`. An array multiplies each element. This is why Data C8 rarely loops over data.

Two arrays of the same length combine element by element: first with first, second with second.

```python
walk = make_array(5, 5, 2)
print(minutes - walk)
```

```text
[ 7 20  6]
```

## Getting values out

`array.item(i)` gives one value. Counting starts at 0. `len`, `sum`, `min` and `max` work as they do on lists. `np.average` gives the mean.

```python
print(minutes.item(0), len(minutes), sum(minutes), np.average(minutes))
```

```text
12 3 45 15.0
```

A comparison also happens to every element. The result is an array of `True` and `False`, and `np.count_nonzero` counts the `True`s.

```python
print(minutes > 10)
print(np.count_nonzero(minutes > 10))
```

```text
[ True  True False]
2
```

## Ranges and differences

`np.arange(start, end, step)` is `range` as an array. The end is never included. `np.diff` gives each value minus the one before it, so its result is one element shorter.

```python
print(np.arange(0, 20, 5))
print(np.diff(make_array(10, 14, 11)))
```

```text
[ 0  5 10 15]
[ 4 -3]
```

## Worked example

**Task:** a plant is measured each week. By what percent did it grow each week?

1. *What is a percent change?* (new - old) / old * 100.
2. *How many answers?* Three measurements have two gaps, so two answers.
3. *Which arrays line up?* `np.diff` gives new - old. The old values are everything except the last.

```python
heights = make_array(10, 12, 15)
change = np.diff(heights)
old = heights[:-1]
print(change / old * 100)
```

```text
[20. 25.]
```

4. *Check by hand.* From 10 to 12 is 2 out of 10, which is 20%. Correct.

## Your turn

Fill this in on paper. It should give each price after a 10% discount, then how many cost under 5.

```text
prices = make_array(4, 6, 5)
sale = prices * ____
np.______________(sale < ____)
```

## Common mistakes

- **Different lengths.** `make_array(1, 2) + make_array(1, 2, 3)` stops with `operands could not be broadcast together`.
- **Expecting the end of `np.arange`.** `np.arange(1, 5)` stops at 4.
- **Thinking `np.append` changes the array.** It returns a new one. Write `a = np.append(a, 3)` to keep it.
