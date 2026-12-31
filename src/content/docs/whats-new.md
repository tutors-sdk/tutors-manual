---
title: What's new
description: Recent changes to Tutors, newest first.
---

Each entry links to the page with the details.

## Tutors 18

- **Tutors now runs on Node, not Deno.** See [Moving from Deno](#moving-from-deno).
- **One program for everything.** [`tutors`](/commands/overview/) creates, imports, checks, builds and rearranges courses.
- **Course checking.** [`tutors validate`](/commands/validate/) finds problems before students do. There is also a [browser version](https://validator.tutors.dev/).
- **Teaching patterns.** [`tutors create`](/commands/create/) lays out a whole semester, with a calendar.
- **Rearranging.** [`tutors rewire`](/commands/rewire/) reorders, moves and hides items.
- **Better code blocks.** [Line numbers, highlighting and file names](/writing/code-blocks/), in colours that match light or dark.
- **High-contrast theme**, in students' [preferences](/teaching/student-view/#preferences).

### Moving from Deno

Courses that build with Deno still work, but get no new features. To move, change the command:

| Where | Old | New |
| --- | --- | --- |
| Netlify or Vercel | `deno run -A jsr:@tutors/tutors` | `npx --yes tutors build` |
| Tutors Lite | `deno run -A jsr:@tutors/tutors-lite` | `npx --yes tutors website` |

**On Netlify,** first look for `netlify.toml` in your course. If it has a `command` line, change it there. Otherwise:

1. Open your project in Netlify.
2. Go to **Project configuration**, **Build & deploy**, then **Build settings**, and choose **Configure**.
3. Change the build command, and keep the publish directory as `json`.
4. Under **Environment variables**, set `NODE_VERSION` to `22`.
5. Go to **Deploys** and trigger a new deploy.

**On Vercel,** change `buildCommand` in [`vercel.json`](/publishing/vercel/). **On GitHub Pages,** replace your workflow with [the current one](/publishing/github-pages/).

## Tutors 17.1

- **Code in quizzes**, in both [questions and answers](/resources/quiz/#code-in-questions).
- **Enrolment export**, to [build a class list from visitors](/configuration/enrollment/#build-the-list-from-your-visitors).
- **Reporting periods** in [Tutors Time](/teaching/tutors-time/#report-on-part-of-a-semester).
- **Courses on your own domain** work more reliably.
- **Content locks** report when a change [can't be saved](/teaching/educators/#content-locks).

## Tutors 16

- **[Quizzes](/resources/quiz/)**, for students to check their own understanding.

For every change, see the [full changelog](https://github.com/tutors-sdk/tutors-mono-repo/blob/main/CHANGELOG.md).
