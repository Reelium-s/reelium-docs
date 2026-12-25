---
description: Install Reelium on Windows 11, macOS (Apple silicon) or Linux. Unpack one archive and run it; no installer and no administrator rights.
---

# Download and install

Reelium has no installer. The folder you unpack is the whole program. It needs no administrator rights and no sign-up. Get the file from [Download](../download.md) and [check its SHA-256](../download.md#verify) before you run it.

Unpack it into a new folder and do not run it from inside the archive. Do not unpack it into a folder that holds videos, and avoid keeping videos or other files in the installation folder.

## Windows {#windows}

1. Unpack the whole ZIP into a new folder, for example `D:\Reelium`. Do not use `Program Files`.
2. Double-click `reelium.exe`. A console window appears and your browser opens.

::: warning You may see "Windows protected your PC"
The program has no digital signature. Click **More info → Run anyway** only if you trust the source and the SHA-256 matches. Do not turn off SmartScreen or your antivirus. If security software blocks it, do not run it.
:::

## macOS (Apple silicon, preview) {#macos}

1. Open Terminal in the folder with the download and unpack it into a new folder. If Safari saved a file ending in `.tar`, first see [how to download it again](../download.md#verify).

```sh
mkdir ~/Reelium
tar -xzf reelium-portable-0.30.10-rc.1-macos-arm64.tar.gz -C ~/Reelium
```

2. In Finder, double-click `reelium` in the `Reelium` folder. A Terminal window opens, then your browser. You can also run `cd ~/Reelium && ./reelium` in Terminal.

::: warning macOS may refuse to open "reelium"
The program is not notarized by Apple. Close the message with **Done** (not "Move to Trash"). Only if you trust the source and the SHA-256 matches, open **System Settings → Privacy & Security** and click **Open Anyway** for reelium near the bottom. Do not turn off the security features of macOS.
:::

If macOS asks whether it may access your video folder or an external disk, allow it. If you refused, allow Terminal in **System Settings → Privacy & Security → Files and Folders**.

## Linux (x64 and ARM64, preview) {#linux}

You need glibc 2.35 or later; the first line of `ldd --version` shows it. For ARM64, replace `x64` below with `arm64`.

```sh
mkdir ~/Reelium
tar -xzf reelium-portable-0.30.10-rc.1-linux-x64.tar.gz -C ~/Reelium
cd ~/Reelium && ./reelium
```

If you see `permission denied`, run `chmod +x reelium` once. For a computer without a screen, see [Run as a server](docker.md).

## Docker {#docker}

The steps are different. Follow [Run as a server: headless and Docker](docker.md#docker).

## While it is running

The window that opened (the console on Windows, Terminal on macOS and Linux) is Reelium. Leave it open while you use it. To quit, press `Ctrl+C` in that window. On macOS it is also `Ctrl+C`, not Command.

Where these pages say `reelium.exe` or `.\reelium.exe`, use `reelium` or `./reelium` on macOS and Linux. "Console window" means the Terminal window there.

Next: [First run and setup](setup.md)
