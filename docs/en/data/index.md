---
description: What the Reelium folder contains, which files hold your data, and how your original videos are protected.
---

# Your data and your files

## What is in the installation folder

| Kind | Files and folders | When you update |
|---|---|---|
| Program | `reelium.exe` (`reelium` on macOS and Linux), `README.*.txt`, `LICENSE.txt`, `THIRD-PARTY-NOTICES.txt`, `resources` | Overwritten by the new archive |
| Your data | `userdata` (database, settings, images, language packs, logs) | Left as is |
| Your settings | `reelium.json`, `reelium-play.json`, `.reelium-first-run` | Left as is |
| Backups | `backups`, or the folder you chose | Left as is |

Your videos stay in the video folders you added. The inside of the installation folder cannot be added as a library, and we recommend keeping the two apart. Files you put in the installation folder yourself are deleted [together with it](update.md#remove).

With Docker, the program is inside the image, and the data, settings and backups are in the [state folder](../start/docker.md).

## Original videos are only read

Reelium does not move, rename or overwrite your videos or existing files. There are two exceptions, and both happen only when you ask.

1. When you get a subtitle online, a new `.srt` file is created beside the video.
2. If you turned on **Deleting video files** in the settings (off by default), the video you picked is deleted after you enter your password again. This works **on Windows only**; on macOS, Linux and Docker nothing is deleted even if it is on.

## Three different ways to delete {#delete-kinds}

| Action | What is deleted | What stays |
|---|---|---|
| **Remove or disable** a library | Nothing (it is left out of scans, collecting and playback) | Video files, metadata, images |
| **Delete a work** | Metadata, its links to images, your rating, notes and tag links | Video and subtitle files. The code is not collected again until you release it from the "Left out after deletion" list |
| **Delete a video file** | The video file on the disk | Metadata |

::: danger This cannot be undone
Deleting a video file does not use the recycle bin, and a Reelium backup cannot bring the video back. You cannot undo the deletion of a single work either: you would have to restore a whole backup from before it. Read what is removed and what is kept on the screen before you delete.
:::
