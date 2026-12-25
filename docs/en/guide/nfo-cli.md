---
description: Import NFO files and images from your folders, export metadata as an NFO ZIP, and use Reelium from the command line.
---

# NFO and command line (optional)

## Import NFO

When collecting, Reelium reads the NFO files and images in your libraries. It never changes them.

**When there are several NFO files**, Reelium looks in this order and reads only the first one it can use. It does not merge files or prefer the newest one.

1. The NFO with the same name as the video (`video name.nfo`)
2. The NFO named after the code (`code.nfo`)
3. `movie.nfo` in a folder that holds only one work

If a file cannot be read or belongs to another work, the next one is tried.

::: tip Your Jellyfin edits do not show up?
Jellyfin saves edits to `movie.nfo`. If an older `video name.nfo` is in the same folder, Reelium reads that one first. Move the older file elsewhere and collect again.
:::

- **Rating:** `<rating>` comes first. If it is missing, zero or above 10, `<ratings>` is used. Your own rating does not change.
- **Performer names** are kept in the order they are written. Roles (`<role>`) are not imported. Names that 0.30.9 or earlier stored in another order are not corrected by themselves; change them on the page of the performer.
- **Performer images:** the path in the NFO comes first, then `First_Last.jpg` in the `.actors` folder, then `First Last.jpg` if there is no such file. Some Mac programs save Korean file names in decomposed form (NFD); images named that way are not found, so add the image on the page of the performer.
- An NFO whose `<id>` is only a number of an unknown kind is not read, because it may belong to another work.

## Export NFO

**Export NFO metadata** in **Settings → System** creates a ZIP for you to download. Nothing is written to your video folders. Unpack it and put each video into the folder of its work; other programs and a new Reelium installation can then read it.

We checked this with sample data in Jellyfin 12.4, Kodi 21.3, Emby 4.10.3 and tinyMediaManager 5.3.6. Other versions and Plex are not checked.

- **Kodi:** turn on "Movies are in separate folders that match the movie title" when you add the video folder, or `movie.nfo` is not read.
- **Jellyfin:** performer images are not imported.
- **Jellyfin, Kodi and Emby** treat performers with the same name as one person.

## Command line

You do not need it for everyday use.

- The program itself (`reelium.exe`, `reelium` on macOS and Linux) has commands to restore a backup ([Backup and restore](../data/backup.md#restore-command)) and to reset the password ([FAQ](../support/faq.md#password-reset)).
- [Reelium CLI](../cli/index.md) is a separate, optional tool that checks a backup ZIP and makes a new one with edited works, performers and translations. It is not included in the program archive. Its pages say whether it can be downloaded.
