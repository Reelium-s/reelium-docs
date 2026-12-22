---
title: Download
description: Download the Reelium public preview for Windows, macOS, Linux and Docker, with file sizes and SHA-256 checksums, plus the optional Reelium CLI.
sidebar: false
aside: false
outline: false
prev: false
next: false
pageClass: download-page
---

# Download

<Downloads>

This is not a final release. The files are not code signed or notarized by Apple, so Windows and macOS may show a warning. Do not turn security features off. Make a [backup](data/backup.md) before you rely on it for important data.

</Downloads>

<CliDownload />

## Check the file {#verify}

Run the command in the folder that holds the file and compare the result with **File name and SHA-256** on the card above. Upper and lower case do not matter. **If they differ, do not run the file.**

::: code-group

```powershell [Windows]
Get-FileHash .\reelium-*.zip -Algorithm SHA256
```

```sh [macOS]
shasum -a 256 reelium-*.tar.gz
```

```sh [Linux·Docker]
sha256sum reelium-*.tar.gz
```

:::

::: tip If Safari on a Mac saved a file ending in `.tar`
Safari has already unpacked the outer layer, so its SHA-256 cannot be compared. Turn off **Open "safe" files after downloading** in **Safari → Settings → General** and download it again. The name should end in `.tar.gz`.
:::

## What to do next

| Your situation | Where to go |
|---|---|
| First installation | [Quick start](start/index.md), [Download and install](start/install.md) |
| Running on a server or in Docker | [Run as a server: headless and Docker](start/docker.md) |
| Updating an installation you use | Do not install again. Follow [Update](data/update.md) |
| Editing backups from the command line | [Reelium CLI](cli/index.md) |
| Moving to another computer or system | [Move to another computer](data/move.md) |

## Supported systems

**Primary** means the system is tested directly for every new version. **Preview** means it was checked only in the environments we list. [Supported systems and known limits](support/limits.md) says what was checked and what was not.

There is no package for Intel Macs, Windows on ARM64, Windows 10 or NAS devices. Nothing is installed on phones and tablets: they [connect with a browser](guide/remote.md) to a running Reelium.

## Good to know

- Reelium does not guarantee that you may use the outside providers. Check the terms of each site first.
- We do not promise individual support for the public preview. Report bugs and ask questions through [Support](support/feedback.md).
- The Docker image is not on a registry. Load the downloaded file with `docker load`.
- The "Source code" archives that GitHub creates hold the files of the release repository, not the source code of the product.
