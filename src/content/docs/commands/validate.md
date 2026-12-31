---
title: tutors validate
description: Find problems in a course, and fix the simple ones.
---

`tutors validate` checks a course folder and says what to fix. Run it before you publish.

```bash
npx tutors validate
```

It checks folder and file names, missing files, settings, images, links, quizzes, slides and diagrams. It doesn't check that addresses of other websites work.

## Results

| Label | Meaning |
| --- | --- |
| `error` | Something is broken or missing for students. Fix it before publishing |
| `warn` | Worth fixing, but the course still works |
| `info` | Something to know, such as an empty topic |

Each result has a code, such as `V004`. See [Troubleshooting](/troubleshooting/#messages-from-tutors-validate) for what each one means.

## Fix problems automatically

To see what would change, without changing anything:

```bash
npx tutors validate --plan
```

To make the changes:

```bash
npx tutors validate --fix
```

Only safe fixes are made, such as adding a missing `netlify.toml`. The rest are left for you.

## Options

| Option | Effect |
| --- | --- |
| `[folder]` | Checks another folder: `npx tutors validate ../my-course` |
| `--plan` | Shows the automatic fixes |
| `--fix` | Makes the automatic fixes |
| `--strict` | Counts warnings as failures |
| `--format` | Output as `text`, `json` or `sarif` |

## In an automated build

The exit code tells other programs the result. [Netlify](/publishing/netlify/) uses it to stop a course with errors from being published.

| Code | Meaning |
| --- | --- |
| `0` | No errors |
| `1` | Errors |
| `2` | Warnings, with `--strict` |
| `3` | The folder couldn't be read, or the command was wrong |

## In the browser

The [Tutors Validator](https://validator.tutors.dev/) needs nothing installed. Give it the address of a published course or a zip of your course folder. A zip is checked in your browser and never uploaded.
