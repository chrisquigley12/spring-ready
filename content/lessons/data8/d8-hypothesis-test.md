---
id: d8-hypothesis-test
title: A full hypothesis test
area: data8
day: 19
minutes: 12
summary: Two hypotheses, one statistic, a simulation under the null, and a conclusion you can defend.
links: [d8-cit-11-3-decisions-and-uncertainty, d8-lec-decisions]
---
## Recall

1. What does `sample_proportions(100, model)` return? (Day 18, Models and test statistics.)
2. When do you need `abs` in a test statistic? (Day 18, same lesson.)

## The two hypotheses

A test chooses between two views of how the data was produced.

- The **null hypothesis** is a complete model based on chance. You must be able to simulate it. Example: "Each spin lands on green with chance 0.25. Any difference in the data is due to chance."
- The **alternative hypothesis** says something other than chance is going on. Example: "Green comes up more often than that."

The null has to give exact chances. "The spinner is unfair" can't be a null, because you wouldn't know what to simulate.

## The steps

1. **State** the null and the alternative.
2. **Choose** a statistic, and decide which values favor the alternative.
3. **Compute** it on the real data. This is the observed value.
4. **Simulate** the statistic many times, assuming the null is true.
5. **Compare** the observed value with the simulated ones.
6. **Conclude.** If the observed value is unusual for the null, the data favors the alternative. If not, the data is consistent with the null.

## Worked example

**Task:** a spinner should land on green 25% of the time. In 80 spins it landed on green 32 times. Is green coming up more often than it should?

*Step 1.* Null: each spin is green with chance 0.25, independent of the others. Alternative: the chance is higher than 0.25.

*Step 2.* The question says "more often", so use the proportion of green. Large values favor the alternative.

*Step 3.*

```python
observed = 32 / 80
print(observed)
```

```text
0.4
```

*Step 4.* Write one trial, then repeat. The simulation uses the null's chances and the **same number of spins** as the data.

```python
null_model = make_array(0.25, 0.75)

def one_statistic():
    return sample_proportions(80, null_model).item(0)

simulated = make_array()
for i in np.arange(2000):
    simulated = np.append(simulated, one_statistic())
```

*Step 5.* Look at the histogram, then count how many simulated values are at least as large as the observed one.

```python
Table().with_columns('Proportion green', simulated).hist('Proportion green')
share = np.count_nonzero(simulated >= observed) / len(simulated)
print(share < 0.03)
```

```text
True
```

*Step 6.* Under the null, a result as high as 0.4 almost never happens. The data favors the alternative: green comes up more often than 25%.

Notice what the conclusion doesn't say. It doesn't say *why* green is favored, and it doesn't say the null is impossible. If `share` had been 0.4, you would say the data is consistent with the null. You would not say the null had been proved.

## Your turn

Same spinner, but the question is "Does green have a chance *other than* 0.25?" Which steps change, and how? (Two of them do.)

## Common mistakes

- **Simulating from the data.** Using `make_array(0.4, 0.6)` answers the wrong question. The simulation must assume the null.
- **A different sample size in the simulation.** Smaller samples vary more, so the comparison is unfair.
- **"The null is true."** A test can only find the data consistent with it.
