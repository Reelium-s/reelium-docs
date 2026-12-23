---
description: Main changes in recent versions of Reelium.
---

# Changelog

The main changes of recent versions before the final release. Versions up to 0.29.x are listed on the [Korean page](../../support/changelog.md).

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
