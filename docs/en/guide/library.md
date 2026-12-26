---
description: Add video folders to Reelium, scan them, use external disks, and fix files whose code was not recognized.
---

# Libraries and scanning

## Finding your way

The menu on the left leads to Works, Performers, Genres, Tags, Favorites, Play history, Libraries, Jobs, Settings and Files. On a narrow screen, open it with the menu button.

## Add and manage folders

- **Add:** in Libraries, enter the full path of a video folder, such as `D:\Videos` or `/Volumes/Video`. Use a folder on a disk attached to the computer.
- **Network folders:** cannot be added on macOS, Linux or Docker. On Windows they have not been checked enough, so we do not recommend them. [Network folders and NAS](../support/limits.md#network-storage)
- **External disks:** while a disk is unplugged, its videos are shown as offline and their records stay. Plug it in and scan again.
- **Symbolic links:** a path that contains a link is not accepted. Enter the path of the real folder.
- **Disable:** leaves the folder out of scans and collecting and blocks playback. The records of files, works and images stay.
- **When a folder has moved:** enter the new path with **Change path** of that library, check which files were found and which were not, then confirm.

## Scan

In Libraries, open **Scan / collect** and click **Scan every library in use** (**Scan now** scans one folder). Scan again after adding new videos. Scanning does not move or change video files. When it is done, the [video analysis](video.md#analysis) starts by itself.

**Jobs** shows the progress and past jobs.

<Shot name="jobs" alt="The scan history in Jobs" />

### Files that are scanned {#extensions}

By default, `.mp4`, `.mkv`, `.avi`, `.wmv` and `.flv` files are scanned. In 0.31.0, a new installation scans `.mov` too.

- An installation whose settings list the extensions keeps its list after an update. The list is `extensions` under `file_matching` in `configs/config.yaml` in the data folder.
- To scan `.mov` on such an installation, quit Reelium, add a line `- .mov` to that list with the same indentation as the others, start it again and scan.
- An old installation without a list follows the default of 0.31.0 and scans `.mov` too.

## How a work is recognized

Reelium looks for a code such as `DEMO-101` in the file name and the folder name and groups files with the same code into one work. The app calls this code the **number**.

Files whose name has no readable code are listed in **Files** as unidentified. Fix them with **Type a number**, **Use this number** or **Identify again**. To find and sort files by resolution or length, see [Video information and versions](video.md#find-files).

<Shot name="files" alt="An unidentified file in Files" />
