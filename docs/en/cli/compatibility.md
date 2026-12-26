---
description: Which Reelium backups the CLI can read and edit, how to check yours, and the systems the CLI runs on.
pageClass: cli-page
---

<script setup>
import { cli } from '../../.vitepress/cli.mjs';
</script>

# Versions and compatibility

<CliStatus />

Whether the CLI can handle your backup depends on the **backup format** and the **database version**, not on the version number of Reelium.

## Backups it handles

| Item | CLI {{ cli.version }} |
|---|---|
| Backup format | {{ cli.formats }} |
| Database version (DB schema) | {{ cli.schemas }} |
| Reelium versions that make such backups | {{ cli.reelium }} to {{ cli.tested }} |
| Kind of backup | A ZIP made with **Back up now** |

- With language packs it is format 5, without them format 4. Both work.
- Backups made without images can be opened too, but their images cannot be edited.
- Reelium 0.29.3 to 0.30.10 make database version 30/30, and 0.30.11 (not released yet) and later make 30/31. This CLI handles both and does not change the version of a backup.
- For a backup with another database version, only `backup inspect` works. It cannot be verified, edited or packed.

## Check your backup

```sh
reelium-cli version
reelium-cli backup inspect --input copy.zip
```

You can use it if `supported` is `true` in the result of `backup inspect`. If it is `false`, `unsupported_guidance` says what to do.

| Situation | What to do |
|---|---|
| Backup of an older Reelium | Bring Reelium up to date ([Update](../data/update.md)) and make a new backup |
| Backup of a newer Reelium | Use a CLI that supports it |

The CLI cannot upgrade a database or skip the checks.

### Backups by CLI version {#by-version}

| CLI | 30/30 backups (Reelium 0.29.3 to 0.30.10) | 30/31 backups (Reelium 0.30.11 and later) |
|---|---|---|
| 0.7.7 | Verify, edit, make a new backup | Verify, edit, make a new backup |
| 0.7.5, 0.7.6 | Verify, edit, make a new backup | Basic information only, with `backup inspect` |

If you switch to CLI 0.7.7 before you update Reelium to 0.30.11, you can handle the backups from before and after.

The CLI does not show or edit video information such as resolution and length. When you edit a backup and pack it again, the video information in it is kept.

## Where the CLI runs

| System | Status |
|---|---|
| Windows x64 | Unpacked the released file and ran it |
| Linux x64 | Unpacked the released file and ran it |
| Linux ARM64 | Unpacked the released file and ran it in a virtual machine |
| macOS (Apple silicon) | Unpacked the released file and ran it on macOS 26 |
| Others (Intel Macs, Windows on ARM64 and so on) | No file available |

You can also handle backups from systems without a CLI. For example, edit a backup from a Mac or Docker on Windows and restore the new ZIP where it came from. With made-up data we checked that the edited values and all other data are kept between Windows, macOS, Linux and Docker.

The files are not code signed or notarized by Apple.

## Do not mix versions

- Use one workspace with one version of the CLI. If you change versions, unpack the backup into a new workspace.
- The CLI and Reelium are updated separately. After updating Reelium, run `backup inspect` on a new backup first.
