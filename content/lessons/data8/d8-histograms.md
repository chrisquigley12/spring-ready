---
id: d8-histograms
title: "Histograms: area is percent"
area: data8
day: 6
minutes: 12
summary: How bins work, why the vertical axis is percent per unit, and how to go from height to percent.
links: [d8-cit-7-2-visualizing-numerical-distributions, d8-lec-histograms]
---
## Recall

1. What kind of variable needs a histogram instead of a bar chart? (Day 5, Choosing and drawing charts.)
2. Write the `where` call that keeps values from 10 up to but not including 20. (Day 4, Choosing rows with where.)

## Bins

A histogram splits the number line into intervals called **bins** and shows how much data falls in each. You pick the edges.

```python
waits = Table().with_columns(
    'Minutes', make_array(0, 5, 10, 10, 12, 20, 25, 30, 40, 60))
edges = make_array(0, 10, 20, 40, 60)
print(waits.bin('Minutes', bins=edges))
```

```text
bin  | Minutes count
0    | 2
10   | 3
20   | 3
40   | 2
60   | 0
```

Each bin includes its left edge and not its right edge. So 10 is counted in the bin that starts at 10. The one exception is the **last bin, which includes both ends**: that is why 60 is counted with the bin that starts at 40. The final row is only the right edge, so its count is always 0.

## Area is percent

```python
waits.hist('Minutes', bins=edges, unit='minute')
```

The vertical axis says "Percent per minute", not "Percent". The rule behind every Data C8 histogram:

- **area** of a bar = percent of the data in that bin
- **width** of a bar = right edge minus left edge
- **height** of a bar = percent ÷ width, in percent per unit

The areas of all the bars add up to 100%.

Why not just use the percent as the height? Look at bins 10 to 20 and 20 to 40. Each holds 3 of the 10 values, or 30%. But the second is twice as wide, so its data is spread half as thickly. Its bar should be half as tall:

```python
print(30 / (20 - 10), 30 / (40 - 20))
```

```text
3.0 1.5
```

Height tells you how **crowded** a bin is. Area tells you how **much** is in it.

## Worked example

**Task:** a bar covers 15 to 25 dollars and its height is 2.4 percent per dollar. There are 500 people in the data. How many are in that bin?

1. *Width?* 25 - 15 = 10 dollars.
2. *Percent?* Area = height × width = 2.4 × 10 = 24 percent.
3. *Count?* 24% of 500.

```python
percent = 2.4 * (25 - 15)
print(percent, percent / 100 * 500)
```

```text
24.0 120.0
```

4. *Check units.* Percent per dollar times dollars is percent. Good.

## What a histogram can't tell you

You can't see where the values sit inside a bin. If a question asks for the percent from 15 to 20, the bar from 15 to 25 can't answer it exactly.

## Your turn

A bin from 40 to 60 holds 10% of the data. Work out its height, then say how the height changes if the same 10% were in a bin from 40 to 45.

## Common mistakes

- **Reading height as percent.** A bar of height 3 on a bin 10 wide holds 30%, not 3%.
- **Comparing heights to compare amounts.** A short, wide bar can hold more data than a tall, narrow one. Compare areas.
- **Bins that miss some data.** `hist` ignores values outside your bins, and the percents are then out of the values that were included. Check `min` and `max` before you choose edges.
