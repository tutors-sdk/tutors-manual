---
title: tutors rewire
description: Reorder, move, rename, hide or remove items in a course.
---

`tutors rewire` rearranges a course without you having to rename folders by hand. Run it from the course folder.

| Action | Command |
| --- | --- |
| Reorder | `npx tutors rewire reorder topic-01 talk-2 talk-1` |
| Move | `npx tutors rewire move topic-01/lab-1 topic-02` |
| Change a title | `npx tutors rewire retitle topic-01/talk-1 "HTML basics"` |
| Hide from students | `npx tutors rewire hide topic-03` |
| Show again | `npx tutors rewire show topic-03` |
| Remove | `npx tutors rewire remove topic-01/talk-1` |
| Put back | `npx tutors rewire restore talk-1 topic-01` |

Name an item by its path in the course, such as `unit-1/topic-01/talk-1`.

:::tip[Look before you change anything]
Add `--plan` to any command to see what it would do, without doing it.
:::

## Reorder

Give the folder, then **every** item of one kind in the new order. The items' folders are renumbered to match. For topics at the top of the course, use `""` as the folder:

```bash
npx tutors rewire reorder "" topic-02 topic-01 topic-03
```

You can only reorder items of the same kind. To mix kinds, see [Order of cards](/structure/ordering/#mix-different-kinds).

## Move

A moved item may get a new number to fit in with its neighbours. Its web address changes, so update any links to it.

## Hide

Only a topic or unit at the top of the course can be hidden. This adds it to [`ignore`](/configuration/properties/#ignore-and-ignorepin) in `properties.yaml`, so publish the course again afterwards. If students sign in, [content locks](/teaching/educators/#content-locks) do this without publishing.

## Remove

A removed item goes to a `.tutors-bin` folder inside the course, which Tutors never publishes. You can put it back until you delete that folder.

## Work on another folder

Add `--course` and the course's location:

```bash
npx tutors rewire hide topic-03 --course ../my-course
```
