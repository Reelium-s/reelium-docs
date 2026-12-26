---
description: Back up Reelium to a single ZIP and restore it on a new or an existing installation. What a backup contains and what it does not.
---

# Backup and restore

## Make a backup

Click **Back up now** in **Settings → System**. It creates one ZIP.

<Shot name="crop-backup" :w="2070" :h="850" alt="The settings after a backup was made" />

| In the backup | Not in the backup |
|---|---|
| Database (with the video information), settings, images (you can leave them out), language packs | **Video and subtitle files**, account and password, **API keys**, logs |

- If you restore a backup made without images, the images have to be downloaded again.
- A backup contains your metadata in readable form. Do not give it to others.

::: warning Keep a copy on another disk
The default place is `backups` inside the installation folder, so it is lost with your data if you delete the folder or the disk fails. Choose another drive with **Change folder** or copy the ZIP elsewhere. Back up your video files separately.
:::

## Download a backup

In **Settings → System**, open **Manage all backups**, open **More** beside a backup and choose **Download**. You also restore and delete backups here.

<Shot name="backups" alt="The page that manages all backups" />

## Restore

::: warning Your current data is replaced by the backup
What you changed after the backup is no longer there.
:::

Where you begin depends on where you restore. One ZIP file is all you need. You do not have to move the whole backup folder.

### On a new installation {#restore-new}

1. Unpack Reelium into a new folder and [run it](../start/install.md). Switch the language to English at the top right if you like.
2. If it asks for the **Setup code**, enter the one shown in the console window.
3. Choose **Restore a backup** in the setup.
4. Pick your ZIP with **Import a backup ZIP**.
5. Make sure the imported one is selected in **Backup to restore**.
6. Read what comes back and what does not, then tick **I confirm that Reelium starts from this backup**.
7. Click **Restore this backup** and leave Reelium running until it is done.
8. Create the account with a new password.
9. Go through **After the restore**.

### On the Reelium you are using

1. Open **Settings → System** → **Manage all backups**.
2. If the ZIP is somewhere else, click **Import a backup ZIP**, pick the file and enter your password.
3. Choose **More → Restore** beside the backup and enter your password.
4. Tick **I understand that changes made after this backup will be replaced.** and confirm.
5. Your current data is backed up automatically first, then the backup is restored. Sign in when Reelium has restarted.

### About importing

Importing checks the whole file and then adds it to the backup folder as a new file. It does not change or delete the file you picked, and importing alone does not change your data.

- Damaged backups and backups made by a newer version are refused. For example, 0.30.10 cannot use a backup of 0.30.11.
- 0.30.11 can restore backups of 0.30.10 and earlier. Restored in the browser, their data structure is upgraded as well.
- Files larger than 64 GiB are refused before they are sent. If there is not enough free space, it is refused before anything is written.
- If you are told that a `reelium-import-…partial` file is left in the backup folder, quit every Reelium that uses the folder and delete the file yourself.

## After the restore

| Item | What to do |
|---|---|
| Video folders | Videos are not in the backup. Move them first; if the drive or path changed, use **Change path** of the library. |
| Account | The sign-in is not in the backup. Create or check it. |
| API keys | Not in the backup. Enter them again for the providers you use. |
| Player | How videos play is set per browser. Choose the player of the server again on that PC. |
| Translation | The settings come along. Check the Ollama connection and model on that PC. |
| Network, deleting files | Not in the backup, so the installation keeps its own values. A new installation can only be opened on that PC. |

## Move to another computer

One backup ZIP is also enough to move between Windows, macOS, Linux and Docker. Follow [Move to another computer](move.md).

## Restore with a command {#restore-command}

Quit Reelium and run this in the installation folder. For a new installation that has never been run, restore in the setup page instead.

See the names with `list`, check without changing anything with `--dry-run`, and restore with `--confirm`. The backup of an earlier version keeps its data structure; Reelium asks to upgrade it at the next start.

::: code-group

```powershell [Windows]
.\reelium.exe backup list
.\reelium.exe backup restore --dry-run <backup>
.\reelium.exe backup restore --confirm <backup>
```

```sh [macOS·Linux]
./reelium backup list
./reelium backup restore --dry-run <backup>
./reelium backup restore --confirm <backup>
```

```sh [Docker]
docker compose stop
docker compose run --rm reelium backup list
docker compose run --rm reelium backup restore --dry-run <backup>
docker compose run --rm reelium backup restore --confirm <backup>
docker compose up -d
```

:::
