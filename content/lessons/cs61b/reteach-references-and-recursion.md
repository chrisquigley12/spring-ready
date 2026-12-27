---
id: reteach-references-and-recursion
title: "Second look: arrows and recursion"
area: cs61b
day: 8
minutes: 12
summary: "The two ideas every linked list needs, rebuilt slowly from one picture and one sentence."
links: [61b-textbook-ch03, 61b-java-visualizer-web, 61b-lec04-video-fa26]
---
## Recall

Answer from memory. The lessons to check are "Boxes, arrows and the golden rule" (Day 5) and "Recursion in Java" (Day 6).

1. What is in the box of an `int` variable? Of an `int[]` variable?
2. Say the two parts of a recursive method.

## Arrows: one question decides everything

Take any line that has an `=` in it and look at the **left** side.

- **Just a name**, like `b = ...`: the variable's own box changes. Nobody else notices.
- **A name followed by `[...]` or `.something`**, like `b[0] = ...`: follow the arrow and change the thing at the end. Everyone with an arrow to it notices.

```java
int[] a = {1, 2, 3};
int[] b = a;
b[0] = 50;
b = new int[] {8, 8, 8};
b[1] = 60;
IO.println(Arrays.toString(a)); // [50, 2, 3]
IO.println(Arrays.toString(b)); // [8, 60, 8]
```

```text
after line 3:   a [ --]--> [ 50 | 2 | 3 ]
                b [ --]-----^

after line 5:   a [ --]--> [ 50 | 2 | 3 ]
                b [ --]--> [ 8 | 60 | 8 ]
```

Line 3 has brackets on the left, so `a` sees it. Line 4 is just a name, so only `b` moves. By line 5, `b` points to a different array.

## The same question for methods

A parameter is a new variable. It starts with a copy of the caller's box. Then use the same test:

```java
public static void one(int[] nums) {
    nums[0] = 0;
}

public static void two(int[] nums) {
    nums = new int[] {0, 0};
}
```

```java
int[] a = {7, 7};
two(a);
IO.println(a[0]); // 7
one(a);
IO.println(a[0]); // 0
```

`one` has brackets on the left, so the caller sees the change. `two` is just a name.

## Recursion: one sentence decides everything

Finish this sentence before you write code:

> "If someone gave me the answer for ____, I would ____ to get my answer."

- Sum of 1 to `n`: "If someone gave me the answer for `n - 1`, I would add `n`."
- Length of a string: "If someone gave me the answer for the string without its first character, I would add 1."
- Whether `x` is in a list: "If someone gave me the answer for the rest of the list, I would return `true` if the first value is `x`, and otherwise their answer."

Then ask: when is there nothing smaller to ask about? That is the base case.

## Worked example

**Task:** return how many values in an array are 0, using recursion.

1. *The sentence.* "If someone gave me the count for everything after position `start`, I would add 1 if the value at `start` is 0."
2. *Nothing smaller?* When `start` is past the end. The count is 0.
3. *Write exactly that.*

```java
public static int zerosFrom(int[] nums, int start) {
    if (start == nums.length) {
        return 0;
    }
    int inRest = zerosFrom(nums, start + 1);
    if (nums[start] == 0) {
        return 1 + inRest;
    }
    return inRest;
}
```

```java
IO.println(zerosFrom(new int[] {0, 4, 0}, 0)); // 2
```

4. *Check it with two calls, not all of them.* For the last position, `inRest` is 0 and the value is 0, so the answer is 1. One position earlier the value is 4, so the answer passes through as 1. Both are right, so trust the rest.

Notice that `inRest` is a new variable in every call. The calls share the array, because each `nums` is an arrow to the same one.

## Your turn

Say the sentence for each of these out loud, then do the second-look problems:

- the product of 1 to `n`
- a string with every `'x'` removed
- the largest value in a list with at least one value

## Common mistakes

- **Tracing every call.** After two levels you lose your place. Check the base case and one step.
- **Asking the caller to see `nums = ...`.** If a method has to hand back a different array, it has to `return` it.
- **Using the smaller answer without a base case for it.** If the sentence has nothing to say about the empty input, the method will crash there.
