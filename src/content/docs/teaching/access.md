---
title: Sign-in and access
description: Decide who can open a course and what they can see.
---

By default, anyone with the address can read a course without signing in. You can change that in steps:

| You want | Do this |
| --- | --- |
| Anyone can read it | Nothing. This is the default |
| Students must sign in | Set [`auth: 1`](/configuration/properties/#auth) |
| Only certain people can open it | Set `auth: 1` and add a [`whitelist`](/configuration/enrollment/) |
| Hide some topics for now | [Lock them](/teaching/educators/#content-locks) |
| Keep the course off public lists | Set [`private: 1`](/configuration/properties/#private). Anyone with the address can still open it |

Students sign in with a GitHub account, which is free.

## Two roles

| | Student | Educator |
| --- | --- | --- |
| Read the course | Yes | Yes |
| See locked topics | No | Yes |
| Lock and unlock topics | No | Yes |
| See their own time | Yes | Yes |
| See the class's activity | No | Yes |

An educator is anyone listed under `educators` in [`enrollment.yaml`](/configuration/enrollment/). Everyone else who signs in is a student.

## Set up a course for a class

```yaml title="properties.yaml"
credits: Ada Lovelace
auth: 1
```

```yaml title="enrollment.yaml"
educators:
  - ada-lovelace
```

Publish the course, sign in, and check that **Educator Control** appears in the menu.

:::caution[Not for confidential material]
These settings control what the Tutors reader shows. The published files are still on a public web host, where someone who knows the address could find them. Don't publish exam papers, solutions or personal data that must stay private.
:::
