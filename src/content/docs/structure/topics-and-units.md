---
title: Topics, units and side units
description: The three folders that group learning resources.
---

Three kinds of folder group learning resources:

| Folder starts with | What students see | Goes in | Example |
| --- | --- | --- | --- |
| `topic` | A card on the course home page that opens its own page | The course, or a unit | [Topic](https://tutors.dev/topic/reference-course/topic-01-typical) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-01-typical)) |
| `unit` | A titled group of cards | A topic or the course | [Units](https://tutors.dev/topic/reference-course/topic-01-typical) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-01-typical/unit-1)) |
| `side` | A titled group in a column at the side | A topic or the course | [Side unit](https://tutors.dev/topic/reference-course/topic-02-side) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-02-side/side-unit)) |

Each needs one `.md` file, with any name, whose first line is the title.

## Topic

A topic usually covers a week or a subject. The line after the title is the summary on its card.

```markdown title="topic-01-html/topic.md"
# HTML

The structure of a web page
```

Add an image to the folder, or [an icon](/structure/cards/#icons), for the card.

A topic can hold learning resources directly. Add units when it has enough cards to need headings.

## Unit

A unit shows its title above its cards. It has no card of its own, so it needs no image.

```markdown title="unit-1/unit.md"
# This week's lecture and lab
```

Units placed directly in the course folder can hold topics. This is a useful way to divide a long course into parts.

## Side unit

A side unit works like a unit, but sits in a narrow column. Use it for things students return to, such as reference links. On a narrow screen it moves in line with the other groups.

```markdown title="side/side.md"
# Useful links
```

## Several weeks to a unit

This is the layout [`tutors create`](/commands/create/) makes:

```text
course/
├── unit-1/
│   ├── unit.md
│   ├── topic-01/
│   └── topic-02/
├── unit-2/
│   ├── unit.md
│   ├── topic-03/
│   └── topic-04/
└── side/
    └── side.md
```
