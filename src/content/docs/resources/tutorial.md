---
title: Tutorial
description: A PDF worksheet or handout.
---

A tutorial shows a PDF document, such as a lab sheet, exercise or handout.

| | |
| --- | --- |
| **Folder name** | starts with `tutorial`, such as `tutorial-1-exercises` |
| **Required** | one `.md` file with the title and summary, plus one PDF |
| **Optional** | an image for the card |
| **Example** | [Tutorial](https://tutors.dev/tutorial/reference-course/topic-07-reference/tutorial-1) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-07-reference/tutorial-1)) |

```text
tutorial-1-exercises/
├── tutorial.md
└── exercises.pdf
```

The [Create wizard](https://tutors.dev/create) calls these lab sheets.

## Tutorial, talk or lab?

| Use | For |
| --- | --- |
| **Tutorial** | A PDF that students read as a document |
| [**Talk**](/resources/talk/) | A PDF of slides |
| [**Lab**](/resources/lab/) | Instructions in markdown, split into steps |

## Without a PDF

A tutorial can also be a single markdown page. `tutors validate` then warns that the PDF is missing, so a [note](/resources/note/) is usually a better choice.
