---
id: iv-stack
title: Stacks
area: interview
day: 9
minutes: 10
summary: When the newest unfinished item is the one you need next, keep the unfinished items on a stack.
links: [nc-roadmap]
---
## Recall

1. Why is a sliding window O(n) even with a loop inside a loop? (Day 5, Sliding window.)
2. Which three notes do you write before re-solving a problem? (Day 7, How to re-solve from memory.)

## The idea

A **stack** is a pile. You add to the top and take from the top, so the last item in is the first one out. In Python a list does the job:

```python
stack = []
stack.append('a')
stack.append('b')
print(stack[-1])
print(stack.pop(), stack)
```

```text
b
b ['a']
```

`append`, `pop()` and `stack[-1]` each take the same short time however tall the pile is. `pop(0)` doesn't, because every other item has to shift.

Java offers the same operations as `push`, `pop` and `peek`, usually on an `ArrayDeque`.

You have already used a stack without naming it. When a function calls another, the computer piles up the unfinished calls, and the newest one finishes first. That is how recursion works (Day 6 Java lesson on recursion).

## When to think of it

- Things **nest** or must be undone in reverse order: brackets, undo, folders.
- Each new item deals with the **most recent** unfinished one.
- "Find the next larger (or smaller) item" for every position. Here the stack holds the items still waiting for an answer.

A good test is to finish this sentence: "The stack holds everything that is still ___."

## Worked example

**Task:** whenever two equal letters are next to each other, remove both. Repeat until no such pair is left. `"abbac"` becomes `"aac"`, then `"c"`.

1. *Try it directly.* Search for a pair, remove it, start again. That can take a pass for each pair, so O(n²).
2. *What does a new letter need to know?* Only the last letter that survived.
3. *So what does the stack hold?* The letters that are still there.
4. *Each letter:* if it equals the top, both vanish, so pop. Otherwise push.

```python
def remove_pairs(s):
    kept = []
    for ch in s:
        if kept and kept[-1] == ch:
            kept.pop()
        else:
            kept.append(ch)
    return ''.join(kept)

print(remove_pairs('abbac'), remove_pairs('aaa'), repr(remove_pairs('')))
```

```text
c a ''
```

5. *Cost?* Each letter is pushed at most once and popped at most once: O(n) time, O(n) space.

Follow the stack for `abbac`: `a`, `ab`, `a`, empty, `c`. Removing the `b`s brings the two `a`s together, and the stack notices without going back.

## Your turn

For today's problem, finish the sentence first: "The stack holds every bracket that is still ___." Then list the ways a string can fail.

## Common mistakes

- **Reading the top of an empty stack.** `stack[-1]` and `stack.pop()` stop with `IndexError`. Check `if stack` first, on the left of `and`.
- **Forgetting what is left at the end.** Leftover items usually mean something, such as brackets that never closed.
- **Storing values when you need positions.** If the answer is a distance, push indexes.
