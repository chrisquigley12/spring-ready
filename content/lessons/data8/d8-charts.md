---
id: d8-charts
title: Choosing and drawing charts
area: data8
day: 5
minutes: 11
summary: Match the chart to the kind of data, then build the table the chart needs.
links: [d8-cit-7-visualization, d8-cit-7-1-visualizing-categorical-distributions, d8-cit-7-3-overlaid-graphs]
---
## Recall

1. Does `are.between(10, 20)` keep 10? Does it keep 20? (Day 4, Choosing rows with where.)
2. How do you add a column computed from two others? (Day 3, Tables.)

## Two kinds of variable

A **categorical** variable has values that are labels: a major, a color, a bus route. A **numerical** variable has values you can meaningfully subtract: minutes, prices, heights.

Digits don't make something numerical. Zip codes and route numbers are labels, because the difference between two of them means nothing.

## The question picks the chart

| You want to show | Chart | Method |
|---|---|---|
| One number for each category | Bar chart | `t.barh('Category', 'Number')` |
| How one numerical variable is spread out | Histogram | `t.hist('Number')` |
| How two numerical variables relate | Scatter plot | `t.scatter('X', 'Y')` |
| How a number changes over time | Line plot | `t.plot('Time', 'Number')` |

Histograms get their own lesson tomorrow.

## Bar charts

`barh` draws one horizontal bar per row, in the table's row order. Sort first so the order means something.

```python
clubs = Table().with_columns(
    'Club', make_array('Chess', 'Hiking', 'Film', 'Robotics'),
    'Members', make_array(18, 42, 27, 35))
clubs.sort('Members', descending=True).barh('Club', 'Members')
```

The first row is drawn at the top. All bars have the same thickness. Only the length carries information.

## Line plots and scatter plots

Both take the horizontal column first, then the vertical column.

```python
weeks = Table().with_columns(
    'Week', np.arange(1, 6),
    'Visitors', make_array(120, 150, 140, 180, 210))
weeks.plot('Week', 'Visitors')
```

A line joins its points, which claims the order matters. Use it for time, not for categories.

```python
rooms = Table().with_columns(
    'Size', make_array(90, 120, 150, 200),
    'Rent', make_array(800, 950, 1000, 1400))
rooms.scatter('Size', 'Rent')
```

If a table has more than one numerical column and you name only the horizontal one, `plot`, `scatter` and `barh` draw all the others together, in different colors. Use `select` first to choose which.

## Worked example

**Task:** show which clubs have more than 20 members, biggest first.

1. *Kind of variables?* `Club` is categorical, `Members` is numerical. One number per category, so a bar chart.
2. *What table does that need?* One row per bar: a label column and a number column.
3. *Which rows, in what order?* Filter with `where`, then sort.
4. *Draw last.*

```python
chart_table = clubs.where('Members', are.above(20)).sort('Members', descending=True)
print(chart_table)
chart_table.barh('Club', 'Members')
```

```text
Club     | Members
Hiking   | 42
Robotics | 35
Film     | 27
```

Most of the work was the table. The chart was one line.

## Your turn

For each, name the chart before you open the problems: hours of sleep against test time for 80 people; the number of books in each of five genres; daily high temperature for a year.

## Common mistakes

- **A bar chart of a numerical variable's spread.** You get one bar per row and no picture of the spread. Use a histogram.
- **Passing the category second.** `clubs.barh('Members', 'Club')` stops with an error, because bar lengths must be numbers.
- **Reading a scatter plot as cause.** It shows that two things go together, not that one makes the other happen.
