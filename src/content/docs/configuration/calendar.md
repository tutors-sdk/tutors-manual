---
title: Course calendar
description: Show the semester week by week with calendar.yaml.
---

`calendar.yaml` adds a calendar to the course menu, with the current week highlighted. It sits in the course folder beside `course.md`.

```yaml title="calendar.yaml"
title: Semester 2
year: 2027
weeks:
  - date: 2027-01-25
    week: 1
    topic: HTML

  - date: 2027-02-01
    week: 2
    topic: CSS
    assessment:
      name: Assignment 1
      due: 2027-02-05
      percentage: 20
      submission: Online (Moodle)

  - date: 2027-02-08
    week: ~
    topic: Reading week
```

[`tutors create`](/commands/create/) writes this file for you when you choose a teaching pattern.

## Calendar fields

| Field | Required | Value |
| --- | --- | --- |
| `title` | Yes | Heading for the calendar |
| `year` | No | Shown after the title |
| `weeks` | Yes | The list of weeks |

## Fields for each week

| Field | Required | Value |
| --- | --- | --- |
| `date` | Yes | First day of the week, as `YYYY-MM-DD` |
| `topic` | Yes | What the week covers |
| `week` | No | Week number. Use `~`, or leave it out, for a break |
| `assessment` | No | Assessment details, or `~` for none |

An assessment can have a `name`, `due` date, `percentage` and `submission`, which says how to hand it in.

## How weeks work

- A week lasts until the next one in the list begins. The last week lasts seven days.
- If no week matches today, the calendar button shows the calendar's title.
- With no weeks listed, there is no calendar button.

## Older format

Courses that use this earlier format still work. It has no week numbers or assessments.

```yaml
title: Semester 2
weeks:
  - 2027-01-25:
      title: HTML
      type: topic
  - 2027-02-08:
      title: Reading week
      type: break
```
