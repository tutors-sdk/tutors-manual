---
title: Lab
description: Step-by-step instructions.
---

A lab guides students through a practical, one step to a page.

| | |
| --- | --- |
| **Folder name** | starts with `lab` or `book`, such as `lab-1-first-page`. The two work the same way |
| **Required** | one numbered `.md` file for each step, and `img/main.png` for the card |
| **Optional** | an `archives` folder; a [`videoid`](/resources/video/) file |
| **Example** | [Lab](https://tutors.dev/lab/reference-course/topic-01-typical/unit-1/book-a) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-01-typical/unit-1/book-a)) |

```text
lab-1-first-page/
├── 00.Lab.md
├── 01.Setup.md
├── 02.Headings.md
├── 03.Exercises.md
├── archives/
│   └── starter.zip
└── img/
    ├── main.png
    └── browser.png
```

## Name the steps

Use two digits, a dot, a short title, then `.md`. In `01.Setup.md`:

- `01` sets the step's position
- `Setup` is the name in the lab's menu, and the end of the step's web address.

The first line inside each file is the full heading for that step.

The menu doesn't show the numbers. To add them, set [`labStepsAutoNumber`](/configuration/properties/#labstepsautonumber).

:::caution[Solutions are visible]
Every `.md` file in the folder becomes a step that students can open. Keep solutions elsewhere until you want to release them.
:::

## The card

- **Image:** `main` in the `img` folder, as `.png`, `.jpg` or another image type.
- **Title:** the short name of the first step. For `00.Lab.md`, that is "Lab", so choose a name that works on a card.

If there is no `img/main` image, Tutors uses an image in the lab folder, and the first line of the first step as the card title.

[Icons](/structure/cards/#icons) and [`order`](/structure/ordering/) go in the first step.

## Images and downloads

Images and zip files work as they do in a [note](/resources/note/#images): use `img` and `archives` folders inside the lab.

## PDF lab sheet

For instructions that are already a PDF, use a [tutorial](/resources/tutorial/).
