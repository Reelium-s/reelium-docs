---
description: Play videos from Reelium in the browser or with PotPlayer, VLC or MPC-BE, and find subtitles.
---

# Playback and subtitles

## How videos play and the player

Set this in **Settings → Player**.

<Shot name="set-player" alt="The settings for the player" />

- **How this device plays:** Automatic, Player of the server, Browser or Another player. It is saved separately in each browser.
- **Video player:** the player used on the computer that runs Reelium. Choose one, click **Use this player**, and check it with **Play the test video**.
- If yours is not listed, enter the path of the program, such as the path of `vlc.exe`, `/Applications/VLC.app` or `/usr/bin/vlc`.
- Reelium does not change the settings of the player or the default apps of your system.

| Where Reelium runs | Players you can choose |
|---|---|
| Windows | PotPlayer Mini (recommended), VLC, MPC-BE, default video app |
| macOS | VLC (recommended), default video app |
| Linux desktop | VLC (recommended), default video app. Players installed with Snap or Flatpak cannot be chosen directly |
| Headless, Docker | None. Play in the browser or in a player on the device you are using |

| Player | Split files and several works |
|---|---|
| PotPlayer, MPC-BE | Plays them in a row. Replaces the list of the open window. |
| VLC | Plays them in a row. Adds them after the current list. |
| Default video app | Opens one at a time. |

On Windows, a video whose full path is longer than 259 characters cannot be played. Sort out different sets of files of the same work (versions) in **Manage versions**.

## Subtitles

- A subtitle file beside a video with a matching name is picked up automatically.
- **Find a subtitle online** searches Subtitle Cat and downloads the one you pick. It is saved as a **new** `.srt` file beside the video; existing files are not overwritten.
- For AVSubtitles, only a link to its search page is shown.
- Reelium does not check the accuracy or copyright of subtitles.

## Live subtitle translation in PotPlayer (Windows, optional)

PotPlayer can translate foreign subtitles while you watch. It does not create subtitles from speech, so the video needs subtitles.

1. Right-click the picture in PotPlayer.
2. In the **Subtitles** menu, open the real-time subtitle translation and set it to be always used.
3. Choose the translation engine, the source language and the target language. Some engines need an account or an API key.

We checked this in the Korean version of PotPlayer, so the names in your menu may differ.
