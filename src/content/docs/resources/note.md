---
title: Note
description: A single page of text, images and code.
---

A note is one web page, written in markdown.

| | |
| --- | --- |
| **Folder name** | starts with `note`, such as `note-1-reading` |
| **Required** | one `.md` file with the whole page |
| **Optional** | an image for the card; an `img` folder; an `archives` folder; a [`videoid`](/resources/video/) file |
| **Example** | [Note](https://tutors.dev/note/reference-course/topic-01-typical/unit-2/note-1) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-01-typical/unit-2/note-1)) |

The first line is the title and the next is the summary. Both appear on the card, and the note's page shows everything.

```markdown title="note-1-reading/note.md"
# Reading for week 1

Three short articles

Read these before the lab, and bring one question to class.
```

See [Markdown](/writing/markdown/) for what you can write.

## Images

Put images in a folder named `img`, inside the note's folder:

```markdown
![The parts of an HTML element](img/element.png)
```

Don't use images from another resource's folder. The link breaks if you copy or move the note.

## Files to download

Put zip files in a folder named `archives`, inside the note's folder, and link to them:

```markdown
[Starter code](archives/starter.zip)
```

Use one `.md` file per note. If there are more, only the first is shown.
