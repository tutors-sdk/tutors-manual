---
title: Talk
description: Slides, as a PDF or written in markdown.
---

A talk shows a set of slides. Supply them as a PDF, or write them in markdown with Marp.

| | |
| --- | --- |
| **Folder name** | starts with `talk`, such as `talk-1-elements` |
| **Required** | one `.md` file with the title and summary, plus a PDF or a `.marp` file |
| **Optional** | an image for the card; a [`videoid`](/resources/video/) file |
| **Example** | [PDF talk](https://tutors.dev/talk/reference-course/topic-01-typical/unit-1/talk-1-intro) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-01-typical/unit-1/talk-1-intro)), [Marp talk](https://tutors.dev/talk/reference-course/topic-01-typical/unit-1/talk-2-explore) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-01-typical/unit-1/talk-2-explore)) |

Use one set of slides per folder. If there are more, only one is shown.

## PDF slides

```text
talk-1-elements/
├── talk.md
├── talk.png
└── elements.pdf
```

Export PowerPoint, Keynote or Google Slides to PDF first. Tutors can't show the original files.

Students can switch between the Adobe viewer and their browser's own PDF reader, or open the original. To set the first choice, or to show portrait documents, see [PDF display](/configuration/properties/#pdf-display).

## Marp slides

[Marp](https://marp.app/) turns markdown into slides. Put the slides in a `.marp` file beside the `.md` file:

```markdown title="talk-1-elements/talk.marp"
---
marp: true
theme: default
paginate: true
---

# HTML elements

---

## Headings

- `h1` is the page title
- `h2` starts a section
```

- `marp: true` is required.
- A line containing only `---` starts a new slide.
- The themes are `default`, `gaia` and `uncover`.
- Tutors removes scripts from slides to keep students safe.

## Video only

With a `videoid` file and no slides, the card opens the [video](/resources/video/).
