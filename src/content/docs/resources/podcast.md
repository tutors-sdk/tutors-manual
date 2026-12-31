---
title: Podcast
description: An episode from Spotify.
---

A podcast shows a Spotify player for one episode.

| | |
| --- | --- |
| **Folder name** | starts with `podcast`, such as `podcast-1-interview` |
| **Required** | one `.md` file with the title and summary, plus a file named `episode` |
| **Optional** | none |
| **Example** | [Podcasts](https://tutors.dev/topic/reference-course/topic-09-podcasts) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-09-podcasts/side-unit/podcast)) |

`episode` has no file extension. It holds the episode's ID from Spotify:

```text title="podcast-1-interview/episode"
spotify=722LWsc3uWc0zAqUHP8QHs
```

To find the ID, choose **Share**, then **Copy Episode Link** in Spotify. The ID is the part after `episode/` and before any `?`.

A podcast appears as an open player, not a card. You can also [put a player inside a note or lab](/writing/embedded-media/#podcast).
