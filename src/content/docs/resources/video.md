---
title: Video
description: Add a video from YouTube, HEAnet, Panopto or Vimp.
---

A file named `videoid` adds a video. What students see depends on the folder it's in:

| Folder | Result |
| --- | --- |
| `panelvideo` | A player at the top of the page |
| `talk` with no slides | A card that opens the video |
| Most other cards | A play button on the card, beside the usual content |

`videoid` has no file extension. Its content depends on the service:

| Service | Content of `videoid` |
| --- | --- |
| YouTube | `Hfw1lbErjws` |
| HEAnet | `heanet=7e4f1e9afedb40d5996d0703702eaaa4` |
| Panopto | `panopto=setu-ie.cloud.panopto.eu\|f285d4a8-7ebe-40b6-9388-b35b010953bf` |
| Vimp | `vimp=your-media-key` |

Use one video per file. See the [video examples](https://tutors.dev/topic/reference-course/topic-03-media) ([source](https://github.com/tutors-sdk/tutors-reference-course/tree/main/topic-03-media)).

## YouTube

Use the part of the address after `v=`. For `https://www.youtube.com/watch?v=Hfw1lbErjws`, that is `Hfw1lbErjws`.

### Start partway through

Add the start time in seconds:

```text title="videoid"
x09E7b2ESE8?start=106
```

This lets several cards share one long recording, each opening at its own section.

## HEAnet

Upload the video to [HEAnet Media](https://media.heanet.ie/), then use the ID it gives you.

## Panopto

Write the name of your institution's Panopto site, a `|`, then the video's ID. You can also use the full address of the video:

```text title="videoid"
panopto=https://setu-ie.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f285d4a8-7ebe-40b6-9388-b35b010953bf
```

Students see the video only if its Panopto sharing settings allow them to.

## Vimp

Use the media key from your Vimp site. Tutors currently supports only `vimp.oth-regensburg.de`.

## Hide every video

Set [`hideVideos`](/configuration/properties/#hidevideos) in `properties.yaml`.

To put a video inside the text of a note or lab, see [Embedded video and podcasts](/writing/embedded-media/).
