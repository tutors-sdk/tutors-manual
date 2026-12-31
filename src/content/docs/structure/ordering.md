---
title: Order of cards
description: The default order of cards, and how to change it.
---

Within a topic, unit or side unit, cards are grouped by kind. Within each kind, they follow the alphabetical order of their folder names.

## Default order

1. Talk
2. Tutorial
3. Lab
4. Note
5. Web link
6. GitHub link
7. Archive
8. Notebook
9. Whiteboard
10. Quiz

Folders starting with `book` come just before those starting with `lab`, though both are labs.

[Panels](/resources/panels/) and [podcasts](/resources/podcast/) appear above the cards. On the course home page, units come before topics.

## Change the order within a kind

Number the folders: `talk-1-intro`, `talk-2-elements`. Use two digits if there could be ten or more. To renumber folders that already exist, use [`tutors rewire reorder`](/commands/rewire/).

## Mix different kinds

To put a note before a talk, for example, add an `order` number in front matter at the top of the `.md` file:

```markdown title="note-1-read-first/note.md"
---
order: 1
---
# Read this first
```

- Cards with an `order` come first, lowest number first. The rest follow in the default order.
- For a lab, put `order` in the first step.
- `order` works for cards, not for units, side units or panels.

See the [ordering example](https://tutors.dev/topic/reference-course/topic-08-ordering) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-08-ordering)).
