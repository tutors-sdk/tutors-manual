---
title: Embedded video and podcasts
description: Put a video or podcast player inside a note or lab.
---

These place a player within the text of a page. To add a video to a card or the top of a topic, see [Video](/resources/video/).

## YouTube video

Use the video's ID:

```markdown
::video[src="O6Jh_1bxDs4"]::
```

## Short video of your own

Put an `.mp4` or `.mov` file in the page's `img` folder:

```markdown
::video[src="img/demo.mp4"]::
```

To show an image until the video starts, add `poster`:

```markdown
::video[src="img/demo.mp4" poster="img/demo.png"]::
```

- Both files must be in `img`.
- `.mp4` plays in more browsers than `.mov`.
- Keep videos short. They are published with your course, so large ones slow down publishing.

## Podcast

Use the [episode's ID from Spotify](/resources/podcast/):

```markdown
::podcast[src="722LWsc3uWc0zAqUHP8QHs" title="Interview"]::
```
