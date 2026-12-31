---
title: Course folder
description: The files and folders that make up a Tutors course.
---

A Tutors course is an ordinary folder. The start of each folder's name tells Tutors what the folder holds, and the files inside supply the content.

```text title="A small course"
web-development/
├── course.md
├── course.png
├── properties.yaml
├── netlify.toml
├── topic-01-html/
│   ├── topic.md
│   ├── topic.png
│   ├── talk-1-elements/
│   │   ├── talk.md
│   │   └── elements.pdf
│   └── lab-1-first-page/
│       ├── 00.Lab.md
│       ├── 01.Setup.md
│       └── img/main.png
└── topic-02-css/
    └── topic.md
```

## Files in the course folder

| File | Required | Purpose |
| --- | --- | --- |
| `course.md` | Yes | Course title and description |
| `properties.yaml` | Yes | [Course settings](/configuration/properties/) |
| `course.png` | No | Course image. Other image types work too |
| `calendar.yaml` | No | [Course calendar](/configuration/calendar/) |
| `enrollment.yaml` | No | [Educators, students and access](/configuration/enrollment/) |
| `netlify.toml` | For Netlify | [Publishing settings](/publishing/netlify/) |

### course.md

The first line is the title. The rest is the course description, shown under **Course Info**.

```markdown title="course.md"
# Web Development

Build and publish websites with HTML, CSS and JavaScript.
```

## Folder names

Start with the kind of content, add a number, then a few words to remind you what it is:

| Use | Avoid | Why |
| --- | --- | --- |
| `topic-01-introduction` | `Topic 01 Introduction` | Capitals and spaces can break links |
| `talk-2-selectors` | `selectors-talk` | The kind must come first |
| `topic-02`, `topic-10` | `topic-2`, `topic-10` | Without the zero, 10 sorts before 2 |

Folder names become web addresses, so renaming one breaks existing links to it.

The kinds are [topics, units and side units](/structure/topics-and-units/), which group content, and [learning resources](/resources/overview/), which are the content.

:::caution[Folders Tutors doesn't recognise]
A folder whose name doesn't start with a known kind isn't part of the course, so students won't see it as a card. [`tutors validate`](/commands/validate/) lists these folders.

Don't use such a folder for private files. Some file types inside it are still copied to the published site.
:::

## Files that are published

Images, PDFs, zips and common code and data files are copied with your course. Word, PowerPoint, Keynote and WebP files are not. Export slides to PDF, and put anything students should download in a zip.

`json` and `html` are generated when you build. Don't edit them, as your changes are overwritten.
