---
description: Answers for Reelium problems with starting, signing in, scanning, collecting metadata, playback, remote access and backups.
---

# FAQ and troubleshooting

For version 0.30.11-rc.1 · Windows, macOS, Linux, Docker

"Console window" is the black window on Windows. On macOS and Linux look at the Terminal window, with Docker at `docker compose logs`.

## Starting and first setup

### The interface is in Korean.
Reelium follows the language of your browser until you choose one. A language chosen earlier stays. Choose **English** in the language list (**언어**) at the top right of the sign-in and setup pages. When you are signed in, it is in Settings → View and language. The choice is kept separately in each browser.

### It does not start, or the window closes at once.
Look for the reason in the window. The same text is in `reelium-start-error.log` in the installation folder or in `userdata/data/logs`. Do not run it from inside the ZIP; unpack it into a new folder first.

### I see "Windows protected your PC".
The program has no digital signature. Click "More info" > "Run anyway" only if you trust the source and the SHA-256 matches the published value. Do not turn off your antivirus or SmartScreen. If security software blocks it, do not run it.

### My Mac refuses to open "reelium".
The program is not notarized by Apple. Only if you trust the source and the SHA-256 matches, click "Open Anyway" for reelium near the bottom of System Settings → Privacy & Security. Do not turn off the security features as a whole.

### Linux says "GLIBC_2.35 not found".
The glibc of your distribution is older than 2.35. Use a newer distribution or [Docker](../start/docker.md). Do not replace glibc yourself.

### It says "permission denied".
On macOS and Linux, `reelium` in the installation folder is not executable. Run `chmod +x reelium` once. With Docker, check that `REELIUM_UID` and `REELIUM_GID` match the owner of the state folder.

### The Docker container stops at once.
`docker compose logs` shows why. `reelium.json` may be missing from the state folder, the owner numbers may differ, or another container may be using the same state folder.

### It says Reelium is already running.
A Reelium that uses the same data is on. Open the address it shows, or quit the first one with Ctrl+C in its window and run it again.

### The browser does not open.
Open the address shown in the console window yourself (usually `http://127.0.0.1:8765`).

### I cannot find the setup code, or it is not accepted.
The code is in the console window. It is valid for 30 minutes; after that a new one appears. Use the last code in the window. After several wrong tries you have to wait a moment.

### It says another program is using the port.
Quit Reelium, change `"port"` inside `"server"` in `reelium.json` to another number such as 8770, and run it again.

### It says the startup settings file cannot be read.
There is a mistake in `reelium.json`. Correct it, or move the file elsewhere and run Reelium again to create one with the default values.

## Signing in

### I forgot my password. {#password-reset}
You can set a new one on this PC. The old password cannot be recovered.

1. Quit Reelium. The command is refused while it is running.
2. Open PowerShell (Terminal on macOS and Linux) in the installation folder and run this. If you start Reelium with another settings file, add `--settings <file>`.

::: code-group

```powershell [Windows]
.\reelium.exe password reset
```

```sh [macOS·Linux]
./reelium password reset
```

```sh [Docker]
docker compose stop
docker compose run --rm reelium password reset
docker compose up -d
```

:::

3. Enter the new password twice (at least 8 characters; it is not shown). Every browser has to sign in again.

### I cannot sign in because too many browsers are signed in.
From 0.30.6 on, just sign in. Up to 16 can be signed in at once; when they are full, the browser not used for the longest time is signed out. In 0.30.5 and earlier, sign some out in the settings of a device that is signed in. A sign-in expires after 30 days.

## Libraries and collecting

### My videos do not appear after a scan.
Check the folder path and the last scan result in Libraries. Files whose name has no readable code are in Files as "Unidentified". Set the code with "Type a number". `.mov` files are not scanned by default; in 0.31.0 a new installation scans them. [Files that are scanned](../guide/library.md#extensions)

### Videos are not connected after moving to another computer.
Set the new place with "Change path" of the library and scan. With Docker, use the path inside the container, which starts with `/media`. If only some are missing, [their names may be the reason](../data/move.md#unmatched).

### Can I use videos on a NAS or in a network folder?
See [Network folders and NAS](limits.md#network-storage).

### Titles and descriptions are in Korean or Japanese.
That is the language of the metadata, not of the interface. Some providers let you [choose the language to collect in](../guide/metadata.md), and [Metadata language](../guide/translation.md) sets what translations are shown in.

### Collecting metadata fails.
Jobs shows the reason. "Not found" means the provider does not have the work. "Access restricted", "Response timed out" and "Service not responding" can be problems with the site or your network, and you may need a VPN. If it says "No provider is on", turn one on in Settings → Providers.

### JAVStash does not work.
It needs an API key. Add it in the settings of JAVStash in Settings → Providers and turn the provider on. After restoring a backup you have to add it again.

## Playback and access

### A video does not play.
Check the state in Settings → Player and click "Play the test video". If you removed or moved the player, choose it again. On Windows, a video whose full path is longer than 259 characters cannot be played. Headless and in Docker there is no player of the server, so use the browser or another player. If an external disk was unplugged, plug it in and scan again.

### I cannot connect from another device.
Check that you chose an address in Settings → Network and **restarted**, that the firewall allows it (private networks on Windows), and that both devices are on the same network. A sleeping PC cannot be reached.

### A video does not play on my phone.
The browser may not support its format. Use the address for a player on that device, such as VLC.

### I want to see the setup guide again, or it does not open.
It opens by itself only on a new installation. Click "Open the guide again" in Settings → System.

## Backup and restore

### A backup fails.
Check the free space and write permission of the backup folder, the message on the screen and the log. Earlier backups are still there.

### It says there was not enough space to restore.
Your data has not changed. If the message is about space for the automatic backup, free up the disk with the backup folder, otherwise the disk with the data folder, and restore again. Your current data is always backed up before a restore.

### A backup ZIP I copied is not in the list.
Pick it with "Import a backup ZIP" under "Restore a backup" in the setup, or in the backup management of the settings. It may not be found if you only put the file in the folder.

### Importing says there is not enough space or the file is too large.
Free up space on the disks with the backup folder and the temporary folder. Up to 64 GiB can be imported at once; for a larger one, move the whole backup folder and choose it with "Change folder".

### Importing or restoring warns of "files that are not part of the backup".
In 0.31.0 this tells you that the ZIP has files its list does not name, for example ones added by a zip program. They are neither read nor unpacked. With only this warning, the backup can be imported and restored. [About importing](../data/backup.md#import)

### A restore does not work.
An earlier program cannot restore a backup made by a newer version. You can check first with `--dry-run`. An interrupted restore is not applied and is not started again by itself.

### I pressed Ctrl+C during a restore and Reelium did not stop at once.
In 0.31.0 it finishes the restore in progress and then stops. Pressing it again stops it at once; the data is then left as it was before or after the restore. [Stopping Reelium during a restore](../data/backup.md#stop-during-restore)

### There is a `….reelium-staging-…` folder beside the data folder.
It is the temporary folder of a restore that did not finish. In 0.31.0, a folder that a restore marked is removed at the next start, and a folder without the mark is kept and reported. [Temporary folders left by a restore](../data/backup.md#staging)

## Contact

[Support](feedback.md) says where to report a bug, suggest a feature or ask a question. See also [Supported systems and known limits](limits.md).
