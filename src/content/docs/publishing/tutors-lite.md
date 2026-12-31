---
title: Tutors Lite
description: Publish or archive a course as a website that works on its own.
---

Tutors Lite turns your course into a complete website that doesn't depend on tutors.dev. The course folder is the same; only the command differs.

```bash
npx tutors website
```

Open `html/index.html` to see it.

## When to use it

- **Preview** a course on your own computer before publishing.
- **Archive** a course at the end of the year, or give students a copy.
- **Use another host**, such as your institution's own web server.
- **Keep a backup** in case tutors.dev is unavailable or blocked.

## What it leaves out

Tutors Lite has no sign-in, content locks, Tutors Time, Tutors Live, calendar, search or themes. Interactive resources such as quizzes, notebooks and whiteboards don't work as they do in the reader, so check the pages you need.

:::caution[Locks don't carry over]
Topics you've locked in the reader aren't locked in Tutors Lite. Remove anything students shouldn't see before you share it.
:::

## Give students a copy

1. Run `npx tutors website`.
2. Zip the `html` folder.
3. Share the zip. Students unzip it and open `index.html`.

Videos and other online content still need an internet connection.

## Publish it

Upload the contents of `html` to any web server. On Netlify, use these settings:

| Setting | Value |
| --- | --- |
| Build command | `npx --yes tutors website` |
| Publish directory | `html` |

To publish from a GitHub repository without another service, use [GitHub Pages](/publishing/github-pages/).

Compare a [Tutors Lite course](https://wit-hdip-comp-sci-2024.github.io/full-stack-1/) with [the same course in the reader](https://tutors.dev/course/wit-hdip-comp-sci-2024-full-stack-1).
