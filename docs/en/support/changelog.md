---
description: Main changes in recent versions of Reelium.
---

# Changelog

The main changes of recent versions before the final release. Versions up to 0.29.x are listed on the [Korean page](../../support/changelog.md).

## 0.32.0 {#v0-32-0}

- The program underneath, Javinizer Go, is now v1.8.7. It brings the metadata fixes of the built-in sources (r18.dev, AV Entertainment, FC2, MGStage, Jav321, JavBus, JavLibrary, Tokyo-Hot, Caribbeancom, DLgetchu) and XCITY search working again. No new feature is switched on. Only some of the sources were checked on the real sites.
- The server health (`/health`) and the version API name the program underneath as v1.8.7. They said v1.8.1 until now.
- The data structure and backup format are the same as in 0.31.0.

## 0.31.0 {#v0-31-0}

- In the filters of Works and Files, Video, More video filters and Analysis state are folded groups like all other filters. A group in use shows the number of its conditions and ×, and one group is open at a time. [Filter groups](../guide/browse.md#filters)
- On a phone, the details of a work show each file as a compact block with its play button in sight. The table no longer has to be scrolled sideways.
- **Version management · Advanced** on the same screen shows each version as a block, with its play button and its menu inside the screen. The star of the "Default" mark stands beside the word.
- The search box has the right height on a touch screen turned sideways, and small windows such as the filters open in their place from the start.
- Files that changed after the last scan are counted for each library in **Jobs → Video analysis**, with **Scan this library**. They are not read again until the library is scanned. [Automatic analysis](../guide/video.md#analysis)
- A file read that does not answer, as on a network storage, no longer keeps scans, backups, deletions, library changes and stopping waiting. Video analysis rests until that read returns. This has not been checked on a real NAS or SMB share yet.
- Files in a backup ZIP that its list does not name are reported as files that are not part of the backup, and the backup is still restored. ZIPs with unsafe names or of an excessive size are refused. [About importing](../data/backup.md#import)
- Pressing `Ctrl+C` or stopping the service during a restore stops Reelium after the restore is done. A temporary folder left by a restore that did not finish is removed at the next start. How long Docker waits, and how to give it more time, is in the same guide. [Stopping Reelium during a restore](../data/backup.md#stop-during-restore)
- A new installation scans `.mov` files too. [Files that are scanned](../guide/library.md#extensions)
- The data structure and backup format are the same as in 0.30.11.

## 0.30.11

- Resolution, length, codec and frame rate are read from your video files and shown in the details of a work. No other program is needed, and video files are only read.
- Versions of the same work can be compared side by side and played from there.
- Find works by resolution, video length, frame rate, codec and size. Files can be found and sorted by them too.
- **Jobs → Video analysis** shows the progress and lets you pause and resume. You can also have chosen files analyzed again.
- **The data structure changes.** Make a backup before you update. To go back to 0.30.10 or earlier you have to restore it. [Update](../data/update.md)
- The backup format is the same. To edit a backup of 0.30.11 with the CLI you need CLI 0.7.7.
- Good to know: video analysis has not been tested in an actual NAS environment. The first analysis can take hours if you have many videos. [Video information and versions](../guide/video.md)

## CLI 0.7.7

- Handles the backups of Reelium 0.30.11 (database version 30/31). Backups of 0.29.3 to 0.30.10 (30/30) work as before.
- Commands and JSON are the same as in 0.7.6. See [Versions and compatibility](../cli/compatibility.md#by-version).

## 0.30.10

- NFO files written by another Reelium, Jellyfin, Kodi, Emby or tinyMediaManager are read again. Some were taken for the file of another work.
- The names of performers in an NFO file keep the order they are written in, and a role is no longer taken for a name. Names already stored do not change by themselves.
- Images in the `.actors` folder are found when their names have spaces.
- `<rating>` of an NFO file comes before `<ratings>`. Your own rating does not change.
- The first performer of an exported NFO file is no longer the last one in Jellyfin and Kodi.
- The data structure and backup format are the same as in 0.30.9.
- Good to know: the [NFO guide](../guide/nfo-cli.md) lists the reading order and the limits of each program. See [Update](../data/update.md) before you go back to 0.30.9.

## 0.30.9

- Changing the card size keeps the work or performer you were looking at in view. The size control no longer closes when the cards are at their largest.
- Turning a phone sideways and back returns to the same place, also in the lists of genres and tags.
- Closing the details no longer returns a list of cards to a slightly different place now and then.
- Good to know: in a list where the whole page scrolls, going up to the toolbar yourself makes that the new place.
- The data structure and backup format are the same as in 0.30.8.

## 0.30.8

- The states of works, files, libraries, jobs and the play history are small icons instead of badges with words. Point at one, move to it with the keyboard or tap it on a phone to read its name and what it means.
- Offline, out of reach, missing and not held have different shapes. Numbers, tags and notices you have to read stay as words.
- The way back (←) in the details beside a list appears only after you moved on to another work or performer there.
- Known problems: making the cards larger and then smaller again moves the list to the top, and closing the details sometimes returns a list of cards to a slightly different place.
- The data structure and backup format are the same as in 0.30.4.

## 0.30.7

- More than 200 works or performers on one page appear much sooner, scroll smoothly and take less memory in the browser.
- In such a long list the browser's own find (Ctrl+F) does not see items far from the window. The search box above the list searches everything.
- Around ten thousand works with many performers each take several seconds to appear.

## 0.30.6

- You can sign in even when 16 browsers are signed in already. With the right password, the browser not used for the longest time is signed out.
- The list of sign-ins shows when each was last used.
- The list of performers opens much faster when there are very many of them.
- Collecting goes on when you close the window or lose the connection right after starting it.

## 0.30.5

- Showing every work or performer on one page no longer freezes the browser.
- Collecting from NFO files and pictures with every provider off starts sooner.
- Replacing a picture asks first, and a cover shown for want of a poster says so.
- Fixed rare errors when settings are saved at the same time and when the picture viewer is closed.

## 0.30.4

- "Help and support" in Settings → System opens the support page and copies the version and the database schema to paste into a report. Nothing is sent automatically.
- The template for making a language pack has the 554 texts it lacked. Your language packs keep working.
- The data structure and backup format are the same as in 0.30.3.

## 0.30.3

- If no language was chosen, the interface opens in the language of the browser, or in English if Reelium does not have it. A stored language stays.
- The start guide of a new installation offers the metadata language. It suggests the language of the interface and changes only when you save it.
- The data structure and backup format are the same as in 0.30.2.

## 0.30.2

- Files for macOS (Apple silicon), Linux (x64, ARM64) and Docker (amd64, arm64) are released together as a public preview. Features and screens on Windows are unchanged.
- Fixed backups that could not be made on macOS.
- On macOS and Linux, an installed VLC is suggested first.
- Checked that one backup ZIP moves a library between Windows, macOS, Linux and Docker.
- The data structure and backup format are the same as in 0.30.1.

## 0.30.1

- A new installation opens a welcome screen and a setup guide, from adding a folder to playback.
- If there is not enough space to restore, you are told which disk to free up.
- The number of files in Libraries updates during a scan.
- Importing a backup warns in advance about files that are too large and about missing space.

## 0.30.0

- Reelium has its own icon.
- One backup ZIP is enough to restore.
- The instructions explain how to check the ZIP (SHA-256) and reset the password.
