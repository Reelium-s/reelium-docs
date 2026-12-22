---
description: Reelium CLI is an optional offline tool that inspects a Reelium backup, edits metadata, translations, images and tags in bulk, and makes a new backup ZIP.
pageClass: cli-page
---

<script setup>
import { cli } from '../../.vitepress/cli.mjs';
</script>

# About Reelium CLI

Reelium CLI is an offline tool that reads the backup ZIP of Reelium from the command line, edits many items at once and makes a new backup ZIP. Use it to repeat the same clean-up on many works, to add translations you prepared elsewhere, or to work with scripts or an AI agent.

<CliStatus />

## How does it differ from Reelium?

| | Reelium | Reelium CLI |
|---|---|---|
| What it does | Organizes, finds and plays your videos | Reads and edits the data in a backup file |
| How you use it | Pages in a browser | Command line, scripts, AI agents |
| What it works on | The library you are using | A copy of a backup ZIP |
| Do you need it? | Yes | No, only if you want to |

The CLI does not control Reelium remotely and does not edit the database of a running Reelium. The two programs have their own version numbers, so the numbers may differ.

## When to use it

| Goal | What you do with the CLI |
|---|---|
| See where things stand | Find works without a translation, cover, release date and so on, as JSON |
| Fill in translations | Add translations you wrote or prepared, all at once |
| Tidy works and performers | Edit titles, release dates, profiles, aliases and more in bulk |
| Images and tags | Add images from your PC, attach or remove your tags |
| Repeat a task | Combine several edits in one job file |
| Check | Verify a backup and find items worth a look |

### What it does not do

- It does not collect metadata from the internet or translate by itself, and it contains no AI model.
- It does not move, change or delete video or subtitle files.
- It does not open the address of an external reference or download torrents.
- It does not restore the backup it made. You do that in Reelium.

## How the work goes

1. Make a [backup](../data/backup.md) in Reelium and copy the ZIP.
2. Verify the copy and unpack it into a new **workspace** (a folder).
3. Look up the items you need and prepare the changes as a JSON file.
4. Preview the result with `--dry-run`. Nothing changes.
5. If it is right, apply it to the workspace with `--apply`.
6. Review the differences and validate the workspace.
7. Make a new backup ZIP and verify it.
8. To use it, restore it yourself in Reelium.

The original ZIP is not changed and existing files are not overwritten.

::: warning Restoring replaces, it does not merge
The new ZIP does not contain what you changed in Reelium after making the original backup. Restoring it can lose those changes. If you changed a lot in Reelium meanwhile, start again from a new backup.
:::

## What to read next

| Looking for | Page |
|---|---|
| How to run it yourself | [CLI user guide](guide.md) |
| How to hand it to an AI agent | [Working with an AI agent](ai.md) |
| All commands and the JSON format | [Commands and JSON](commands.md) |
| Whether it can handle your backup | [Versions and compatibility](compatibility.md) |
| Where to report a bug, suggest or ask | [Support](../support/feedback.md) |

The commands, help and messages of the program are in English. The documents inside its ZIP are mostly in Korean for now.
