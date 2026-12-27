---
id: iv-two-pointers
title: Two pointers
area: interview
day: 1
minutes: 10
summary: Walk a sequence with two indexes so that each step rules something out for good.
links: [nc-roadmap]
---
## Recall

These are plain Python, so check yourself by running them.

1. If `s = "abc"`, what are `s[0]` and `s[len(s) - 1]`?
2. What does `"7".isalnum()` return? What about `" ".isalnum()`?

## The idea

Many problems ask about pairs: two characters, two numbers, two walls. Checking every pair takes a loop inside a loop. For 1,000 items that is about half a million pairs.

**Two pointers** means keeping two indexes and moving one at a time. ("Pointer" is only a name for an index here.) It works when each step lets you rule out an element **for good**. Then the whole job takes about as many steps as there are elements.

There are two common shapes.

**Opposite ends.** One index starts at each end, and they move toward each other.

```python
def reverse_in_place(items):
    left, right = 0, len(items) - 1
    while left < right:
        items[left], items[right] = items[right], items[left]
        left += 1
        right -= 1

letters = ['a', 'b', 'c', 'd']
reverse_in_place(letters)
print(letters)
```

```text
['d', 'c', 'b', 'a']
```

**Same direction.** One index reads every item. The other marks where the next kept item goes.

```python
def drop_zeros(items):
    write = 0
    for read in range(len(items)):
        if items[read] != 0:
            items[write] = items[read]
            write += 1
    return items[:write]

print(drop_zeros([0, 4, 0, 7]))
```

```text
[4, 7]
```

## When to think of it

- The input is **sorted**, or sorting it does no harm.
- The question is about a pair, or about comparing the two ends.
- You are asked for O(1) extra space.

## Worked example

**Task:** `nums` is sorted and may have negatives. Return the squares, also sorted. Don't call a sort function.

1. *Try a small case.* `[-4, -1, 2, 3]` has squares 16, 1, 4, 9. They are out of order because of the negatives.
2. *Where can the largest square be?* Only at one of the two ends. That points to opposite ends.
3. *What does a step rule out?* Compare the two ends. The larger square is the largest one left. Record it, then move that index inward.
4. *In what order do answers come?* Largest first, so fill the result from the back.

```python
def sorted_squares(nums):
    result = [0] * len(nums)
    left, right = 0, len(nums) - 1
    for spot in range(len(nums) - 1, -1, -1):
        if abs(nums[left]) > abs(nums[right]):
            result[spot] = nums[left] ** 2
            left += 1
        else:
            result[spot] = nums[right] ** 2
            right -= 1
    return result

print(sorted_squares([-4, -1, 2, 3]), sorted_squares([5]), sorted_squares([]))
```

```text
[1, 4, 9, 16] [25] []
```

5. *Cost?* One step per element: O(n) time.

## Your turn

Before you write today's problem, answer on paper: what are the two indexes, when does each one move, and when does the loop stop?

## Common mistakes

- **Moving neither index in some case.** The loop then never ends. Check that every branch moves something.
- **`<` or `<=`?** Use `left < right` when an element can't pair with itself.
- **Using it on unsorted data.** If a step can't rule anything out, the method skips right answers.
