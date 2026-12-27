---
id: d8-trace-join
title: How many rows does join make?
area: data8
type: trace
topic: join
pattern: count matches per key
difficulty: 2
minutes: 6
day: 11
runner: none
answers:
  - ["4", "4.0", "four"]
  - ["Course", "'Course'", "\"Course\""]
  - ["Bio", "'Bio'", "\"Bio\""]
  - ["Dee"]
  - ["4", "4.0", "four"]
---
## Prompt

```python
students = Table().with_columns(
    'Name', make_array('Ana', 'Bo', 'Cy', 'Dee'),
    'Course', make_array('Math', 'Bio', 'Math', 'Art'))
rooms = Table().with_columns(
    'Subject', make_array('Math', 'Bio', 'Bio', 'Chem'),
    'Room', make_array(101, 202, 203, 304))
j = students.join('Course', rooms, 'Subject')
```

1. What is `j.num_rows`?
2. What is the label of the first column of `j`?
3. What is `j.column(0).item(0)`?
4. Which student is missing from `j`?
5. What is `rooms.join('Subject', students, 'Course').num_rows`?

## Hint 1

Take one course at a time. How many students have it, and how many rooms?

## Hint 2

For each course, multiply the two counts, then add. The shared column comes first with the first table's label, and the rows are sorted by it.

## Hint 3

Math: 2 students × 1 room. Bio: 1 student × 2 rooms. Art and Chem each appear on only one side.

## Solution

1. `4`
2. `Course`
3. `Bio`
4. `Dee`
5. `4`

## Why it works

Math gives 2 rows and Bio gives 2, so 4 in all. Art and Chem have nothing on the other side and are dropped, which removes Dee. Rows are sorted by the shared column, so Bio comes before Math. Joining from the other side makes the same pairs, so it has the same number of rows. Only the label and the column order change.
