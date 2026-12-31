---
title: Code blocks
description: Line numbers, highlighted lines, file names and change marks in code.
---

Code blocks in notes, labs and panel notes are coloured for their language and have a **Copy code** button. You can also number, name and mark their lines.

## Options

Add options after the language, on the line that opens the block. All are optional, and they can go in any order.

| Option | Effect |
| ------ | ------ |
| `title="server.js"` | Shows a file name above the code |
| `showLineNumbers` | Numbers the lines from 1 |
| `showLineNumbers=10` | Numbers the lines from 10 |
| `{2,4-5}` | Highlights lines 2, 4 and 5 |

This markdown:

~~~markdown
```js title="server.js" showLineNumbers {2,4-5}
import express from "express";
const app = express();

app.get("/", (req, res) => res.send("Hello"));
app.listen(3000);
```
~~~

gives:

```js title="server.js" showLineNumbers {2,4-5}
import express from "express";
const app = express();

app.get("/", (req, res) => res.send("Hello"));
app.listen(3000);
```

For part of a longer file, start the numbers where the extract starts:

```js showLineNumbers=10
app.use(express.json());
app.use(express.static("public"));
```

## Marks on single lines

To mark one line, end it with a comment. Students never see the comment.

| Comment | Effect |
| ------- | ------ |
| `[!code ++]` | Shows the line as added |
| `[!code --]` | Shows the line as removed |
| `[!code highlight]` | Highlights the line |
| `[!code focus]` | Blurs the other lines until the student points at the block |
| `[!code error]` | Marks the line in red |
| `[!code warning]` | Marks the line in amber |
| `[!code word:port]` | Highlights every `port` in the block |

This markdown:

~~~text
```ts
const port = 3000; // [!code --]
const port = process.env.PORT ?? 3000; // [!code ++]
app.listen(port); // [!code highlight]
```
~~~

gives:

```ts
const port = 3000; // [!code --]
const port = process.env.PORT ?? 3000; // [!code ++]
app.listen(port); // [!code highlight]
```

Write the comment the way the block's language does:

| Language | Comment |
| -------- | ------- |
| JavaScript, TypeScript, Java, C | `// [!code ++]` |
| Python, YAML, shell | `# [!code ++]` |
| HTML | `<!-- [!code ++] -->` |

When a student copies a block that shows a change, they get the code after the change, without the removed lines.

## Showing the marks themselves

To show a mark as written, use `text` as the block's language. In a `markdown` block, Tutors applies the marks.

## Code colours

Students choose their own code colours under **Preferences**. The default follows the page: GitHub Light on a light page, and Ayu Dark on a dark one.
