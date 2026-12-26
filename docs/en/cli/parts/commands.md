<!-- made by scripts/cli-commands.mjs from reelium-cli 0.7.7-rc.1: do not edit -->

### Backup

| Command | What it does and its options |
|---|---|
| `backup inspect` | Shows what a backup is and whether it is supported. Does not check its contents<br>`--input` |
| `backup verify` | Checks every file and the database of a backup<br>`--input` |
| `backup pack` | Makes a new backup ZIP from a workspace<br>`--workspace` `--output` |

### Workspace

| Command | What it does and its options |
|---|---|
| `workspace open` | Unpacks a backup into a new folder<br>`--input` `--workspace` |
| `workspace status` | Shows the number of edits (revision) and the state<br>`--workspace` |
| `workspace validate` | Checks the whole workspace<br>`--workspace` |
| `workspace diff` | Shows what differs from the backup that was opened<br>`--workspace` [`--limit`] [`--cursor`] |

### Works

| Command | What it does and its options |
|---|---|
| `works list` | Finds and lists works<br>`--workspace` [`--query`] [`--missing`] [`--fields`] [`--limit`] [`--cursor`] [`--performer`] [`--genre`] [`--tag`] [`--id`] |
| `works get` | Shows one work in detail<br>`--workspace` `--id` [`--fields`] |
| `works update` | Edits collected values or user values of works<br>`--workspace` `--input` [`--replace`] `--layer` `--dry-run` or `--apply` |

### Performers

| Command | What it does and its options |
|---|---|
| `performers list` | Finds and lists performers<br>`--workspace` [`--query`] [`--missing`] [`--fields`] [`--limit`] [`--cursor`] [`--id`] |
| `performers get` | Shows one performer in detail<br>`--workspace` `--id` [`--fields`] |
| `performers update` | Edits names and profiles of performers<br>`--workspace` `--input` [`--replace`] [`--as-user`] [`--layer`] `--dry-run` or `--apply` |
| `performers multilingual-names update` | Edits names of performers in other languages<br>`--workspace` `--input` [`--replace`] `--dry-run` or `--apply` |
| `performers aliases add` | Adds aliases<br>`--workspace` `--input` [`--as-user`] `--dry-run` or `--apply` |
| `performers aliases delete` | Deletes aliases added in this workspace<br>`--workspace` `--input` [`--as-user`] `--dry-run` or `--apply` |
| `performers external-ids add` | Adds external IDs<br>`--workspace` `--input` `--dry-run` or `--apply` |
| `performers external-ids delete` | Deletes external IDs added in this workspace<br>`--workspace` `--input` `--dry-run` or `--apply` |

### Genres

| Command | What it does and its options |
|---|---|
| `genres list` | Lists genres<br>`--workspace` [`--query`] [`--missing`] [`--fields`] [`--limit`] [`--cursor`] |
| `genres get` | Shows one genre<br>`--workspace` `--id` [`--fields`] |

### Translations

| Command | What it does and its options |
|---|---|
| `translations list` | Lists translations with their status and original text<br>`--workspace` [`--type`] [`--language`] [`--status`] [`--writable`] [`--fields`] [`--limit`] [`--cursor`] |
| `translations get` | Shows one translation<br>`--workspace` `--type` `--id` [`--language`] [`--fields`] |
| `translations update` | Adds or replaces translations<br>`--workspace` `--input` [`--replace`] [`--origin`] `--dry-run` or `--apply` |
| `translations delete` | Deletes translations<br>`--workspace` `--input` [`--origin`] `--dry-run` or `--apply` |

### Images

| Command | What it does and its options |
|---|---|
| `images list` | Lists the images of a work or performer<br>`--workspace` [`--performer`] [`--work`] [`--fields`] [`--limit`] [`--cursor`] |
| `images add` | Adds image files from your PC<br>`--workspace` `--input` [`--replace`] `--dry-run` or `--apply` |
| `images set-primary` | Chooses the image used as cover, poster or profile<br>`--workspace` `--input` [`--replace`] `--dry-run` or `--apply` |
| `images delete` | Takes images the user added off a work or performer<br>`--workspace` `--input` `--dry-run` or `--apply` |

### External references

| Command | What it does and its options |
|---|---|
| `references list` | Lists external references<br>`--workspace` [`--work`] [`--type`] [`--limit`] [`--cursor`] |
| `references get` | Shows one external reference<br>`--workspace` `--work` `--id` |
| `references add` | Adds external references. Does not open the address<br>`--workspace` `--input` `--dry-run` or `--apply` |
| `references update` | Edits the address, name and note of external references<br>`--workspace` `--input` `--dry-run` or `--apply` |
| `references delete` | Deletes external references<br>`--workspace` `--input` `--dry-run` or `--apply` |
| `references order` | Changes the order of external references<br>`--workspace` `--input` `--dry-run` or `--apply` |
| `references export` | Saves an attached torrent file as a new file<br>`--workspace` `--work` `--id` `--output` |

### User tags

| Command | What it does and its options |
|---|---|
| `tags list` | Lists user tags<br>`--workspace` [`--query`] [`--limit`] [`--cursor`] |
| `tags get` | Shows one user tag<br>`--workspace` `--id` |
| `tags apply` | Attaches tags to works, takes them off, or creates new ones<br>`--workspace` `--input` `--dry-run` or `--apply` |
| `tags update` | Edits the name, color and description of tags<br>`--workspace` `--input` `--dry-run` or `--apply` |
| `tags delete` | Deletes tags created in this workspace<br>`--workspace` `--input` `--dry-run` or `--apply` |

### Jobs and inspection

| Command | What it does and its options |
|---|---|
| `maintenance inspect` | Finds and lists items worth a look. Changes nothing<br>`--workspace` [`--kind`] [`--limit`] [`--cursor`] |
| `jobs run` | Applies several edits together. Either all of them or none<br>`--workspace` `--input` `--dry-run` or `--apply` |

### Formats

| Command | What it does and its options |
|---|---|
| `version` | Shows the version and the supported backups<br>No options |
| `schema list` | Lists the commands<br>No options |
| `schema get` | Shows the options, fields, input format and errors of one command<br>`<command>` |
