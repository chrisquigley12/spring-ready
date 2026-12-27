---
id: references-golden-rule
title: Boxes, arrows and the golden rule
area: cs61b
day: 5
minutes: 12
summary: "Every assignment copies what is in the box. For objects and arrays, that is an arrow."
links: [61b-textbook-ch03, 61b-lec03-slides-fa26, 61b-java-visualizer-web, 61b-examprep02-sp26]
---
## Recall

Answer from memory. The lesson to check is "Static and instance" (Day 4).

1. How many copies of a static variable are there if you make five objects?
2. Why can't a static method use `this`?
3. In Python, what does `b = a` do when `a` is a list?

## What is in the box

Every variable is a box. What goes in it depends on the type.

- **Primitive types** (`int`, `double`, `boolean`, `char` and four others): the box holds the value itself.
- **Everything else** (arrays, strings, any object): the box holds an arrow to something stored elsewhere. The arrow is called a **reference**.

```text
int n = 7;               n [ 7 ]

int[] a = {1, 2};        a [ --]----> [ 1 | 2 ]
```

Python has no primitives. Every Python variable is an arrow.

## The golden rule

`y = x` copies what is in `x`'s box into `y`'s box. That is all it ever does. The course calls this the Golden Rule of Equals.

```java
int x = 7;
int y = x;
y = 9;
IO.println(x); // 7

int[] a = {1, 2};
int[] b = a;
b[0] = 9;
IO.println(a[0]); // 9
```

```text
x [ 7 ]     y [ 9 ]

a [ --]----> [ 9 | 2 ]
b [ --]------^
```

The rule was the same both times. The first copied a number. The second copied an arrow, so there are two arrows and one array. Two names for one object is called **aliasing**.

`b[0] = 9` follows the arrow and changes the array. `b = something` changes only `b`'s box.

## Calling a method is an assignment

When you call a method, each parameter gets a new box, and what is in the argument's box is copied into it. This is called **pass by value**.

```java
public static void tryToChange(int n, int[] nums) {
    n = 100;
    nums[0] = 100;
    nums = new int[] {5, 5};
}
```

```java
int k = 1;
int[] data = {1, 2};
tryToChange(k, data);
IO.println(k); // 1
IO.println(data[0]); // 100
IO.println(data[1]); // 2
```

- `n = 100` changed the method's own box. `k` is safe.
- `nums[0] = 100` followed an arrow to the caller's array. The caller sees it.
- `nums = new ...` moved the method's own arrow. The caller sees nothing.

## Worked example

**Task:** what does this print?

```java
int[] p = {1, 2, 3};
int[] q = {1, 2, 3};
int[] r = p;
r[1] = 7;
r = q;
r[2] = 8;
IO.println(p[1] + " " + p[2] + " " + q[1] + " " + q[2]); // 7 3 2 8
```

1. *How many arrays?* Two: one for `p`, one for `q`. The third line makes none.
2. `r[1] = 7`: `r` points at `p`'s array, so `p` is now 1, 7, 3.
3. `r = q`: move `r`'s arrow. Neither array changes.
4. `r[2] = 8`: `r` points at `q`'s array now, so `q` is 1, 2, 8.
5. Output: `7 3 2 8`.

The habit to build is to count the uses of `new` and `{...}` first. That is how many things exist.

## Your turn

Draw the boxes for this, then check with Java Visualizer. Which array does `s` point to at the end?

```java
int[] s = new int[2];
int[] t = s;
t = new int[] {4, 4};
t[0] = 6;
IO.println(s[0] + " " + t[0]); // 0 6
```

## Common mistakes

- **Drawing `b = a` as a second array.** If your picture has two arrays and there was one `new`, redraw it.
- **Pointing a variable at a variable.** Arrows go to objects, never to another variable's box.
- **Expecting a method to replace the caller's array.** `nums = new int[...]` inside a method is lost when it returns. Return the new array instead.
