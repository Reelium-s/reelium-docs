---
description: Every Reelium CLI command with its options, the JSON result format and exit codes.
pageClass: cli-page
---

<script setup>
import { cli } from '../../.vitepress/cli.mjs';
</script>

# Commands and JSON

<CliStatus />

This table was taken directly from CLI {{ cli.version }}. The program you use tells you the full format of fields and input. If it differs from this page, the program is right.

```sh
reelium-cli --help
reelium-cli schema list
reelium-cli schema get works.list
```

For `schema get`, write the command name with dots instead of spaces. It shows the options, the fields and filters you can choose, the JSON Schema of the input file and the error codes. `docs/CLI.md` in the ZIP has explanations (in Korean for now) and `examples` has sample input.

## Read the result {#result}

Every command prints one JSON document to standard output. Progress goes to standard error. Only `--help` is plain text.

| Field | Meaning |
|---|---|
| `ok` | `true` if it succeeded |
| `result` | The result of the command |
| `error.code` | Why it failed. Scripts should decide by this and the exit code, not by the text |

| Exit code | Meaning |
|---|---|
| 0 | Success |
| 2 | Wrong usage or input file |
| 3 | The backup is missing or damaged |
| 4 | Unsupported version |
| 5 | A problem with the workspace or output file |
| 6 | Disk space, read or write error |
| 7 | No such item |
| 8 | Some items were rejected, so nothing was changed |
| 130 | Cancelled |
| 1 | Any other error |

Lists show 100 items at a time by default. If there is a `next_cursor`, pass it to the same command with `--cursor` for the next page. After an edit, read from the start again.

## Commands that edit

- Give the changes as a JSON file with `--input`.
- `--dry-run` only shows the result, `--apply` applies it to the workspace. You have to use one of them.
- If a single item is rejected, the command changes nothing.

## All commands

Options in `[ ]` can be left out. Some are needed only in certain cases, so check with `schema get`.

<!--@include: ./parts/commands.md-->
