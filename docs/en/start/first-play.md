---
description: Add a video folder to Reelium, scan it, collect metadata and play your first video.
---

# Play your first video

## 1. Add a folder

Paste the full path of your video folder and click **Add**.

| System | How to get the path | Example |
|---|---|---|
| Windows | Copy it from the address bar of File Explorer | `D:\Videos` |
| macOS | Select the folder in Finder and press `Option+Command+C` | `/Volumes/Video` |
| Linux | Go to the folder in a terminal and run `pwd` | `/srv/videos` |
| Docker | The path inside the container | `/media` |

<Shot name="guide-library" alt="The step of the setup guide that adds a folder" />

## 2. Scan

**Scan** reads the file names and builds the list of works. Your video files are only read.

<Shot name="guide-scan" alt="The result of a scan" />

## 3. Providers and collecting

Choose the outside sites that metadata comes from and click **Collect**. No site is contacted before that. NFO files and images in your folders are used first. See [Metadata and providers](../guide/metadata.md) for more.

## 4. Play

Pick a cover in **Works** and click **Play**. The setting is **Automatic** at first, so you do not have to choose a player.

| How it plays | What happens |
|---|---|
| Automatic (default) | MP4, M4V, MOV and WebM play in the browser. Other files are handed to a player on the device you are using. |
| Player of the server | Opens in the player set on the PC that runs Reelium (PotPlayer, VLC and others). Not available headless or in Docker. |
| Browser | Always plays in the browser you are using. |
| Another player | Makes an address and a playlist to open in a player on the device you are using. |

Even an MP4 may not play if your browser does not support its codec. In that case choose a player in [Playback and subtitles](../guide/playback.md).

<Shot name="detail" dark alt="The list of works with the details of one open" />

::: tip Do images look blurred?
**Privacy mode** is on from the start. Turn it off with the eye icon at the top. [Privacy mode](../guide/privacy.md)
:::
