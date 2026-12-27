---
id: d8-histogram-heights
title: Read a histogram by area
area: data8
type: trace
topic: histograms
pattern: area is percent
difficulty: 2
minutes: 6
day: 6
runner: none
answers:
  - ["3", "3.0", "3%", "3 percent per minute", "3% per minute", "3 percent", "3 percent/minute", "3%/minute", "three"]
  - ["2", "2.0", "2%", "2 percent per minute", "2% per minute", "2 percent", "2 percent/minute", "2%/minute", "two"]
  - ["20 to 40", "20-40", "[20, 40)", "[20,40]", "20", "20 up to 40", "the third", "third", "3rd", "20-40 minutes", "20–40", "between 20 and 40", "20 and 40", "20 to 40 minutes", "the 20 to 40 bin"]
  - ["10 to 20", "10-20", "[10, 20)", "[10,20]", "10", "10 up to 20", "the second", "second", "2nd", "10 to 20 minutes", "10-20 minutes", "10–20", "between 10 and 20", "10 and 20", "the 10 to 20 bin"]
  - ["16", "16.0", "16 people", "sixteen"]
links: [d8-cit-7-2-visualizing-numerical-distributions]
---
## Prompt

Fifty people reported their commute. The bins are in minutes. As usual, each bin includes its left end, and only the last includes its right end.

| Bin | People |
|---|---|
| 0 to 10 | 10 |
| 10 to 20 | 15 |
| 20 to 40 | 20 |
| 40 to 60 | 5 |

The histogram is drawn with `unit='minute'`.

1. How tall is the bar from 10 to 20, in percent per minute?
2. How tall is the bar from 20 to 40?
3. Which bin holds the most people? Answer like `0 to 10`.
4. Which bin has the tallest bar?
5. In a different histogram of 200 people, the bar from 5 to 15 has height 0.8 percent per minute. How many people are in that bin?

## Hint 1

What does the area of a bar stand for? What does its height stand for?

## Hint 2

Turn each count into a percent of 50, then divide by the bin's width. For number 5, go the other way: height times width gives percent.

## Hint 3

The 10 to 20 bin holds 15 of 50, which is 30%. It is 10 minutes wide. The 20 to 40 bin holds 40%, and it is 20 minutes wide.

## Solution

1. `3`
2. `2`
3. `20 to 40`
4. `10 to 20`
5. `16`

## Why it works

Height is percent ÷ width: 30 ÷ 10 = 3 and 40 ÷ 20 = 2. The 20 to 40 bin holds more people but spreads them over twice the width, so its bar is shorter. That is why "holds the most" and "is the tallest" can have different answers. For number 5, 0.8 × 10 = 8 percent, and 8% of 200 is 16.
