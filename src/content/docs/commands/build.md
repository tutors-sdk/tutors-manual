---
title: tutors build and website
description: Turn a course folder into something you can publish or open.
---

Two commands turn your course folder into a site:

| | `tutors build` | `tutors website` |
| --- | --- | --- |
| **Output folder** | `json` | `html` |
| **Students read it** | At tutors.dev | On the site itself |
| **Works without tutors.dev** | No | Yes |
| **Sign-in, locks, calendar, themes** | Yes | No |
| **Use it for** | Teaching | Previews, archives and other hosts |

Run either from the course folder. Neither changes your own files.

## tutors build

```bash
npx tutors build
```

Publish the `json` folder, or let [Netlify](/publishing/netlify/) or [Vercel](/publishing/vercel/) run this command for you. You can't preview the course by opening this folder.

## tutors website

```bash
npx tutors website
```

To preview the course, open `html/index.html` in your browser. The look differs a little from the full reader. See [Tutors Lite](/publishing/tutors-lite/) for what it leaves out and how to publish it.
