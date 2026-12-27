---
id: d8-models-statistics
title: Models and test statistics
area: data8
day: 18
minutes: 11
summary: State how the data might have been generated, and choose a number that measures how far the data is from that.
links: [d8-cit-11-1-assessing-a-model, d8-cit-11-2-multiple-categories]
---
## Recall

1. What is the difference between a parameter and a statistic? (Day 17, What repeated samples show.)
2. What happens to the spread of sample averages when each sample is bigger? (Day 17, same lesson.)

## A model is a claim about chance

A **model** is a set of assumptions about how the data came to be. "Each customer picks tea with chance 0.3, independently of the others" is a model. It is precise enough to simulate, and that is what makes it testable.

For categories, the course uses `sample_proportions(sample_size, distribution)`. You give it a size and an array of chances that add to 1. It returns an array: the proportion of the sample that landed in each category, in the same order.

```python
model = make_array(0.3, 0.7)
simulated = sample_proportions(200, model)
print(len(simulated), round(sum(simulated), 6))
```

```text
2 1.0
```

`simulated.item(0)` is one possible proportion of tea drinkers in 200 customers, if the model is true.

## A statistic measures distance from the model

You need one number that answers "how far is this from what the model predicts?" The question decides its form.

| The question asks | Statistic | Evidence against the model |
|---|---|---|
| Is the chance **different** from 0.3? | abs(proportion - 0.3) | Large values |
| Is the chance **higher** than 0.3? | proportion, or proportion - 0.3 | Large values |
| Is the chance **lower** than 0.3? | proportion, or proportion - 0.3 | Small values |
| Do several categories fit a **distribution**? | Total variation distance | Large values |

Without the `abs`, results that are too high and too low point in opposite directions, and "large" no longer means "far away".

## Total variation distance

With more than two categories, compare two arrays of proportions. Take the difference in each category, drop the signs, add, and divide by 2. This is the **total variation distance** (TVD). It is 0 when the two match exactly.

## Worked example

**Task:** a stall claims it sells 50% tea, 30% coffee and 20% juice. A sample of customers was 40% tea, 30% coffee and 30% juice. How far apart are they?

1. *How many categories?* Three, so TVD.
2. *Differences?* Tea -0.1, coffee 0, juice 0.1. They add to 0, as they always will, so the signs must go.
3. *Add and halve.* 0.2 / 2 = 0.1.

```python
def total_variation_distance(first, second):
    return sum(abs(first - second)) / 2

claimed = make_array(0.5, 0.3, 0.2)
observed = make_array(0.4, 0.3, 0.3)
print(round(total_variation_distance(claimed, observed), 4))
```

```text
0.1
```

4. *Is 0.1 a lot?* You can't tell from the number alone. Compare it with what the model produces by chance:

```python
print(total_variation_distance(sample_proportions(100, claimed), claimed) < 0.4)
```

```text
True
```

Tomorrow you repeat that line thousands of times and see where 0.1 falls.

## Your turn

A company says 10% of its bulbs fail. You suspect more do. Write the statistic, and say whether large or small values support you.

## Common mistakes

- **Forgetting `abs` for "is it different?"** Results far below the model then look like the smallest distances.
- **Giving `sample_proportions` percents.** `make_array(30, 70)` stops with an error, because chances must add to at most 1.
- **Mixing counts with proportions.** Divide counts by the total before you compare.
