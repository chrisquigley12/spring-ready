---
id: d8-pick-the-chart
title: Which chart?
area: data8
type: trace
topic: charts
pattern: variable type picks the chart
difficulty: 1
minutes: 6
day: 5
runner: none
answers:
  - ["hist", "histogram", "a histogram", "t.hist", "hist()", ".hist"]
  - ["barh", "bar", "bar chart", "bar graph", "bar plot", "a bar chart", "horizontal bar chart", "t.barh", "barh()", ".barh", "bars"]
  - ["scatter", "scatter plot", "scatterplot", "a scatter plot", "scatter chart", "scatter diagram", "t.scatter", "scatter()", ".scatter"]
  - ["plot", "line", "line plot", "line graph", "line chart", "a line plot", "a line graph", "t.plot", "plot()", ".plot"]
  - ["categorical", "category", "a categorical variable", "categorical variable"]
links: [d8-cit-7-visualization]
---
## Prompt

For 1 to 4, answer with the method that fits best: `barh`, `hist`, `scatter` or `plot`.

1. You have the commute times, in minutes, of 400 people. You want to see how they are spread out.
2. You have the number of students in each of 12 majors. You want to compare the majors.
3. You have the height and the arm span of 90 people. You want to see whether they go together.
4. You have a library's total visitors for each year from 2000 to 2025. You want to see the trend.
5. A table lists each player's jersey number. Is that variable categorical or numerical?

## Hint 1

For each one, count the variables. Then ask of each variable: does subtracting two of its values mean anything?

## Hint 2

One numerical variable spread out, one number per category, two numerical variables, a number over time. Each of these has its own chart.

## Hint 3

Number 1 has no categories and no time, only one numerical variable. For number 5, what would jersey 20 minus jersey 10 mean?

## Solution

1. `hist`
2. `barh`
3. `scatter`
4. `plot`
5. categorical

## Why it works

The kind of variable decides. One numerical variable needs bins, so a histogram. One number per category needs a bar per category. Two numerical variables measured on the same people make one point per person. Time has an order, so a line may join its points. Jersey numbers are labels that happen to be digits: arithmetic on them means nothing.
