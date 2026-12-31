---
title: Running commands
description: The tutors program, and what each command does.
---

The `tutors` program checks, builds and rearranges courses on your own computer. It is optional: you can also [create a course in the browser](https://tutors.dev/create), and Netlify can build it for you.

## Before you start

Install [Node.js](https://nodejs.org) 22 or later. There is nothing else to install.

Then open a terminal in your course folder and run:

```bash
npx tutors validate
```

The first time, Node asks whether to download `tutors`. Press Enter to accept.

## Commands

| Command | What it does |
| --- | --- |
| [`npx tutors create`](/commands/create/) | Makes a new course |
| [`npx tutors import`](/commands/import/) | Makes a course from files you already have |
| [`npx tutors validate`](/commands/validate/) | Lists problems, and fixes the simple ones |
| [`npx tutors build`](/commands/build/) | Builds the course for the Tutors reader |
| [`npx tutors website`](/commands/build/#tutors-website) | Builds a website that works on its own |
| [`npx tutors rewire`](/commands/rewire/) | Reorders, moves, renames, hides or removes items |
| `npx tutors --version` | Shows the version |

## Without Node

Each [release](https://github.com/tutors-sdk/tutors-mono-repo/releases) also has `tutors` programs for Windows, Mac and Linux that don't need Node.

## The older Deno commands

Commands starting `deno run -A jsr:@tutors/` still work, but no longer get new features. See [Moving from Deno](/whats-new/#moving-from-deno).
