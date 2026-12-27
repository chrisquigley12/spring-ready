---
id: d8-array-math
title: Array arithmetic
area: data8
type: write
topic: arrays
pattern: elementwise arithmetic
difficulty: 1
minutes: 8
day: 2
runner: python
datascience: true
links: [d8-cit-5-1-arrays]
---
## Prompt

Write two functions. Use array arithmetic, with no loops.

1. `to_celsius(fahrenheit)` takes an array of temperatures and returns an array in Celsius. Subtract 32, then multiply by 5/9.
2. `count_far(values, distance)` returns how many values are **more than** `distance` away from the average of `values`, in either direction. `values` has at least one element.

## Starter

```python
def to_celsius(fahrenheit):
    pass

def count_far(values, distance):
    pass
```

## Tests

```python
result = to_celsius(make_array(32, 212, 50))
assert np.allclose(result, make_array(0, 100, 10)), "32, 212 and 50 F are 0, 100 and 10 C"
assert np.allclose(to_celsius(make_array(-40)), make_array(-40)), "-40 is the same in both"
assert len(to_celsius(make_array())) == 0, "an empty array gives an empty array"
assert count_far(make_array(1, 5, 5, 5, 9), 3) == 2, "1 and 9 are both 4 away from 5"
assert count_far(make_array(1, 5, 5, 5, 9), 4) == 0, "exactly 4 away is not more than 4"
assert count_far(make_array(7), 0) == 0, "one value is its own average"
assert count_far(make_array(-10, 0, 10), 5) == 2, "negative values count too"
```

## Hint 1

What happens when you subtract one number from a whole array?

## Hint 2

For `count_far`, find the average first. Subtract it from the array, drop the signs with `abs`, compare with `distance`, and count the `True`s.

## Hint 3

```python
gaps = abs(values - np.average(values))
# gaps is an array; now compare and count
```

## Solution

```python
def to_celsius(fahrenheit):
    return (fahrenheit - 32) * 5 / 9

def count_far(values, distance):
    gaps = abs(values - np.average(values))
    return np.count_nonzero(gaps > distance)
```

## Why it works

Each operation runs on every element, so `fahrenheit - 32` is a new array of the same length. In `count_far`, `abs` handles "either direction" in one step, and the comparison makes an array of `True` and `False` that `np.count_nonzero` counts.
