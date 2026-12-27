---
id: nc-best-time-to-buy-and-sell-stock
title: Best Time to Buy and Sell Stock
area: interview
type: write
topic: sliding window
pattern: best so far
difficulty: 1
minutes: 15
day: 5
runner: python
neetcode: true
links: [nc-best-time-to-buy-and-sell-stock]
---
## Prompt

`prices[i]` is a price on day `i`. You may buy on one day and sell on a **later** day, once. Return the largest profit you can make. If no trade makes money, return 0.

## Starter

```python
def max_profit(prices):
    pass
```

## Tests

```python
assert max_profit([6, 2, 5, 1, 4, 8]) == 7, "buy at 1, sell at 8"
assert max_profit([9, 3, 7, 1, 2]) == 4, "the lowest price is not always the one to buy at"
assert max_profit([8, 6, 3]) == 0, "prices only fall"
assert max_profit([4, 4, 4]) == 0, "prices never change"
assert max_profit([5]) == 0, "one day"
assert max_profit([]) == 0, "no days"
```

## Hint 1

Suppose you must sell today. Which earlier day would you want to have bought on?

## Hint 2

Go through the prices once. Remember the lowest price so far. For each day, work out the profit from selling today, and keep the best profit seen.

## Hint 3

```python
lowest = prices[0]
best = 0
for price in prices:
    # update best using lowest, then update lowest
```

What must you check before reading `prices[0]`?

## Solution

```python
def max_profit(prices):
    if not prices:
        return 0
    lowest = prices[0]
    best = 0
    for price in prices:
        best = max(best, price - lowest)
        lowest = min(lowest, price)
    return best
```

## Why it works

For each selling day, the best buying day is the cheapest one before it, and `lowest` holds exactly that. Trying every selling day covers every possible best trade. One pass: O(n) time, O(1) space. You can also see it as a window from the buying day to the selling day whose left end jumps whenever a new low appears.
