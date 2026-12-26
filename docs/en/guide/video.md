---
description: See the resolution, length, codec and frame rate of your videos, compare versions, and find works and files by them.
---

# Video information and versions

Reelium reads facts such as resolution, length and codec from your video files and uses them in the details of a work and in searches. This is new in 0.30.11 and needs no other program. **Video files are only read, never changed.**

## Automatic analysis {#analysis}

It starts by itself after a library is scanned. After an update to 0.30.11, the videos you already had are analyzed one after another too.

- One file is read at a time. Scans, backups and deleting files come first, and the analysis goes on when they are done.
- You can play videos and use everything else while it is running.
- A file that has been analyzed is read again only when it changes. If a file changed after the last scan, scan the library again to have it analyzed. Do this when a file keeps waiting.
- In 0.31.0, such files are counted for each library in **Jobs → Video analysis** as "Files that changed and need a scan: N". Use **Scan this library** beside it to open that library and scan it. The files are not read again until then.
- The first time takes a while: about 3 hours for 50,000 files in a test with made-up data. It depends on your computer, storage and files.

See how far it is in **Jobs → Video analysis**.

- **Pause:** no new video is analyzed. This lasts when Reelium is restarted, until you click **Resume**.
- **Try the failed files again:** reads all files again that could not be analyzed.
- **Only some files:** pick them in **Files** and click **Analyze video again**. The current values stay until there is a new result.

MP4, MOV, MKV, WebM and AVI are read. The content of the file decides, not its extension. Other formats such as WMV are shown as not supported; you can add and play them as before.

A value that could not be read is shown as "Not known" and is never guessed. Some values may be missing for MKV and AVI.

## In a work, and comparing versions {#versions}

The details of a work show the resolution, length, codec and frame rate of each file. Open the details of a file for the rest.

In 0.31.0, a narrow screen such as a phone shows each file as a compact block instead of a table: under the name, the video facts and the version, then one line with the size, library, subtitles and state. The play button is in sight without scrolling sideways.

<Shot name="m-detail-files" phone alt="The files in the details of a work on a phone" caption="The phone screen of 0.31.0." />

If a work has two or more sets of files (versions), **Compare versions** shows their resolution, length, codec, frame rate and size side by side, and you can play any of them from there. A video split into parts (`cd1`, `cd2`) counts as one version with the lengths and sizes added up.

Reelium does not decide which version is better. It does not change the default version or suggest files to delete.

## Find works by their video {#find-works}

Use **Video** in the filters of Works. In 0.31.0, **Video** (resolution and video length) and **More video filters** are folded groups like all other filters; click the head of one to open it. [Filter groups](browse.md#filters)

- Narrow the list by resolution and video length, and by frame rate, video codec and version size under **More video filters**. They work together with other filters such as genre or performer.
- With several conditions, a work is listed only if **one version meets all of them**.
- The length is that of the video file, not the running time in the metadata.
- Close frame rates are grouped: 59.94 fps and 60 fps both count as 60 fps.
- Works whose video information is not complete enough to tell are left out, and you are told how many there are.

## Find and sort files {#find-files}

**Files** can be filtered by the same facts and by the state of the analysis, and sorted by video length, resolution or frame rate. In 0.31.0, **Analysis state** is a folded group too. Sorting by resolution is by picture size and is not a ranking of quality. Files with an unknown value always come last.

## Good to know

- Video analysis has not been tested in an actual NAS environment. The support for network folders is the same as before. [Network folders and NAS](../support/limits.md#network-storage)
- Video information is part of a backup. What is exported to NFO files is the same as before.
- Videos are not converted or encoded again.
