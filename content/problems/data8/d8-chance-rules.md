---
id: d8-chance-rules
title: Exact chances
area: data8
type: trace
topic: chance
pattern: multiply, add, or use the opposite
difficulty: 2
minutes: 6
day: 14
runner: none
answers:
  - ["1/36", "0.0278", "0.028", "0.02778", ".0278", ".028", "2.78%", "2.8%", "1/6*1/6", "(1/6)**2", "(1/6)^2", "0.03", "3%"]
  - ["1/15", "2/30", "0.0667", "0.067", "0.06667", ".0667", ".067", "6.67%", "6.7%", "2/6*1/5", "0.07", "7%", "1/3*1/5"]
  - ["8/15", "16/30", "0.533", "0.5333", ".533", ".5333", "53.3%", "53.33%", "53%", "0.53", ".53"]
  - ["7/8", "0.875", ".875", "87.5%", "1-(1/2)**3", "1-1/8", "1-(1/2)^3", "1-0.5**3", "0.88", "88%"]
  - ["1/2", "0.5", ".5", "50%", "3/6"]
links: [d8-cit-9-5-finding-probabilities]
---
## Prompt

Give each chance as a fraction or a decimal, such as `3/8` or `0.375`.

1. You roll a fair die twice. What is the chance that both rolls are 4?
2. A box has 2 red and 4 blue tickets. You draw two **without** replacement. What is the chance that both are red?
3. Same box, two draws without replacement. What is the chance of one red and one blue, in either order?
4. You flip a fair coin 3 times. What is the chance of at least one head?
5. You roll a die once. What is the chance of a 1, a 3 or a 5?

## Hint 1

For each one, decide which words apply: "both" (and), "either" (or), or "at least one".

## Hint 2

"Both" means multiply, using the second chance given that the first happened. "Either order" means add two ways that can't overlap. "At least one" means 1 minus the chance of none.

## Hint 3

For 2: 2/6 for the first red. Then there are 5 tickets left and 1 is red. For 3: red then blue is 2/6 × 4/5. What is blue then red?

## Solution

1. `1/36`
2. `1/15`
3. `8/15`
4. `7/8`
5. `1/2`

## Why it works

1. 1/6 × 1/6: the rolls don't affect each other.
2. 2/6 × 1/5 = 2/30. The second chance changed because a red ticket is gone.
3. 2/6 × 4/5 + 4/6 × 2/5 = 16/30.
4. No heads has chance 1/2 × 1/2 × 1/2 = 1/8, so at least one has chance 7/8.
5. The three faces can't happen together, so add 1/6 three times.

Check 2 and 3 with the last case, both blue: 4/6 × 3/5 = 12/30. Then 2/30 + 16/30 + 12/30 = 1, as it must be.
