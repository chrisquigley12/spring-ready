---
id: d8-empirical-distributions
title: What repeated samples show
area: data8
day: 17
minutes: 11
summary: Probability versus empirical distributions, the law of averages, and the distribution of a statistic.
links: [d8-cit-10-1-empirical-distributions, d8-cit-10-3-empirical-distribution-of-a-statistic]
---
## Recall

1. Does `t.sample(50)` allow repeats? (Day 15, Sampling from a table.)
2. Is a survey of whoever walks past a random sample? Why or why not? (Day 15, same lesson.)

## Two distributions

The **probability distribution** lists every possible value with its chance. You work it out by thinking. For a fair die it is 1/6 for each face, or about 16.67%.

The **empirical distribution** lists what came up in the data, with proportions. "Empirical" means observed.

```python
die = Table().with_columns('Face', np.arange(1, 7))

def percent_of_sixes(rolls):
    faces = die.sample(rolls).column('Face')
    return np.count_nonzero(faces == 6) / rolls * 100

print(len(make_array(percent_of_sixes(10), percent_of_sixes(10000))))
```

```text
2
```

Run `percent_of_sixes(10)` a few times and it jumps around: 0, 20, 30. Run `percent_of_sixes(10000)` and it stays near 16.67.

## The law of averages

If you repeat a random experiment independently and under the same conditions, then as the number of repetitions grows, the **proportion** of times an event happens tends to get closer to its chance.

It is about proportions, not counts. And it doesn't say past results get balanced out. After five tails, a fair coin is still 50-50.

For samples, this means a large random sample's histogram is likely to look like the population's histogram.

## A parameter and a statistic

A **parameter** is a number about the population. A **statistic** is a number computed from a sample, often used to estimate the parameter. The parameter is fixed. The statistic changes with each sample.

How much does it change? Draw many samples and look at the empirical distribution of the statistic.

## Worked example

**Task:** the mean of this population is 30. How far off are averages from samples of 25?

1. *One trial:* draw 25 values, return their average.
2. *Repeat* and collect, using the Day 13 pattern.
3. *Look* at the spread.

```python
population = np.arange(10, 51)
print(np.average(population))

def one_average(size):
    return np.average(np.random.choice(population, size))

averages = make_array()
for i in np.arange(1000):
    averages = np.append(averages, one_average(25))

Table().with_columns('Sample average', averages).hist('Sample average')
print(abs(np.average(averages) - 30) < 1)
```

```text
30.0
True
```

The histogram is centered near 30, and most averages fall between 25 and 35. Single values run from 10 to 50. Averages vary much less than single values do.

4. *What if the samples were bigger?* With 100 per sample, the histogram would be narrower. More repetitions would not narrow it. They only show its shape more clearly.

## Your turn

Which number in the example controls how spread out the averages are: 25 or 1000? Say why before you start the problems.

## Common mistakes

- **Mixing up sample size and repetitions.** Sample size is inside one trial. Repetitions is how many trials you run.
- **Expecting the count to be exact.** 1,000 flips rarely give exactly 500 heads.
- **Calling a sample's average the parameter.** It is an estimate. The next sample would give a different one.
