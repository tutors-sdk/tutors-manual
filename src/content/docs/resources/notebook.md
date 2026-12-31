---
title: Notebook
description: A Jupyter notebook.
---

A notebook shows a Jupyter notebook as a page in your course.

| | |
| --- | --- |
| **Folder name** | starts with `notebook`, such as `notebook-1-lists` |
| **Required** | one `.md` file with the title and summary, plus one `.ipynb` file |
| **Optional** | `img/main.png`, or an image in the folder, for the card |
| **Example** | [Notebook](https://tutors.dev/notebook/reference-course/topic-01-typical/unit-1/notebook-a) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-01-typical/unit-1/notebook-a)) |

```text
notebook-1-lists/
├── notebook.md
├── lists.ipynb
└── img/
    └── main.png
```

If the folder has more than one `.ipynb` file, only the first is shown.

## Running code

Students can edit and run Python cells in their browser, with nothing to install. Python runs through [Pyodide](https://pyodide.org/), which downloads the first time it's used, so the first run is slower. Packages that Pyodide doesn't include may not work.

Saved output is published with the notebook. Clear the output before publishing if you want students to run the code themselves.
