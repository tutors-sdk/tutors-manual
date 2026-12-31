---
title: Quiz
description: A self-check quiz, written in markdown.
---

A quiz lets students check their own understanding. They answer one question at a time, see a score, and can try again.

| | |
| --- | --- |
| **Folder name** | starts with `quiz-`, such as `quiz-1-recursion` |
| **Required file** | one `.md` file with any name |
| **Optional file** | an image with the same name as the `.md` file, for the card |
| **Example** | [Quiz demo](https://tutors.dev/quiz/reference-course/topic-07-reference/quiz-1) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-07-reference/quiz-1)) |

:::caution[Not for graded work]
The answers are sent to the student's browser with the quiz, and scores aren't recorded. Use a system such as Moodle for anything that counts towards a grade.
:::

## Example

The first heading is the title. The questions go in a `quiz` block, and any other text appears on the page as usual.

````markdown title="quiz-1-recursion/quiz.md"
# Recursion check

Answer these before starting the lab.

```quiz
question: What does a base case do?
options:
  - Ends the recursion
  - Starts the recursion
correct: 0
---
question: Every recursive function needs a base case.
type: true-false
correct: true
```
````

Put a line containing only `---` between questions.

## Question fields

| Field | Required | Value |
| ----- | -------- | ----- |
| `question` | Yes | The question |
| `type` | No | `multiple-choice` (the default) or `true-false` |
| `options` | For multiple choice | A list of at least two answers |
| `correct` | Yes | The position of the right answer, or `true` or `false` |

**Positions count from 0**, so `correct: 0` is the first answer and `correct: 1` is the second.

Questions and answers can use markdown, such as `code`, emphasis and links.

## Quiz settings

To set these, add a section before the first question:

```yaml
title: Recursion fundamentals
time_limit: 30
---
question: What does a base case do?
```

| Setting | Value |
| ------- | ----- |
| `title` | A title for the quiz. Without it, the page's own title is used |
| `time_limit` | Seconds allowed for each question, as a whole number. The reader doesn't apply this yet |

## Code in questions

A question or an answer can hold a code block. Open and close the quiz with **four** backticks, so the code can use three:

`````markdown
````quiz
question: What does this print?

```js
console.log([1, 2, 3].map((x) => x * 2));
```
options:
  - |
    ```js
    [2, 4, 6]
    ```
  - "`[1, 2, 3]`"
  - It throws a `TypeError`
correct: 0
````
`````

Start an answer with `|` when it runs over several lines, and indent the lines below it.

## If a question is missing

Tutors leaves out a question that it can't mark fairly. Run `npx tutors validate` to find out which one and why.

| Problem | Fix |
| ------- | --- |
| No question text | Add `question:` |
| Fewer than two answers | Add more under `options:` |
| No right answer given | Add `correct:` |
| `correct` is past the end of the list | Count from 0, not 1 |
| `correct` isn't `true` or `false` in a `true-false` question | Use one of those two |
| A second `quiz` block on the page | Move it to its own `quiz-` folder. Only the first is used |
