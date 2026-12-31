---
title: Mermaid diagrams
description: Draw diagrams by describing them in text.
---

[Mermaid](https://mermaid.js.org/) draws diagrams from a text description. Use a code block with the language `mermaid`, in a note, lab or other page.

````markdown
```mermaid
flowchart LR
    Draft --> Check --> Publish
```
````

See the [Mermaid example](https://tutors.dev/lab/reference-course/topic-01-typical/unit-1/book-a/08) ([source](https://github.com/tutors-sdk/tutors-reference-course/blob/main/topic-01-typical/unit-1/book-a/08.08.md)).

## Kinds of diagram

The first line sets the kind:

| Diagram | First line |
| --- | --- |
| Flowchart | `flowchart TD` (down) or `flowchart LR` (across) |
| Sequence of messages | `sequenceDiagram` |
| Classes | `classDiagram` |
| States | `stateDiagram-v2` |
| Database entities | `erDiagram` |
| Project timeline | `gantt` |
| Pie chart | `pie` |

## Examples

```text title="A decision"
flowchart TD
    A[Start] --> B{Tests pass?}
    B -->|Yes| C[Publish]
    B -->|No| D[Fix]
    D --> B
```

```text title="Messages between two parties"
sequenceDiagram
    participant S as Student
    participant T as Tutors
    S->>T: Open the course
    T-->>S: Show the home page
```

```text title="Two classes"
classDiagram
    class Course {
        +string title
    }
    class Topic {
        +string title
    }
    Course o-- Topic
```

## If a diagram doesn't draw

Students see "Failed to render diagram" in its place. [`tutors validate`](/commands/validate/) finds these and names the line at fault. You can also test a diagram in the [Mermaid live editor](https://mermaid.live/).
