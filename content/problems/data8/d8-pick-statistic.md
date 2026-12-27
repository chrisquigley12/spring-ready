---
id: d8-pick-statistic
title: Which statistic fits?
area: data8
type: trace
topic: test statistics
pattern: question picks the statistic
difficulty: 2
minutes: 6
day: 18
runner: none
answers:
  - ["B", "(b)", "b."]
  - ["A", "(a)", "a."]
  - ["C", "(c)", "c.", "tvd"]
  - ["small", "smaller", "small values", "low", "smaller values", "low values"]
  - ["large", "larger", "large values", "big", "high", "larger values", "high values", "big values"]
links: [d8-cit-11-1-assessing-a-model]
---
## Prompt

Choose the best statistic for each question.

- **A.** proportion in the sample - proportion in the model
- **B.** absolute value of (proportion in the sample - proportion in the model)
- **C.** total variation distance between two distributions

1. A coin should land heads half the time. Is it **unfair**?
2. A seed company says 80% of its seeds sprout. Do **fewer** than that sprout?
3. A city has five age groups. Does a jury panel's mix of ages match the city's?
4. For question 2, do large or small values of the statistic favor "fewer sprout"?
5. For question 1, do large or small values of the statistic favor "unfair"?

## Hint 1

For each question, would a result that is too high count as evidence? Would one that is too low?

## Hint 2

If both directions count, the sign must go. If only one counts, keep it. If there are more than two categories, one proportion isn't enough.

## Hint 3

"Unfair" could mean too many heads or too few. "Fewer" points one way: the sample proportion would be below 0.8, so sample minus model would be negative.

## Solution

1. B
2. A
3. C
4. small
5. large

## Why it works

The alternative decides. "Unfair" covers both directions, so use distance: `abs`, where large means far. "Fewer" is one direction, so keep the sign, and very negative values support it. With `abs` in question 2, seeds that sprout **more** often than promised would look like evidence for "fewer". Five groups need one number that covers all five differences at once, which is what the TVD does.
