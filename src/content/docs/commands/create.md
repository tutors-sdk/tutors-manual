---
title: tutors create
description: Make a new course, laid out week by week.
---

`tutors create` makes a new course folder. Run it on its own and it asks you questions:

```bash
npx tutors create
```

Or choose a teaching pattern and give the answers in the command:

```bash
npx tutors create --pattern lecture-lab --name "Web Development" --start 2027-01-25 --weeks 12 --reading-week 7
```

This makes a `web-development` folder, with a topic for each week and a calendar. It won't replace a folder that already exists.

## Patterns

| Pattern | Each week has |
| --- | --- |
| `lecture-lab` | Slides and a lab |
| `lecture-only` | Slides and reading |
| `project-based` | A project brief and a milestone lab |
| `flipped` | Reading before class, slides and a lab in class |

## Options

| Option | Required | Value |
| --- | --- | --- |
| `--pattern` | Yes | One of the patterns above |
| `--name` | Yes | Course name, in quotes |
| `--start` | Yes | First day of teaching, as `YYYY-MM-DD` |
| `--weeks` | No | Number of teaching weeks, from 1 to 52. The default is 12 |
| `--reading-week` | No | A reading week, placed after this many teaching weeks |
| `--lecturer` | No | Your name, in quotes |
| `--out` | No | Where to put the course |

## In the browser

The [Create wizard](https://tutors.dev/create) needs nothing installed. It asks for topics instead of weeks, and gives you a zip to download.
