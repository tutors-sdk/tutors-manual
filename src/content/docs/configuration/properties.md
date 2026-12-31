---
title: Course properties
description: Every setting in properties.yaml, with its values and defaults.
---

`properties.yaml` holds the settings for a whole course. It sits in the course folder beside `course.md`, and is written in [YAML](https://circleci.com/blog/what-is-yaml-a-beginner-s-guide/): one `name: value` per line.

```yaml title="properties.yaml"
credits: Ada Lovelace
icon:
  type: fluent-color:book-open-lightbulb-24
  color: ffffff
llm: 2
```

## All properties

| Property | Values | Default | Effect |
| -------- | ------ | ------- | ------ |
| [`credits`](#credits) | text | none | Subtitle on the course home page |
| [`icon`](#icon) | `type` and `color` | `course.png` | Course icon |
| [`footer`](#footer) | image path | none | Image in the page footer |
| [`parent`](#parent) | course address | none | Home icon in the breadcrumbs |
| [`portfolio`](#portfolio) | `true` | off | Hides the contents list and search |
| [`slack`, `moodle`, `youtube`, `zoom`, `teams`, `podcast`](#companions) | web address | none | Links in the toolbar |
| [`companions`](#companions) | list | none | Links to any other service |
| [`github`](#github) | web address | none | Edit button on each page |
| [`auth`](#auth) | `1` | off | Students must sign in |
| [`private`](#private) | `1` | off | Leaves the course out of public listings |
| [`ignore`](#ignore-and-ignorepin) | list of folders | none | Hides topics |
| [`ignorepin`](#ignore-and-ignorepin) | number | none | PIN that reveals hidden topics |
| [`hideVideos`](#hidevideos) | `true` | off | Hides every video |
| [`labStepsAutoNumber`](#labstepsautonumber) | `true` | off | Adds short names to lab step links |
| [`defaultPdfReader`](#pdf-display) | `adobe`, `mozilla` | `adobe` | PDF viewer for talks |
| [`pdfOrientation`](#pdf-display) | `landscape`, `portrait` | `landscape` | Page shape in the Adobe viewer |
| [`whiteboard`](#whiteboard) | `1` | off | Shared whiteboard |
| [`llm`](#llm) | `0`, `1`, `2` | `0` | Course text for AI tools |

:::caution[Use the values exactly as shown]
`true` and `1` are not interchangeable. For example, `portfolio: 1` and `private: true` have no effect.
:::

## Appearance

### credits

The course author or organisation. It appears as the subtitle on the course home page.

```yaml
credits: Tutors Team
```

### icon

An icon from [Iconify](https://icon-sets.iconify.design/), used in place of a `course.png` image.

```yaml
icon:
  type: fa-solid:code-branch
  color: FFD601
```

Give both `type` and `color`. With only one of them, the reader ignores the icon.

### footer

The path, within the published course, of an image to show in the footer of every page, such as a sponsor's logo.

```yaml
footer: img/sponsors.png
```

### portfolio

For a course that is mainly links to other courses, such as a programme home page. Hides the contents list and search.

```yaml
portfolio: true
```

## Links

### parent

The course this one belongs to. It appears as a home icon in the breadcrumbs.

```yaml
parent: course/my-programme.netlify.app
```

### companions

Links to other services, shown as icons in the toolbar. Six have a property of their own:

```yaml
slack: https://my-workspace.slack.com/
moodle: https://moodle.example.edu/course/view.php?id=1
youtube: https://youtube.com/@my-channel
zoom: https://zoom.us/j/00000000000
teams: https://teams.microsoft.com/l/meetup-join/example
podcast: https://podcast.example.com/
```

For anything else, use `companions`:

```yaml
companions:
  piazza:
    link: https://piazza.com/
    title: Questions and answers for this course
    icon:
      type: academicons:piazza
      color: info
```

### github

Adds an edit button that opens the current page's source on GitHub. Include the branch in the address:

```yaml
github: https://github.com/my-org/my-course/blob/main
```

People who don't own the repository can still suggest edits. GitHub offers them a copy to change, then sends you a pull request.

## Access and visibility

### auth

Students must sign in with a GitHub account to go beyond the course home page. Signing in also turns on [Tutors Time and Tutors Live](/teaching/tutors-time/).

```yaml
auth: 1
```

Any GitHub account is accepted. To limit access to particular people, add a [`whitelist`](/configuration/enrollment/) to `enrollment.yaml`.

### private

Leaves the course out of the Tutors gallery, catalogue and live view, and removes the sign-in menu.

```yaml
private: 1
```

This doesn't restrict who can open the course. Anyone with the address can still read it.

### ignore and ignorepin

`ignore` hides the topics it lists. `ignorepin` sets a PIN that you can type anywhere on the course page to see them.

```yaml
ignorepin: 4019
ignore:
  # - topic-01-navigation
  # - topic-02-templating
  - topic-03-semantic-code
  - topic-04-starting-play
```

Here students see topics 1 and 2, and topics 3 and 4 are hidden. To release topic 3, put a `#` in front of its line and publish again.

:::tip
For new courses, use [content locks](/teaching/educators/#content-locks) instead. You turn them on and off from the course itself, without publishing again.
:::

## Content

### hideVideos

Hides every video in the course without deleting anything. This is useful when a course stays online after the teaching year ends.

```yaml
hideVideos: true
```

### labStepsAutoNumber

Adds each step's short name, taken from its file name, to the links to the previous and next steps. The lab's menu numbers the steps with or without this setting.

```yaml
labStepsAutoNumber: true
```

### PDF display

Talks open in the Adobe viewer unless you choose Mozilla's:

```yaml
defaultPdfReader: mozilla
```

The Adobe viewer shows one landscape slide at a time. For A4 documents, choose portrait:

```yaml
pdfOrientation: portrait
```

### whiteboard

Adds a button to the course navigation that opens a shared whiteboard.

```yaml
whiteboard: 1
```

### llm

Publishes the course in a form that AI tools can read: its text as markdown, plus a zip of the PDFs, for the whole course and for each topic.

| Value | Effect |
| ----- | ------ |
| `0` | Nothing is generated |
| `1` | The files are generated, but the course doesn't link to them |
| `2` | The files are generated, and an icon beside the search button links to them |

```yaml
llm: 2
```

The page is at the course's address with `llm` in place of `course`, such as [tutors.dev/llm/tutors-starter-course](https://tutors.dev/llm/tutors-starter-course).
