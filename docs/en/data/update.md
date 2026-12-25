---
description: Update Reelium without losing data, go back to an earlier version, move the installation folder, or remove it.
---

# Update and remove

How to replace the version you use with a new one. **Do not install into a new folder and do not delete `userdata`.** There are no automatic updates.

## Update

1. In **Jobs**, make sure no scan or collection is running.
2. Click **Back up now** in **Settings → System**.
3. Press `Ctrl+C` in the console window to **quit completely**. Do not overwrite files while it is running.
4. Unpack the new archive **into the installation folder you use** and overwrite. On macOS and Linux use `tar -xzf <file> -C ~/Reelium`.

| Overwritten (the program) | Left as is (yours) |
|---|---|
| `reelium.exe`, `README.*.txt`, `LICENSE.txt`, `THIRD-PARTY-NOTICES.txt`, `resources` | `userdata`, `backups` (or the folder you chose), `reelium.json`, `reelium-play.json`, `.reelium-first-run` |

5. Run it again. If your data has to be upgraded, it asks once in the window and makes a backup first.
6. Check the version in **Settings → System**, then the number of works and the details and playback of a few of them.

### Docker {#docker}

1. Click **Back up now** in **Settings → System**.
2. Stop it with `docker compose stop`.
3. Load the new image file with `docker load`.
4. Change `REELIUM_IMAGE` in `.env` to the new name.
5. Start it with `docker compose up -d` and check `docker compose logs`. If it says the data has to be upgraded, run the command it shows.

To go back, change `REELIUM_IMAGE` to the earlier name.

## Go back to an earlier version

1. Quit Reelium.
2. Unpack the archive of the earlier version over the same folder.
3. Run it and check.

0.30.10, 0.30.9, 0.30.8, 0.30.7, 0.30.6, 0.30.5, 0.30.4, 0.30.3, 0.30.2, 0.30.1, 0.30.0 and 0.29.4 share the same data structure and open the same data. If a new version upgraded your data (it asks at the start), the earlier program cannot open it and you have to [restore](backup.md) a backup from before the upgrade. If you are worried, copy the whole installation folder before updating. We do not guarantee compatibility with every earlier version.

If you go back from 0.30.10 to 0.30.9 or earlier and collect works with NFO files again, an empty alias of a performer may be filled with that performer's own name. Aliases you set yourself do not change. Restoring the backup from before the update also brings the aliases back to what they were.

## Move the installation folder

This only changes where Reelium is; it is neither an update nor a removal. Quit Reelium, move the whole folder and run it again.

- Video libraries outside the installation folder keep their paths.
- If you move the installation folder into a video library, or to a place that contains one, that library cannot be scanned.

## Remove {#remove}

Do not use these steps to update. Deleting the installation folder deletes **every file inside it**.

::: danger Check what is inside first
Reelium does not let you add the inside of the installation folder as a library. But if you put videos or other files there yourself, they are deleted with the folder.
:::

1. Quit Reelium.
2. Check whether these are inside the installation folder and move out what you want to keep.
   - Data: `userdata`
   - Backups: `backups` (inside the installation folder by default)
   - Settings: `reelium.json`, `reelium-play.json`
   - Videos, subtitles and other files you put there
3. Delete the installation folder.

With Docker, remove the container with `docker compose down` and the image with `docker image rm <image name>`. Your data is gone only when you delete the state folder yourself.

Video and backup folders outside the installation folder are not affected.
