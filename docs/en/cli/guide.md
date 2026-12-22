---
description: Install Reelium CLI, open a copy of a backup, look up and edit translations, works, performers, tags and images with JSON files, and make a new backup.
pageClass: cli-page
---

<script setup>
import { cli } from '../../.vitepress/cli.mjs';
</script>

# CLI user guide

Copy a backup, unpack it into a workspace, look things up, edit them and make a new backup. The works in the examples are made up.

<CliStatus />

## Install and run {#install}

1. Get the ZIP for your system from [Download](../download.md#cli). That page also says whether it is available.
2. Check the SHA-256 in the folder with the ZIP. If it differs from the value on the download page, do not run it.

::: code-group

```powershell-vue [Windows]
Get-FileHash .\reelium-cli-{{ cli.version }}-windows-x64.zip -Algorithm SHA256
```

```sh-vue [macOS]
shasum -a 256 reelium-cli-{{ cli.version }}-macos-arm64.zip
```

```sh-vue [Linux x64]
sha256sum reelium-cli-{{ cli.version }}-linux-x64.zip
```

```sh-vue [Linux ARM64]
sha256sum reelium-cli-{{ cli.version }}-linux-arm64.zip
```

:::

3. Unpack it into any folder. It needs no installer, administrator rights, other runtime or running Reelium. To remove it, delete the folder.
4. Run it in that folder.

::: code-group

```powershell [PowerShell]
.\reelium-cli.exe version
```

```bat [Command Prompt]
reelium-cli.exe version
```

```sh [macOS·Linux]
./reelium-cli version
```

:::

The files are not code signed, so your system may warn you. Check the source and the SHA-256 first, and do not turn security features off. If macOS blocks it, allow only this file in **System Settings → Privacy & Security**. If macOS or Linux says permission denied, run `chmod +x reelium-cli`.

The examples below say `reelium-cli`. Add the path as shown above when you run them, and put paths with spaces in quotes.

## 1. Prepare a backup {#backup}

1. In Reelium, click **Back up now** in **Settings → System** and [download the ZIP](../data/backup.md).
2. Copy it into a task folder as `copy.zip`. Keep the original elsewhere.

Create the task folder on a disk of your PC and avoid network or synced folders. You need enough free space to unpack the backup and make a new ZIP.

## 2. Verify and open {#open}

```sh
reelium-cli backup inspect --input copy.zip
reelium-cli backup verify --input copy.zip
reelium-cli workspace open --input copy.zip --workspace work1
```

| Command | What to check |
|---|---|
| `backup inspect` | `supported` is `true`. If not, see [Versions and compatibility](compatibility.md) |
| `backup verify` | `report.status` is `PASS`. `WARN` items are not failures, but read them |
| `workspace open` | `work1` has to be a folder that does not exist yet |

Do not edit the database file in the workspace with other tools. You cannot make a new backup from a workspace changed that way.

## 3. Look things up {#read}

Find works without a title translation.

```sh
reelium-cli works list --workspace work1 --missing title_translation --fields code,title --limit 2
```

::: details See the result

```json
{
  "schema_version": 1,
  "command": "works list",
  "ok": true,
  "result": {
    "language": "ko",
    "prefers_translation": true,
    "revision": 0,
    "total": 5,
    "returned": 2,
    "next_cursor": "…",
    "items": [
      {
        "id": "demo00108",
        "code": "DEMO-108",
        "title": "初雪の降る道"
      },
      {
        "id": "demo00109",
        "code": "DEMO-109",
        "title": "夏の終わりの海"
      }
    ]
  }
}
```

The long value of `next_cursor` is shortened. `language` is the metadata language of the library the backup came from, here Korean. The CLI looks for translations into that language unless you add `--language` where a command offers it.

:::

Common lookups.

```sh
reelium-cli works list --workspace work1 --query DEMO-101
reelium-cli works get --workspace work1 --id <content_id>
reelium-cli performers list --workspace work1 --missing birth_date
reelium-cli tags list --workspace work1
reelium-cli maintenance inspect --workspace work1
```

- `--missing` takes `cover`, `release_date`, `performers`, `title_translation` and others. `schema get works.list` lists them all.
- `--fields` returns only the fields you need.
- `maintenance inspect` lists items worth a look. They are not errors, and nothing is fixed automatically.

## 4. Edit one translation {#edit}

Every edit goes **look up → JSON file → preview → apply**. Try it with a title that has no translation.

```sh
reelium-cli translations list --workspace work1 --type title --language en --status MISSING --writable
```

Copy `id` and `source.hash` from the result unchanged into a file named `my-translation.json`. `source.hash` shows which original text the translation was made from.

```json
{
  "format": "reelium-cli-translations",
  "version": 1,
  "translator": "manual",
  "items": [
    {
      "type": "title",
      "id": "<content_id>",
      "language": "en",
      "source_hash": "<source.hash>",
      "text": "The First Snow Road"
    }
  ]
}
```

Preview it. Nothing changes.

```sh
reelium-cli translations update --workspace work1 --input my-translation.json --dry-run
```

`counts` has the numbers, `attention` the items that were rejected or have a warning. If it is right, apply it.

```sh
reelium-cli translations update --workspace work1 --input my-translation.json --apply
```

- Applying raises `revision` by 1.
- If a single item is rejected, nothing changes. The error code is `CHANGES_REJECTED`. For example, a translation into the language the original is already in is rejected as `SAME_LANGUAGE`.
- A translation added this way takes the place of the **machine translation**, even if a person wrote it. How to add a user translation is [below](#layers).
- To replace an existing translation you need both `--replace` and `replaces` with the version of the current one.

## 5. Check and make a new backup {#pack}

```sh
reelium-cli workspace diff --workspace work1
reelium-cli workspace validate --workspace work1
reelium-cli backup pack --workspace work1 --output edited.zip
reelium-cli backup verify --input edited.zip
```

1. In `diff`, check that only the items you meant to edit have changed.
2. Check that `report.status` of `validate` and of the last `verify` is `PASS`.

Make the new ZIP outside the workspace, under a name that does not exist yet. `PASS` means that the structure of the files and data is right. Whether a translation or value is right is for you to check.

There is no undo command. To start over, unpack `copy.zip` into a new workspace.

## 6. Restore in Reelium {#restore}

You do not need this if you only looked things up. To use your edits, restore the ZIP yourself.

1. **Back up your current Reelium first.**
2. Think about what you changed in Reelium after making the backup behind `copy.zip`. The new ZIP does not contain those changes.
3. Follow [Backup and restore](../data/backup.md): add `edited.zip` with **Import a backup ZIP** and restore it.
4. Check the edited items on the screen.

::: warning Restoring does not merge
The data of Reelium is replaced by `edited.zip`. If there are changes you must not lose, do not restore; do the work again on a new backup.
:::

## Which value do you edit? {#layers}

Even for one title, Reelium stores three separate things. Decide first which one to edit.

| Value | Meaning | To edit it |
|---|---|---|
| Collected value | What came from a provider. The next collection may change it | `--layer collected` |
| Translation | The machine and user translations of that value | Nothing for a machine translation, `--origin user` for a user translation |
| User value | What you set yourself. It comes first on the screen | `--layer user` |

Without these options, a command does not change user values or user translations. No option changes a locked item.

## Examples {#tasks}

Copy `<content_id>` and `<identity>` from `works get`, and the `id` and `identity` of a performer from `performers get`. If they do not match the workspace, the item is rejected. Check with `--dry-run` first, then use `--apply` instead.

### Set the title of a work yourself

```json
{
  "format": "reelium-cli-works",
  "version": 1,
  "layer": "user",
  "items": [
    {
      "id": "<content_id>",
      "identity": "<identity>",
      "values": { "title": { "set": "A title of my own", "version": null } }
    }
  ]
}
```

```sh
reelium-cli works update --workspace work1 --input work.json --layer user --dry-run
```

`version: null` means there is no user value yet. If there is one, enter the version of the current value and add `--replace`.

### Complete the details of a performer

```json
{
  "format": "reelium-cli-performers",
  "version": 2,
  "layer": "user",
  "items": [
    {
      "id": 1,
      "identity": "<identity>",
      "names": { "korean_name": { "set": "예시 이름", "version": null } },
      "profile": { "birth_date": { "set": "1999-04", "version": null } }
    }
  ]
}
```

```sh
reelium-cli performers update --workspace work1 --input performer.json --layer user --dry-run
```

Aliases and external IDs are also used to recognize the same performer in the next collection. They are rejected if they belong to another performer.

### Add a user translation

```json
{
  "format": "reelium-cli-translations",
  "version": 2,
  "origin": "user",
  "translator": "manual",
  "items": [
    {
      "type": "title",
      "id": "<content_id>",
      "language": "en",
      "source_hash": "<source.hash>",
      "text": "A translation I wrote",
      "version": null
    }
  ]
}
```

```sh
reelium-cli translations update --workspace work1 --input user-translation.json --origin user --dry-run
```

### Create a tag and attach it to several works

```json
{
  "format": "reelium-cli-tags",
  "version": 1,
  "items": [
    { "work": "<content_id>", "identity": "<identity>" }
  ],
  "tags": [
    { "action": "create", "new": { "name": "Example tag", "color": "#a0b0c0", "description": "" } }
  ]
}
```

```sh
reelium-cli tags apply --workspace work1 --input tags.json --dry-run
```

List more works in `items` to attach it to all of them. Attach an existing tag with `"action": "add"` and the `id` and `version` of the tag. Only tags created in this workspace can be deleted.

### Add an image

```json
{
  "format": "reelium-cli-images",
  "version": 2,
  "items": [
    { "work": "<content_id>", "identity": "<identity>", "role": "gallery", "file": "files/example.png" }
  ]
}
```

```sh
reelium-cli images add --workspace work1 --input images.json --dry-run
```

- Use JPEG, PNG or WebP files on your PC. Paths are relative to the folder of the JSON file.
- `role` is `cover`, `poster` or `gallery` for a work and `profile` or `gallery` for a performer. For a performer, write `"performer": 1` instead of `work`.
- The file is added unchanged, including information such as where a photo was taken.

### Add an external reference

```json
{
  "format": "reelium-cli-references",
  "version": 1,
  "items": [
    {
      "work": "<content_id>",
      "identity": "<identity>",
      "type": "url",
      "uri": "https://example.invalid/page",
      "name": "Example address",
      "memo": ""
    }
  ]
}
```

```sh
reelium-cli references add --workspace work1 --input references.json --dry-run
```

The address is only stored. It is not opened or downloaded.

## Several edits at once {#jobs}

`jobs run` runs several edits in order and applies them together. If one step fails, nothing changes.

```json
{
  "format": "reelium-cli-job",
  "version": 1,
  "base_revision": 0,
  "steps": [
    {
      "id": "title",
      "kind": "translations.update",
      "input": {
        "format": "reelium-cli-translations",
        "version": 1,
        "translator": "manual",
        "items": [
          { "type": "title", "id": "<content_id>", "language": "en", "source_hash": "<source.hash>", "text": "The First Snow Road" }
        ]
      }
    },
    {
      "id": "tag",
      "kind": "tags.apply",
      "input": {
        "format": "reelium-cli-tags",
        "version": 1,
        "items": [{ "work": "<content_id>", "identity": "<identity>" }],
        "tags": [{ "action": "create", "new": { "name": "Translation checked", "color": "", "description": "" } }]
      }
    }
  ]
}
```

```sh
reelium-cli workspace status --workspace work1
reelium-cli jobs run --workspace work1 --input job.json --dry-run
reelium-cli jobs run --workspace work1 --input job.json --apply
```

- For `base_revision`, enter the `revision` from `workspace status`. If it differs, the job does not run. This also keeps you from applying the same job twice.
- The `input` of a step is the same as the input file of that command. Write options as `"options": { "layer": "user" }`.
- `schema get jobs.run` and `docs/CLI.md` explain how a step can use a tag or reference made by an earlier one.

## Use it in scripts {#script}

Results are JSON, so scripts can read them directly. This gets the number of works without a title translation in PowerShell.

```powershell
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$r = .\reelium-cli.exe works list --workspace work1 --missing title_translation --limit 1 | ConvertFrom-Json
$r.result.total
```

Decide whether it succeeded by `ok`, `error.code` and the [exit code](commands.md#result), not by the text.

## When something goes wrong {#errors}

| `error.code` | What to do |
|---|---|
| `UNSUPPORTED_VERSION` | The backup is not supported. See [Versions and compatibility](compatibility.md) |
| `BACKUP_DAMAGED`, `MANIFEST_INVALID` | The backup is damaged. Start from another one |
| `INPUT_INVALID` | The JSON file has the wrong format. Match it to `input` in `schema get` |
| `CHANGES_REJECTED` | Look at `reason` in `result.attention` and correct it. Nothing was changed |
| `REVISION_CHANGED` | The workspace changed after the job file was made. Look things up again and make a new one |
| `WORKSPACE_BUSY` | Another command is using it. Try again in a moment |
| `WORKSPACE_MODIFIED` | The workspace was changed outside the CLI. Unpack the backup into a new one |
| `WORKSPACE_EXISTS`, `OUTPUT_EXISTS` | The name exists already. Use a new one |
| `NO_SPACE` | Free up disk space and run it again |

Common reasons for rejection in `attention`.

| `reason` | Meaning |
|---|---|
| `LOCKED` | The item is locked |
| `ACTIVE_TASK` | Reelium was translating the item when the backup was made. Make a new backup when it is done |
| `SOURCE_CHANGED` | The original text is not the one you noted. Look it up again |
| `VERSION_MISMATCH` | The value changed after you looked it up. Look it up again |
| `IDENTITY_MISMATCH` | The value was copied from another backup or item |
| `DATA_ONLY` | Images cannot be edited in a backup made without images |
