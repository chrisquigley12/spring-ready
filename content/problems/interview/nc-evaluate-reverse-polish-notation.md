---
id: nc-evaluate-reverse-polish-notation
title: Evaluate Reverse Polish Notation
area: interview
type: write
topic: stack
pattern: use the most recent values
difficulty: 2
minutes: 20
day: 10
runner: python
neetcode: true
links: [nc-evaluate-reverse-polish-notation]
compareWith:
  id: nc-valid-parentheses
  because: "each new symbol acts on the most recent items that haven't been used yet"
---
## Prompt

In this notation an operator comes **after** its two numbers: `["6", "2", "-"]` means 6 - 2. `tokens` is a valid expression as a list of strings: whole numbers and `+`, `-`, `*`, `/`. Return its value as an integer. Division drops the fraction, moving toward zero, so -7 / 2 gives -3.

## Starter

```python
def eval_rpn(tokens):
    pass
```

## Tests

```python
assert eval_rpn(["6", "2", "-"]) == 4, "order matters for minus"
assert eval_rpn(["42"]) == 42, "one number"
assert eval_rpn(["-5"]) == -5, "a negative number is not an operator"
assert eval_rpn(["3", "4", "+", "2", "*"]) == 14
assert eval_rpn(["20", "2", "3", "+", "/"]) == 4, "20 / (2 + 3)"
assert eval_rpn(["-7", "2", "/"]) == -3, "toward zero, not down"
assert eval_rpn(["0", "9", "/"]) == 0
```

## Hint 1

When you reach an operator, which two numbers does it use?

## Hint 2

Push numbers on a stack. At an operator, pop two values, combine them, and push the result. The first value you pop is the one on the **right** of the operator.

## Hint 3

```python
right = stack.pop()
left = stack.pop()
if token == '+':
    stack.append(left + right)
# three more operators; what does Python's // do with negatives?
```

## Solution

```python
def eval_rpn(tokens):
    stack = []
    for token in tokens:
        if token in ('+', '-', '*', '/'):
            right = stack.pop()
            left = stack.pop()
            if token == '+':
                stack.append(left + right)
            elif token == '-':
                stack.append(left - right)
            elif token == '*':
                stack.append(left * right)
            else:
                quotient = abs(left) // abs(right)
                stack.append(quotient if (left < 0) == (right < 0) else -quotient)
        else:
            stack.append(int(token))
    return stack.pop()
```

## Why it works

Every finished part of the expression becomes one number on the stack, ready for the next operator. Python's `//` rounds down, so -7 // 2 is -4. Dividing the absolute values and putting the sign back gives the asked-for -3. Java's `/` on ints already moves toward zero. O(n) time and space. Both this and "Valid Parentheses" are stack problems because each new symbol acts on the most recent items that haven't been used yet.
