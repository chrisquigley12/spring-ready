---
id: nc-search-a-2d-matrix
title: Search a 2D Matrix
area: interview
type: write
topic: binary search
pattern: halve the range
difficulty: 2
minutes: 18
day: 12
runner: python
neetcode: true
links: [nc-search-a-2d-matrix]
compareWith:
  id: nc-binary-search
  because: "the values are in one sorted order, so one look at the middle rules out half of them"
---
## Prompt

Each row of `matrix` is sorted from small to large, and each row starts with a number larger than the last number of the row above. Return `True` if `target` is in the matrix. Use O(log(rows × columns)) time.

## Starter

```python
def search_matrix(matrix, target):
    pass
```

## Tests

```python
matrix = [[1, 4, 6], [9, 12, 15], [20, 21, 30], [31, 40, 50]]
for row in matrix:
    for value in row:
        assert search_matrix(matrix, value) == True, "every value should be found"
assert search_matrix(matrix, 7) == False, "falls between two rows"
assert search_matrix(matrix, 0) == False and search_matrix(matrix, 51) == False
assert search_matrix([[-3]], -3) == True and search_matrix([[-3]], 2) == False, "one value"
assert search_matrix([[1, 2, 3, 4]], 4) == True, "one row"
assert search_matrix([[1], [5], [8]], 5) == True, "one column"
assert search_matrix([], 1) == False and search_matrix([[]], 1) == False, "empty"
```

## Hint 1

If you wrote the rows one after another in a single line, what would be true of that line?

## Hint 2

Run an ordinary binary search on positions 0 to rows × columns - 1. Turn each middle position into a row and a column with division and remainder.

## Hint 3

```python
mid = (low + high) // 2
value = matrix[mid // columns][mid % columns]
```

## Solution

```python
def search_matrix(matrix, target):
    if not matrix or not matrix[0]:
        return False
    rows, columns = len(matrix), len(matrix[0])
    low, high = 0, rows * columns - 1
    while low <= high:
        mid = (low + high) // 2
        value = matrix[mid // columns][mid % columns]
        if value == target:
            return True
        if value < target:
            low = mid + 1
        else:
            high = mid - 1
    return False
```

## Why it works

Position `p` in the long line is in row `p // columns`, because each full row uses up `columns` positions, and the remainder is the column. Nothing is copied: O(log(rows × columns)) time, O(1) space. Both this and "Binary Search" are halving problems because the values are in one sorted order, so one look at the middle rules out half of them.
