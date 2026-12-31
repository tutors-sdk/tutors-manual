---
title: tutors import
description: Make a course from a folder of files or a Moodle backup.
---

`tutors import` makes a course from material you already have. It copies your files and never changes the originals.

```bash
npx tutors import my-slides --name "Web Development" --start 2027-01-25
```

## What you can import

| Source | Example |
| --- | --- |
| A folder | `my-slides` |
| A Moodle backup | `backup.mbz` |
| A Common Cartridge export | `course.imscc` |

## Name files by week

Tutors uses each file's name, or its folder's name, to decide which week it belongs to:

| Name | Goes in |
| --- | --- |
| `Week01.pdf` | Week 1 |
| `Lecture 3.pdf` | Week 3 |
| `Week 2/notes.md` | Week 2 |
| `handbook.pdf` | Listed for you to place yourself |

If no file names a week, no course is made. Each week becomes a topic, with four topics to a unit.

:::note
Word and PowerPoint files are listed rather than placed, because Tutors can't show them. Export them to PDF first.
:::

## Options

| Option | Required | Value |
| --- | --- | --- |
| `--name` | Yes | Course name, in quotes |
| `--start` | No | First day of teaching, as `YYYY-MM-DD`. Adds a calendar |
| `--lecturer` | No | Your name, in quotes |
| `--out` | No | Where to put the course |

Afterwards, place any files it listed, then run [`tutors validate`](/commands/validate/).
