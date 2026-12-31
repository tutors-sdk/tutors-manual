---
title: Netlify
description: Publish a course on Netlify, by dragging a folder or from GitHub.
---

Netlify hosts your course files, and students read the course at tutors.dev. A free Netlify account is enough to start.

| Route | Good for | To update the course |
| --- | --- | --- |
| [Drag and drop](#drag-and-drop) | Getting started without GitHub | Build and drag again |
| [From GitHub](#from-github) | Courses you change often | Push to GitHub |

## Drag and drop

1. In a terminal, open your course folder and run:

   ```bash
   npx tutors build
   ```

2. Sign in to Netlify and open [Netlify Drop](https://app.netlify.com/drop).
3. Drag the **`json`** folder, not the course folder, onto the page.
4. Rename the site to something short and memorable in its settings.

To update the course, build again, then drag the new `json` folder onto the same site's **Deploys** page.

## From GitHub

Netlify rebuilds the course each time you push a change.

1. Put your course in a GitHub repository, with `course.md` at the top level.
2. Add the `netlify.toml` below, if your course doesn't have one. `npx tutors validate --fix` can write it for you.
3. In Netlify, add a new project from an existing repository, and choose yours.
4. Deploy. The settings come from `netlify.toml`.

```toml title="netlify.toml"
[build]
  command = "npx --yes tutors validate && npx --yes tutors build"
  publish = "json"

[build.environment]
  NODE_VERSION = "22"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    Access-Control-Allow-Origin = "*"
```

A course with errors isn't published. The previous version stays online, and the deploy log says what to fix. To publish regardless, remove `npx --yes tutors validate &&`.

The last section lets tutors.dev read your files, so keep it.

## Your course's address

Put your Netlify site's name after `https://tutors.dev/course/`:

| Netlify site | Course address |
| --- | --- |
| `web-dev-2027.netlify.app` | `https://tutors.dev/course/web-dev-2027` |

Opening the Netlify address takes students to the same place.

If the course doesn't open, see [Troubleshooting](/troubleshooting/#publishing).
