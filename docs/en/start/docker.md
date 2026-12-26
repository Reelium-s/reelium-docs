---
description: Run Reelium on a headless Linux machine or in Docker and open your video library from another device's browser.
---

# Run as a server: headless and Docker (optional)

How to keep Reelium on a computer without a screen or on a home server and use it from the browser of another device. You do not need this to use it on the PC in front of you.

::: info This is a preview
Checked on virtual machines and containers of the Ubuntu 22.04 and 24.04 family and with Docker 29. Not checked on real server hardware, NAS devices or Docker Desktop.
:::

A server does not start a player. Play in the browser you are using, or open the address from **Another player** in VLC or a similar player on that device. Videos are not converted.

## Headless

1. Unpack it as described in [Linux](install.md#linux).
2. Run `./reelium web` once and stop it with `Ctrl+C`. This creates `reelium.json` beside it.
3. In `reelium.json`, change `"mode"` inside `"runtime"` to `"headless"` and run it again. It opens no browser and asks nothing.
4. Open `http://127.0.0.1:8765` in a browser on that computer or through an SSH tunnel, and enter the setup code shown in the terminal.

```sh
ssh -L 8765:127.0.0.1:8765 <server>
```

Stop it with `Ctrl+C` or `SIGTERM`. We do not provide a systemd service file.

## Docker

Get the files from [Download](../download.md). You need the image (`amd64` or `arm64`), `compose.yaml` and `reelium.example.json`. Docker Engine and Compose must already be installed.

### 1. Load the image

Check the SHA-256 first. For ARM64, replace `amd64` with `arm64`.

```sh
docker load -i reelium-image-0.30.11-rc.1-amd64.tar.gz
```

It prints a name such as `Loaded image: reelium:0.30.11-rc.1-amd64`. You need that name in step 3.

### 2. Create the state folder

This folder holds the data, settings and backups. It must belong to the user the container runs as.

```sh
mkdir -p ~/reelium/state
cp reelium.example.json ~/reelium/state/reelium.json
cp compose.yaml ~/reelium/
cd ~/reelium
```

### 3. Write `.env`

Create a `.env` file beside `compose.yaml`. Use full paths for the folders.

```ini
REELIUM_IMAGE=reelium:0.30.11-rc.1-amd64
REELIUM_STATE=/srv/reelium/state
REELIUM_MEDIA=/srv/videos
REELIUM_UID=1000
REELIUM_GID=1000
```

| Name | Value |
|---|---|
| `REELIUM_STATE` | Full path of the state folder from step 2 |
| `REELIUM_MEDIA` | Full path of the video folder. It is mounted **read-only** |
| `REELIUM_UID`, `REELIUM_GID` | `id -u` and `id -g` of the owner of the state folder |

- **Regular Docker:** use the owner's numbers. Do not use `0`: that is the real root of the computer.
- **Rootless Docker:** use `0` for both. Here 0 is the ordinary user who runs Docker. It is rootless if `docker info` lists `rootless` under Security Options.
- Reelium does not change the owner or permissions of the folder. If you get a permission error, correct the numbers. Do not use `chmod 777`.

### 4. Start

```sh
docker compose up -d
docker compose logs
```

Open `http://127.0.0.1:8765` and enter the setup code from the log. It is valid for 30 minutes. Do not send this log to anyone.

Add your video folder by its **path inside the container**. The folder in `REELIUM_MEDIA` is `/media`, so a subfolder is, for example, `/media/movies`.

### Stop and start again

```sh
docker compose stop
```

It does not start by itself after the computer restarts. Run `docker compose up -d` again. `docker compose down` does not delete the state folder.

In 0.31.0, stopping during a restore waits until the restore is done. Docker sends a stop request and ends the program by force when its time is up. A container made with the `compose.yaml` that comes with the image waits 30 seconds (`stop_grace_period`), whether you use `docker compose stop` or `docker stop <container>`. A container made by `docker run` without it gets the Docker default of 10 seconds (change it with `--stop-timeout` when you create it). During a long restore, give it more time in seconds, for example `docker compose stop -t 600` or `docker stop -t 600 <container>`. Even when it is ended by force, the data is left as it was before or after the restore, and a temporary folder left behind is cleaned up at the next start. [Stopping Reelium during a restore](../data/backup.md#stop-during-restore)

### Saving subtitles

The video folder is read-only, so subtitle files cannot be saved. To allow it, change `read_only: true` to `false` for `/media` in `compose.yaml` yourself. Existing files are still never overwritten.

## Connect from other devices

At first it opens only on that computer. [Mobile and remote access](../guide/remote.md) explains how to use other devices and what to watch out for.

## What it cannot do

- Delete video files (Windows only)
- Start a player on the server, convert videos
- Add a folder of a network file system inside the container

For updates see [Update and remove](../data/update.md#docker); for backups and moving see [Move to another computer](../data/move.md).
