---
description: Move a Reelium library between Windows, macOS, Linux and Docker with one backup ZIP and your video files.
---

# Move to another computer

The steps are the same in every direction between Windows, macOS, Linux and Docker. You move two things: **one backup ZIP** and **your video files**.

## What moves

| Moves with the backup ZIP | To do separately |
|---|---|
| Works, performers, images, translations | Video and subtitle **files** |
| Values you edited, tags, ratings, notes, favorites | Account and password, API keys |
| Play history, language packs, provider and translation settings | Choice of player, `reelium.json` (port, folders, network) |

A backup made without images does not contain images.

## Steps

1. On your current computer, [make a backup and download it](backup.md).
2. Move the backup ZIP and the video files to the new computer. Keep the folder structure and the file names.
3. [Install](../start/install.md) Reelium on the new computer and run it. It must be the same version or a newer one.
4. In the setup, choose **Restore a backup** → **Import a backup ZIP**, pick the ZIP and [restore it](backup.md#restore-new).
5. Create the account.
6. In **Libraries**, click **Change path** for each folder and enter its new place. You first see which files were found and which were not.
7. **Scan.** Until you do, the old place may still look connected.
8. Set the player, API keys and network again.

Paths change like this.

| System | Example of a video folder |
|---|---|
| Windows | `D:\Videos` |
| macOS | `/Volumes/Video` |
| Linux | `/srv/videos` |
| Docker | `/media` (the path inside the container) |

Do not delete the old installation or the backup until everything works on the new computer.

## When some files are not matched {#unmatched}

Each system allows different file names. If the new computer cannot tell files apart, Reelium does not guess; it tells you why.

| Case | Result |
|---|---|
| A name Windows does not allow (`< > : " \| ? *`, a dot or space at the end) | Stays as "Name not possible on this system" |
| Two files that differ only in upper and lower case, moved to Windows or a regular macOS disk | One stays as "Cannot tell which file" |
| Two files with the same name stored in different Unicode forms (such as composed and decomposed Korean letters), moved to macOS | One stays as "Cannot tell which file" |

Metadata, notes and play history are not deleted. They connect again on a computer that can tell the files apart.

::: info What was checked
With made-up data, we moved a library through Windows, macOS, Linux and Docker in turn and back to the start. It was not tested with a user's real library.
:::
