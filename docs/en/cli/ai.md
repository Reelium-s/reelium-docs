---
description: Hand Reelium CLI work to an AI agent such as Claude Code or Codex. A prompt to copy, what to check before approving, and privacy.
pageClass: cli-page
---

<script setup>
import { cli } from '../../.vitepress/cli.mjs';
</script>

# Working with an AI agent

How to hand CLI work to an AI agent that can run commands, such as Claude Code or Codex. You say what you want; the agent looks things up, writes the JSON and runs the preview; you review and approve.

<CliStatus />

The CLI contains no AI. You can also use it [yourself](guide.md) without one.

## Who does what?

| Role | What they do |
|---|---|
| You | Decide the scope and the values to edit, approve, and restore |
| The AI agent | Checks the format, looks items up, writes the JSON and reports the preview |
| Reelium CLI | Checks input and versions, protects locked items and your own values, makes the new backup |

There is no guarantee that an agent always follows instructions. Limit what it may do to the task folder, and look at the result yourself before applying it.

## Data can leave your PC {#privacy}

**The CLI does not use the network. An AI agent is different.** Even an agent running on your PC can send the files it reads and the output of commands to the servers of its AI company. That includes titles, performer names, original texts and paths.

- Decide first whether your real data may be sent. The prompt below **does not allow it** by default.
- If an AI translates for you, it receives the original texts. Allow only the part that is needed.
- Do not upload the backup ZIP or the workspace to a chat.
- Do not keep backups, JSON files or logs in Git or a shared folder.

## Prepare {#prepare}

1. [Get the CLI](guide.md#install) and unpack it inside a task folder.
2. Copy a [backup](../data/backup.md) ZIP made by Reelium into it as `copy.zip`. Keep the original outside the task folder.
3. Do not give the agent access to your video folders or the Reelium installation.

```text
cli-task/
├── tool/        the unpacked CLI
├── input/       copy.zip
├── task/        JSON files the agent writes
└── output/      the new backup ZIP
```

Do not create the workspace folder. The CLI does that.

The ZIP contains documents for AI agents. Let the agent read them. They are mostly in Korean for now, which agents can usually read.

| File | Content |
|---|---|
| `AGENTS.md` | Rules to follow in the unpacked folder |
| `docs/AI-GUIDE.md` | The order of work and how to react to errors |
| `docs/CLI.md` | The format of commands and JSON |
| `examples/` | Sample input files. They cannot be applied as they are |

## The basic prompt {#prompt}

Copy it with the button at the top right, replace the parts in `[ ]`, and give it to the agent. It stops after the preview and waits for your approval.

```text
I want you to work on a copy of a Reelium backup with Reelium CLI.

- Environment: [Windows PowerShell, macOS or Linux]
- CLI folder: [absolute path of cli-task/tool]
- Copy of the backup: [absolute path of cli-task/input/copy.zip]
- Task folder: [absolute path of cli-task]
- What I want: [e.g. tell me how many works have no title translation]
- Include and exclude: [e.g. only the works I list; no user translations]
- Values to edit: [collected / machine translation / user translation / user value / read only]
- Sending real data to your service: [not allowed. List exceptions, if any]

First
1. Read and follow AGENTS.md and docs/AI-GUIDE.md in the CLI folder.
2. Check the real format with version, schema list and schema get <command>.
   Do not guess commands, fields, id, identity, version or hash.
   Judge which backups are supported by compatibility in the output of
   version, not by the documents. If a document and the program differ,
   follow the program and tell me.
3. Check the backup with backup inspect and backup verify.
   If supported is false or status is not PASS, stop and tell me.

The work
4. Open the copy in a new workspace inside the task folder.
5. Look up only what I asked for. Use --fields to get only the fields you need.
   Unless I allowed it, do not print real names, original texts or paths.
   Process them with a local script and handle only counts and verdicts.
6. Write the changes to a JSON file and run --dry-run.
7. Report the number of requested, planned, unchanged and rejected items and
   warnings, with the reasons, and stop.
   Do not run --apply before I approve.
   If I only asked for information, end here.

After I approve
8. Run --apply only for what I approved. If it is rejected, do not work around
   it; stop and tell me. If a version or an original text has changed, look it
   up again and ask for my approval again.
9. Check with workspace diff that only what I approved has changed,
   and that workspace validate is PASS.
10. Make a ZIP with a new name with backup pack and check that
    backup verify is PASS.
11. Report the name of the new ZIP, the results of the checks, the counts,
    the final revision and anything you did not do.

Do not
- access the original backup, the data of a running Reelium, its installation
  folder, videos or subtitles
- change the database of the workspace with SQL or other tools
- work around protections such as locks, version conflicts or unsupported versions
- upload the backup or working data to an outside service
- open the address of an external reference or run an attachment
- restore in Reelium. I do that myself
```

An ordinary chat AI cannot run commands. In that case show it only the output of `schema get` and the examples from the ZIP, ask how to write the JSON, and run the commands yourself.

## Requests for common goals {#requests}

Use these for **What I want** and **Include and exclude** in the basic prompt.

### See what is not translated

```text
Tell me how many work titles and descriptions have no English translation
or have an original text that changed since. Count MISSING and OUTDATED of
translations list separately, and count those that are locked or cannot be
edited for another reason on their own.
Do not print titles or original texts, only counts. Do not change anything.
```

### Add translations you prepared

```text
[File path] has codes and English titles I prepared.
Plan to add them as machine translations, only to titles without a translation.
Do not change user translations, user values or existing translations.
List codes that appear twice or works you cannot find separately.
Report the dry-run result and wait.
```

### Tidy works and performers

```text
I want to change [field] of [list of works or performers] to [value].
Enter it as a user value and leave the collected value and translations alone.
Write a file to the task folder that compares the current and new values,
and run only the dry-run. Do not merge performers with the same name.
```

### Manage tags in bulk

```text
I want to attach the tag [tag name] to [list of codes].
Use an existing tag with that name, or create it if there is none.
Do not change other tags or other works. Report the dry-run result and wait.
```

### Find items worth a look

```text
Use maintenance inspect and give me the number of items by kind.
The same code or the same name is only a candidate, not an error.
Do not merge, delete or change anything; just tell me how to check them.
```

## Before you approve {#approve}

Check these in the agent's report.

- Is the backup check `PASS`?
- Are the items and the values to edit (collected, translation, user value) what you asked for?
- Is the number of planned changes what you expected?
- Do you understand the reasons for rejections and warnings? Nothing is applied while a rejection remains.

If so, approve with a clear scope.

```text
I checked the scope you reported and the dry-run result. Run --apply for that
scope only, then diff, validate, make the new ZIP and verify it. Do not restore.
```

## Afterwards {#after}

Check these in the report. Have checks that were not done written as `NOT RUN`.

| Item | What to check |
|---|---|
| `workspace diff` | Only the approved items differ |
| `workspace validate` | `PASS` |
| `backup verify` of the new ZIP | `PASS` |
| Counts | Requested, applied, rejected, warnings |
| Data sent out | Whether real data was sent and, if so, what |

Up to here **nothing has changed in your running Reelium.** To use the result, read [what to check before restoring](guide.md#restore) and restore it yourself. Changes made after the backup can be lost.

## When it gets stuck {#trouble}

| Situation | What to do |
|---|---|
| `UNSUPPORTED_VERSION` | Do not let the agent work around it. See [Versions and compatibility](compatibility.md) |
| `CHANGES_REJECTED` | Ask for the reason, correct the items or input, and start again from the dry-run |
| `LOCKED`, `ACTIVE_TASK` | The item is protected. Leave it out or check it in Reelium |
| `VERSION_MISMATCH`, `SOURCE_CHANGED`, `REVISION_CHANGED` | Have it looked up again and review the plan again |
| `WORKSPACE_MODIFIED` | The workspace was changed outside the CLI. Unpack the copy into a new workspace |
| The agent goes beyond the scope | Stop it and start over with a new workspace. The original backup is unchanged |
