---
title: LaTeX
description: Write mathematics in notes and labs.
---

Write mathematics in LaTeX, between dollar signs. Tutors displays it with [KaTeX](https://katex.org/).

## In a sentence

```latex
The hypotenuse is $c = \sqrt{a^2 + b^2}$ in every right-angled triangle.
```

## On its own line

Use two dollar signs:

```latex
$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$
```

See the [LaTeX example](https://tutors.dev/lab/reference-course/topic-01-typical/unit-1/book-a/06) ([source](https://github.com/tutors-sdk/tutors-reference-course/blob/main/topic-01-typical/unit-1/book-a/06.06.md)), and KaTeX's list of [supported functions](https://katex.org/docs/supported.html).

## Ordinary dollar signs

Two dollar signs in one paragraph can be read as mathematics. If a price displays oddly, put a backslash before the sign: `\$20`.
