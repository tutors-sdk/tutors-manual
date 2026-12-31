---
title: Educator Control
description: Lock topics and manage enrolment from inside a course.
---

Educator Control is a panel in the course menu, visible only to [educators](/teaching/access/#two-roles) who have signed in.

| Tab | What it's for |
| --- | --- |
| **Content Locks** | Hide topics from students, and release them |
| **Enrollment** | See the lists in `enrollment.yaml`, and [export a new one](/configuration/enrollment/#build-the-list-from-your-visitors) |
| **Access** | Check the sign-in setting and list of educators |

## Content locks

Locks let you release a course bit by bit. They take effect without publishing again, and all the course's educators share them.

1. Open **Educator Control**, then **Content Locks**.
2. Use the switch beside a topic to lock or unlock it.

Locking a topic also locks everything in it. You can lock topics, and any other items at the top level of the course or directly inside its units.

By default, students don't see locked items at all. Turn on **Show locked content to students** to show them greyed out instead, so students know what's coming.

If a change can't be saved, the switch goes back and a message tells you. Students still see the previous setting.

## Locks or ignore?

Older courses hide topics with [`ignore` and `ignorepin`](/configuration/properties/#ignore-and-ignorepin) in `properties.yaml`. That still works, and doesn't need students to sign in, but each change means publishing again. Use locks for new courses.
