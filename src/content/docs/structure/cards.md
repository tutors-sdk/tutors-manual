---
title: Cards, images and icons
description: Where a card's title, summary, image and icon come from.
---

Students open most things in Tutors from a card. Its content comes from the files in the resource's folder.

| Part of the card | Comes from |
| --- | --- |
| **Title** | The first line of the `.md` file |
| **Summary** | The next line that isn't blank |
| **Image** | An image file in the folder, or an icon |

```markdown title="talk-1-elements/talk.md"
# HTML elements

Headings, paragraphs and links
```

:::caution[Only one line of summary]
For talks, topics, links and most other cards, students never see text after the summary line. Put longer text in a [note](/resources/note/). Notes and labs show everything you write.
:::

## Images

- Use `.png`, `.jpg`, `.jpeg`, `.gif` or `.svg`.
- By convention, give the image the same name as the `.md` file, such as `talk.md` and `talk.png`.
- Keep one image in the folder. If there are several, Tutors uses the first in alphabetical order.
- In a [lab](/resources/lab/) or [notebook](/resources/notebook/), name the image `main` and put it in the `img` folder.
- Keep images under 2 MB. Larger ones load slowly on phones, and `tutors validate` reports them.

[Pica](https://nodeca.github.io/pica/demo) shrinks an image in your browser.

## Icons

An icon can replace the image. Choose one from [Iconify](https://icon-sets.iconify.design/), then add front matter at the very top of the `.md` file. Front matter is a block of settings between two `---` lines.

```markdown title="topic-01-html/topic.md"
---
icon:
  type: mdi:language-html5
  color: e34f26
---
# HTML

The structure of a web page
```

- `type` is the icon's name on Iconify.
- `color` is a colour code without the `#`.
- For a lab, put the front matter in the first step.
- For the course itself, set [`icon`](/configuration/properties/#icon) in `properties.yaml`.
