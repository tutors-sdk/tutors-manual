---
title: Troubleshooting
description: Fix common problems, and look up messages from tutors validate.
---

Start with [`npx tutors validate`](/commands/validate/), or the [Tutors Validator](https://validator.tutors.dev/) in your browser. Most problems below have a message that names the file at fault.

## Something is missing or wrong

| Problem | Likely cause |
| --- | --- |
| A card doesn't appear | Its folder name doesn't [start with a known kind](/resources/overview/) |
| A topic doesn't appear | It's [locked](/teaching/educators/#content-locks) or listed under [`ignore`](/configuration/properties/#ignore-and-ignorepin) |
| A card opens to nothing | The PDF is missing, or the file is PowerPoint or Word |
| Text is missing from a page | It comes after the summary line. [Use a note](/structure/cards/) |
| An image is broken | The name doesn't match exactly. Capitals count: `Photo.PNG` isn't `photo.png` |
| Topics are in the wrong order | Numbers need two digits: `topic-02`, not `topic-2` |
| A web link doesn't open | The file is named `weburl.txt`, not `weburl` |
| A setting has no effect | `true` and `1` are [not interchangeable](/configuration/properties/) |
| Educator Control doesn't appear | You aren't signed in, or your GitHub username isn't under `educators` |
| A student can't open the course | Their GitHub username isn't in the [`whitelist`](/configuration/enrollment/) |

## Publishing

| Problem | Fix |
| --- | --- |
| The address shows "Page not found" | Publish the `json` folder. For Tutors Lite, publish `html` |
| tutors.dev can't open the course | Check the site's name in the address, and that `netlify.toml` includes the [`headers` section](/publishing/netlify/#from-github) |
| Netlify says the build failed | Read the end of the deploy log. It lists the errors in your course |
| The log complains about Node | Set `NODE_VERSION` to `22` in `netlify.toml` |
| Your change doesn't show | Check that the latest deploy finished, then reload the page |
| `npx` isn't recognised | Install [Node.js](https://nodejs.org) 22 or later, then open a new terminal |

## Messages from tutors validate

### Errors

Fix these before publishing.

| Code | Problem | Fix |
| --- | --- | --- |
| `V001` | There is no `course.md` | Add one, or check that you're in the course folder |
| `V002` | A folder name isn't a known kind, so its content is left out | Rename it to start with a [known kind](/resources/overview/) |
| `V003` | A topic, unit or side unit has no `.md` file | Add one with a title |
| `V004` | A talk, note or lab has missing, extra or misnamed files | See [Talk](/resources/talk/), [Note](/resources/note/) or [Lab](/resources/lab/) |
| `V005` | A link has no address | Put it on the first line of [`weburl` or `githubid`](/resources/links/) |
| `V006` | A settings file can't be read | Indent with spaces, not tabs, and put a space after each colon |
| `V013` | A quiz question can't be shown | See [If a question is missing](/resources/quiz/#if-a-question-is-missing) |
| `V015` | A Marp file isn't marked as slides | Add [`marp: true`](/resources/talk/#marp-slides) at the top |
| `V017` | A diagram won't draw | Check the line it names in the [Mermaid live editor](https://mermaid.live/) |
| `V020` | A published course's data has the wrong shape | Build and publish the course again |

### Warnings

The course still works, but these are worth fixing.

| Code | Problem | Fix |
| --- | --- | --- |
| `V007` | A name has capitals, spaces or accents | Use small letters, numbers and hyphens |
| `V008` | A page has no title | Put the title on the first line |
| `V009` | An image is missing or over 2 MB | Correct its name, or [make it smaller](/structure/cards/#images) |
| `V010` | Topic numbers are missing or skip | Number them `topic-01`, `topic-02` and so on |
| `V011` | `netlify.toml` is missing or publishes the wrong folder | Run `npx tutors validate --fix`, or see [Netlify](/publishing/netlify/) |
| `V014` | A quiz setting is wrong, or there is a second quiz block | See [Quiz](/resources/quiz/) |
| `V016` | A Marp talk has two decks, an unknown theme or a script | See [Marp slides](/resources/talk/#marp-slides) |
| `V018` | A folder of working files isn't part of the course | Nothing, unless it holds course material |
| `V019` | Lab step numbers skip, or start above 01 | Renumber the steps |
| `V021` | A page uses a file outside its own folder | Copy the file into the folder |
| `V022` | Students won't see text after a card's summary | Move it to a [note](/resources/note/) |
| `V023` | A talk or tutorial has no slides or PDF yet | Add the file |

`V012` is for information only: a topic, unit or side unit is still empty.

## Get help

Search or report a problem in [Tutors issues on GitHub](https://github.com/tutors-sdk/tutors-mono-repo/issues). Include the course address and any message you see.
