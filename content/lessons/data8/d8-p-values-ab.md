---
id: d8-p-values-ab
title: P-values and comparing two groups
area: data8
day: 20
minutes: 11
summary: Put a number on "unusual", then test whether two groups differ by shuffling labels.
links: [d8-cit-11-3-decisions-and-uncertainty, d8-cit-12-1-ab-testing]
---
## Recall

1. What must a null hypothesis give you so you can simulate it? (Day 19, A full hypothesis test.)
2. How do you put all the rows of a table in random order? (Day 15, Sampling from a table.)

## The p-value

The **p-value** is the chance, *if the null hypothesis is true*, that the statistic equals the observed value or is even further in the direction of the alternative.

You estimate it from the simulation. That is the `share` you computed yesterday.

```python
simulated = make_array(1, 3, 2, 5, 4, 2, 3, 1, 2, 6)
observed = 5
print(np.count_nonzero(simulated >= observed) / len(simulated))
```

```text
0.2
```

If **small** values favor the alternative, use `<=`. Either way, values equal to the observed one count.

A small p-value means the data would be surprising under the null. By convention, below 5% is called "statistically significant" and below 1% "highly statistically significant". Pick the cutoff before you look at the data. If the null is true, a 5% cutoff will still reject it wrongly about 5% of the time.

A p-value is **not** the chance that the null is true.

## Comparing two groups

An **A/B test** asks whether two groups come from the same distribution. The null says the labels don't matter: any difference between the groups is due to chance.

If the labels don't matter, you can **shuffle** them. Each shuffle gives a difference that chance alone could produce.

```python
plants = Table().with_columns(
    'Light', make_array('low', 'low', 'low', 'low', 'high', 'high', 'high', 'high'),
    'Growth', make_array(4, 5, 3, 4, 7, 8, 6, 7))

def difference_of_means(table, group_label, value_label):
    means = table.select(group_label, value_label).group(group_label, np.average)
    return means.column(1).item(1) - means.column(1).item(0)

observed_difference = difference_of_means(plants, 'Light', 'Growth')
print(observed_difference)
```

```text
-3.0
```

`group` sorts its labels, so row 0 is `high` and row 1 is `low`. The function gives low minus high.

## Worked example

**Task:** do plants in low light grow less?

1. *Null:* light makes no difference to growth. *Alternative:* low light plants grow less.
2. *Statistic:* low minus high. **Small** (negative) values favor the alternative.
3. *One trial:* shuffle the labels, attach them, and compute the same statistic with the shuffled column.

```python
def one_shuffled_difference():
    shuffled = plants.sample(with_replacement=False).column('Light')
    table = plants.with_columns('Shuffled', shuffled)
    return difference_of_means(table, 'Shuffled', 'Growth')
```

4. *Repeat, then compare in the right direction.*

```python
differences = make_array()
for i in np.arange(1000):
    differences = np.append(differences, one_shuffled_difference())
p_value = np.count_nonzero(differences <= observed_difference) / 1000
print(p_value < 0.05)
```

```text
True
```

5. *Conclude.* The difference is hard to explain by chance. If the light was **assigned at random**, you can also say it caused the difference. If not, you can only say the groups differ.

## Your turn

The question changes to "Do the groups grow *differently*?" Say what happens to the statistic and to the comparison sign.

## Common mistakes

- **Sampling with replacement when you shuffle.** Labels then repeat and vanish, and the group sizes change. You need `with_replacement=False`.
- **Computing the statistic with the old labels.** Every simulated difference comes out identical to the observed one.
- **The wrong sign.** Decide which direction favors the alternative before you write `>=` or `<=`.
