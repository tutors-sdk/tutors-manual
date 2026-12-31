---
title: Vercel
description: Publish a course on Vercel from a GitHub repository.
---

Vercel is an alternative to [Netlify](/publishing/netlify/). It publishes your course from GitHub each time you push a change.

1. Put your course in a GitHub repository, with `course.md` at the top level.
2. Add this file beside `course.md`:

   ```json title="vercel.json"
   {
     "version": 2,
     "buildCommand": "npx --yes tutors build",
     "outputDirectory": "json",
     "framework": null
   }
   ```

3. In [Vercel](https://vercel.com), create a project and choose your repository.
4. Deploy.

To check the course before each build, use `npx --yes tutors validate && npx --yes tutors build` as the build command.

## Your course's address

Use the full Vercel address after `https://tutors.dev/course/`, such as `https://tutors.dev/course/web-dev-2027.vercel.app`.

[Exporting `enrollment.yaml`](/configuration/enrollment/#build-the-list-from-your-visitors) isn't available for courses on Vercel.
