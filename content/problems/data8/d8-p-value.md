---
id: d8-p-value
title: P-value in the right direction
area: data8
type: write
topic: p-values
pattern: count at least as extreme
difficulty: 2
minutes: 6
day: 20
runner: python
datascience: true
links: [d8-cit-11-3-decisions-and-uncertainty]
---
## Prompt

`simulated` is an array of statistics simulated under the null, with at least one element. `observed` is the statistic from the real data.

1. `p_value(simulated, observed, direction)` returns the estimated p-value. `direction` is `'large'` if large values favor the alternative and `'small'` if small values do.
2. `conclusion(p, cutoff)` returns `'alternative'` if the p-value is **below** the cutoff, and `'null'` if the data is consistent with the null.

## Starter

```python
def p_value(simulated, observed, direction):
    pass

def conclusion(p, cutoff):
    pass
```

## Tests

```python
sims = make_array(1, 2, 2, 3, 3, 3, 4, 4, 5, 9)
assert np.isclose(p_value(sims, 5, 'large'), 0.2), "5 and 9; a value equal to the observed one counts"
assert np.isclose(p_value(sims, 2, 'small'), 0.3), "1, 2 and 2"
assert p_value(sims, 10, 'large') == 0, "nothing simulated is that large"
assert p_value(sims, 1, 'large') == 1, "everything is at least 1"
assert np.isclose(p_value(make_array(-3, -1, 0, 2), -1, 'small'), 0.5), "negative statistics"
assert p_value(make_array(4), 4, 'small') == 1, "one simulated value"
assert conclusion(0.03, 0.05) == 'alternative'
assert conclusion(0.05, 0.05) == 'null', "exactly the cutoff is not below it"
assert conclusion(0.03, 0.01) == 'null', "the cutoff matters"
```

## Hint 1

"At least as extreme as what we saw": does a simulated value equal to the observed one count?

## Hint 2

Compare the whole array with `observed`, count the `True`s, and divide by the number of simulated values. The direction only changes the comparison sign.

## Hint 3

```python
if direction == 'large':
    extreme = np.count_nonzero(simulated >= observed)
# and for 'small'?
```

## Solution

```python
def p_value(simulated, observed, direction):
    if direction == 'large':
        extreme = np.count_nonzero(simulated >= observed)
    else:
        extreme = np.count_nonzero(simulated <= observed)
    return extreme / len(simulated)

def conclusion(p, cutoff):
    if p < cutoff:
        return 'alternative'
    return 'null'
```

## Why it works

A p-value is the chance, if the null is true, of a statistic equal to the observed one or further toward the alternative. "Equal to" is why the signs are `>=` and `<=`. The conclusion compares it with a cutoff chosen in advance. `'null'` here means "consistent with the null", not "the null is proved".
