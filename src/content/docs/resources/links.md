---
title: Web and GitHub links
description: Cards that open a website or a GitHub repository.
---

A link card opens another website. There are two kinds, which differ in the file that holds the address.

## Web link

| | |
| --- | --- |
| **Folder name** | starts with `web`, such as `web-1-mdn` |
| **Required** | one `.md` file with the title and summary, plus a file named `weburl` |
| **Optional** | an image for the card |
| **Example** | [Web links](https://tutors.dev/wall/web/reference-course) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-01-typical/unit-2/web-1)) |

`weburl` has no file extension. Its first line is the address, and nothing else:

```text title="web-1-mdn/weburl"
https://developer.mozilla.org/
```

To link to another page in Tutors, you can leave out `https://tutors.dev`, as in `/course/reference-course`.

## GitHub link

| | |
| --- | --- |
| **Folder name** | starts with `github`, such as `github-1-starter` |
| **Required** | one `.md` file with the title and summary, plus a file named `githubid` |
| **Optional** | an image for the card |
| **Example** | [GitHub links](https://tutors.dev/wall/github/reference-course) |

`githubid` has no file extension. Its first line is the full address of the repository:

```text title="github-1-starter/githubid"
https://github.com/tutors-sdk/tutors-reference-course
```

:::tip[Hidden .txt endings]
Windows and some text editors add `.txt` to these files and may hide it. If a link doesn't work, check that the file is named exactly `weburl` or `githubid`.
:::
