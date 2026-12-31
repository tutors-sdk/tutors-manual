---
title: Markdown
description: The markdown you can use in notes, labs and other pages.
---

Tutors pages are written in markdown: plain text with a few symbols for formatting. If it's new to you, start with this [short guide](https://www.markdownguide.org/basic-syntax/).

## Basics

| To get | Write |
| --- | --- |
| Heading | `## Heading` |
| **Bold** | `**bold**` |
| *Italic* | `*italic*` |
| Link | `[Tutors](https://tutors.dev)` |
| Image | `![Description](img/photo.png)` |
| Bullet list | `- item` |
| Numbered list | `1. item` |
| Quotation | `> text` |
| Code in a sentence | `` `code` `` |
| Horizontal line | `---` |

Tables work too:

```markdown
| Element | Purpose |
| ------- | ------- |
| `h1`    | Title   |
| `p`     | Text    |
```

Links open in a new tab, except links to a lab.

## Extras

| To get | Write |
| --- | --- |
| Table of contents | `[[toc]]` on a line of its own |
| Highlighted text | `==important==` |
| Subscript | `H~2~O` |
| Superscript | `x^2^` |
| Emoji | `:rocket:` |
| Footnote | `Text[^1]`, then `[^1]: The footnote` on its own line |
| Definition | The term, then `: its meaning` on the next line |

## More than text

| Content | See |
| --- | --- |
| Code | [Code blocks](/writing/code-blocks/) |
| Mathematics | [LaTeX](/writing/latex/) |
| Diagrams | [Mermaid diagrams](/writing/mermaid/) |
| Video and audio | [Embedded video and podcasts](/writing/embedded-media/) |

You can also use HTML in a page.

## Link to another page in the course

Copy the page's address from your browser and leave out `https://tutors.dev`:

```markdown
[Lab 1](/lab/my-course/topic-01-html/lab-1-first-page)
```

These addresses use folder names, so update the link if you rename a folder.
