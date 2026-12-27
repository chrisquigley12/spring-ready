---
id: java-arrays
title: Arrays
area: cs61b
day: 3
minutes: 12
summary: "Fixed-size rows of boxes: make them, loop over them, and choose between a new array and changing the old one."
links: [61b-textbook-ch03, 61b-devjava-arrays, 61b-lec03-slides-fa26]
---
## Recall

Answer from memory. The lessons to check are both from Day 2.

1. Write a loop header that visits 0, 1, 2, ... up to but not including `n`.
2. How do you get the last character of a String `s`?
3. What is `-7 % 2` in Java?

## A row of boxes that never grows

An array is a row of numbered boxes. Every box has the same type, and the number of boxes is fixed when you make it.

| Python list | Java array |
|---|---|
| `a = [4, 8, 6]` | `int[] a = {4, 8, 6};` |
| `a = [0] * 5` | `int[] a = new int[5];` |
| `len(a)` | `a.length` |
| `a[-1]` | `a[a.length - 1]` |
| `a.append(9)` | not possible |

```java
int[] a = {4, 8, 6};
a[1] = 10;
IO.println(a[1]); // 10
IO.println(a.length); // 3
int[] b = new int[2];
IO.println(b[0]); // 0
```

`new int[2]` fills the boxes with 0. A `boolean[]` starts as `false`, and a `String[]` starts as `null`, which means "nothing here yet".

`int[]` is the type "array of int". `length` has no parentheses, because it's a stored number and not a method.

## Two kinds of loop

```java
int[] a = {4, 8, 6};
for (int x : a) {
    IO.println(x);
}
for (int i = 0; i < a.length; i += 1) {
    a[i] = a[i] * 2;
}
IO.println(a[2]); // 12
```

The first is Python's `for x in a`. Use it when you only read values. The second gives you the position. You need it to change the array or to look at neighbors.

## Printing

Printing an array directly shows something like `[I@4e50df2e`, which is its type and a code. Use `Arrays.toString`. In a normal class it needs `import java.util.Arrays;` at the top.

```java
int[] a = {4, 8, 6};
IO.println(Arrays.toString(a)); // [4, 8, 6]
```

## Worked example

**Task:** return a **new** array with the difference between each value and the next. {3, 10, 6} gives {7, -4}. The input has at least one value.

1. *How long is the answer?* One shorter than the input. 3 values have 2 gaps.
2. *What goes in box `i`?* `nums[i + 1] - nums[i]`.
3. *Where does the loop stop?* `i + 1` must be a real position, so stop at the answer's length.

```java
public static int[] gaps(int[] nums) {
    int[] result = new int[nums.length - 1];
    for (int i = 0; i < result.length; i += 1) {
        result[i] = nums[i + 1] - nums[i];
    }
    return result;
}
```

4. *Edges?* One value gives an array of length 0. That is legal, and the loop never runs.
5. *Did I change the input?* No. Only `result` appears on the left of an `=`.

An array can't grow, so "count or work out the size, make the array, fill it" is a pattern you will use again and again.

## Your turn

On paper, write a method that returns a new array with every value of `nums` doubled. Then write one that doubles the values in `nums` itself. Which one has `void` in its first line, and why?

## Common mistakes

- **Going one too far.** With `i <= a.length` the last pass throws `ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3`.
- **Changing the loop variable.** In `for (int x : a) { x = 0; }`, `x` is a copy. The array stays the same and nothing warns you.
- **`{1, 2}` in the wrong place.** The short form only works on the line that creates the variable. Anywhere else write `new int[] {1, 2}`.
