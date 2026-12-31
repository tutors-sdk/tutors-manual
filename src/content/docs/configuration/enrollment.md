---
title: Enrolment
description: List educators, students and who may open the course in enrollment.yaml.
---

`enrollment.yaml` lists the people on a course by their GitHub usernames. It sits in the course folder beside `course.md`, and applies only when students [sign in](/teaching/access/). Note the spelling of the file name, with two l's.

```yaml title="enrollment.yaml"
educators:
  - ada-lovelace

whitelist:
  - alice-codes
  - "20104567"

students:
  - name: Alice Murphy
    id: alice-codes
  - name: Bob Byrne
    id: "20104567"
```

:::caution[This file is public]
Anything you publish with a course can be read by anyone who finds it. Check that your institution allows you to publish students' names and usernames before adding them.
:::

## Fields

All three are optional.

| Field | Value | Effect |
| --- | --- | --- |
| `educators` | List of GitHub usernames | These people can use [Educator Control](/teaching/educators/) |
| `whitelist` | List of GitHub usernames | Only these people and the educators can open the course |
| `students` | List of `name` and `id` | Limits [Tutors Time](/teaching/tutors-time/) reports to these students |

- **`whitelist` needs `auth: 1`** in [`properties.yaml`](/configuration/properties/#auth).
- **`students` doesn't control access.** Only `whitelist` does.
- `id` is the student's GitHub username.
- Put quotes around a username made only of digits.
- Start the three lists at the left edge of the file. Don't put them under another heading.

## Build the list from your visitors

You don't have to collect usernames by hand:

1. Publish the course with `auth: 1` and yourself under `educators`.
2. Ask students to sign in and open the course.
3. Open **Educator Control**, then **Enrollment**, and choose **Export enrollment.yaml**.
4. Check the file, then replace the one in your course and publish again.

The file keeps your existing entries and adds everyone who has visited. **Remove anyone who shouldn't be there** before using it to limit access.

Export works only for courses hosted on Netlify.
