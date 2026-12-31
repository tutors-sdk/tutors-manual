---
title: Tutors Time and Tutors Live
description: See how long students spend on a course, and who is online.
---

When students sign in, Tutors can show how the course is being used.

| | Shows | Who can see it |
| --- | --- | --- |
| **Tutors Time** | Minutes spent on each part of the course | Students see their own; educators see the class |
| **Tutors Live** | Who is studying now, and what they have open | Anyone, for students who share their presence |

Both need [`auth: 1`](/configuration/properties/#auth).

## Tutors Time

Under **Activity** in the course menu, **My time** shows a student their own record. Educators also have **Class activity**, which opens the report for everyone.

The times are estimates: minutes when a page is open and visible in the browser. A minimised window or a background tab doesn't count. Time on a page isn't proof of learning, so treat it as a guide to workload and not as attendance or a grade.

### Get more from the report

- **Set a PIN.** Class activity asks for the [`ignorepin`](/configuration/properties/#ignore-and-ignorepin) from `properties.yaml`.
- **List your students** in [`enrollment.yaml`](/configuration/enrollment/) to leave out other visitors.
- **Add a [calendar](/configuration/calendar/)** to see activity across the semester.

### Report on part of a semester

Add dates to the end of the report's address:

```text
?start=2027-01-25&end=2027-03-05
```

Both days are included, and you can leave out either one. Bookmark the address to return to the same report.

## Tutors Live

Tutors Live shows students who else is working on the course, much like seeing others in a lab. Open it from **Live now** in the course menu.

## What students can control

Students can turn off **Share Presence** in their profile menu. They then don't appear in Tutors Live.

Tell students what is recorded and why. The [Tutors Time FAQ](https://github.com/tutors-sdk/tutors-faqs/blob/main/tutors-time-faq.md) and [Tutors Live FAQ](https://github.com/tutors-sdk/tutors-faqs/blob/main/tutors-live-faq.md) answer common questions.
