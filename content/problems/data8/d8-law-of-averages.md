---
id: d8-law-of-averages
title: What the law of averages says
area: data8
type: trace
topic: empirical distributions
pattern: proportions settle, counts don't
difficulty: 2
minutes: 6
day: 17
runner: none
answers:
  - ["10", "10 flips", "ten", "10 times", "a", "the 10 flips"]
  - ["1000", "1,000", "1000 flips", "1,000 flips", "1000 times", "b", "a thousand"]
  - ["1/2", "0.5", ".5", "50%", "3/6"]
  - ["statistic", "a statistic"]
  - ["sample size", "size", "the sample size", "the size of each sample", "size of each sample", "each sample's size"]
links: [d8-cit-10-1-empirical-distributions]
---
## Prompt

A fair coin is flipped. For 1 and 2, answer `10` or `1000`.

1. You win if **more than 70%** of the flips are heads. Would you rather have 10 flips or 1000?
2. You win if **between 45% and 55%** of the flips are heads. Would you rather have 10 flips or 1000?
3. The coin has just landed tails five times in a row. What is the chance the next flip is heads?
4. You ask 100 random students how long they slept and take the average. Is that number a parameter or a statistic?
5. You simulate many sample averages and want their histogram to be **narrower**. Should you raise the sample size or the number of repetitions?

## Hint 1

As the number of flips grows, what does the proportion of heads tend to do?

## Hint 2

An unusual proportion is easier to get with few flips. A proportion near one half is easier to get with many. For 3, does the coin remember anything?

## Hint 3

For 4, ask whether the number came from everyone or from a sample. For 5, one of the two numbers changes what happens inside a single trial.

## Solution

1. `10`
2. `1000`
3. `1/2`
4. statistic
5. sample size

## Why it works

With many flips, the proportion of heads is likely to be close to one half. That helps when you want a value near 50% and hurts when you want one far from it. The flips are independent, so five tails don't make heads "due". The long run settles because new flips swamp the old ones, not because they make up for them. A number from a sample is a statistic. Bigger samples make averages vary less, while more repetitions only draw the same histogram more smoothly.
