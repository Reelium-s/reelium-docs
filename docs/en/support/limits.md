---
description: Systems Reelium supports, what has and has not been tested, system requirements, network folders and known limits.
---

# Supported systems and known limits

## Supported systems

| System | Status | Checked on | Not checked |
|---|---|---|---|
| Windows 11 x64 | **Primary** | The development PC, for every new version | Other PCs, how security software reacts |
| macOS (Apple silicon) | Preview | One Mac with macOS 26 | macOS 13 to 15, real external disks |
| Linux x64 | Preview | Ubuntu 22.04 and 24.04, Debian 12 (virtual machines, containers) | Real Linux computers, other distributions, XFS and Btrfs |
| Linux ARM64 | Preview | A virtual machine with Ubuntu 24.04 | Real ARM64 hardware |
| Docker amd64 | Preview | Docker 29 on Linux (regular and rootless) | Docker Desktop, NAS |
| Docker arm64 | Preview | Docker 29 in a virtual machine with Ubuntu 24.04 (regular and rootless) | Real ARM64 hardware, NAS |

- **Not available:** Intel Macs, Windows 10, Windows on ARM64 or 32-bit, Windows Server, NAS packages, apps for phones, tablets or TVs.
- **Linux:** glibc 2.35 or later is required. It does not run on distributions without glibc, such as Alpine.
- **Screen:** a web browser. Phones and tablets connect with their browser (optional).
- **Interface languages:** English and Korean. The interface follows your browser and uses English for other languages; you can [change it](../start/setup.md#language).

## System requirements {#requirements}

The same for every supported system.

| Item | Minimum | Recommended |
|---|---|---|
| CPU | 64-bit, 2 cores | 64-bit, 4 cores |
| Available memory | 1 GB | 2 GB or more |
| Free space at the start | 1 GB | 10 GB or more |
| Data storage | HDD | SSD |
| Dedicated GPU | Not needed | Not needed |

- **Needed on top:** what the operating system and the browser use, your videos, growing metadata and images, and room for backups.
- **With requirements of their own:** video decoding depends on the playing device and player, local AI translation on Ollama and the model you choose.

## What differs between systems

| Feature | Windows | macOS | Linux desktop | Headless, Docker |
|---|---|---|---|---|
| Scan, collect, browse, back up, move | Yes | Yes | Yes | Yes |
| Play in the browser, address for another player | Yes | Yes | Yes | Yes |
| Player of the server | PotPlayer, VLC, MPC-BE, default app | VLC, default app | VLC, default app | No |
| Save subtitles beside the video | Yes | Yes | Yes | Docker: only if you allow writing |
| Delete video files (off by default) | Yes | No | No | No |

## Network folders and NAS {#network-storage}

These are two different things.

- **Adding videos in a network folder:** not possible on macOS, Linux and Docker. On Windows it may be accepted, but it has not been checked enough on a real NAS. We recommend a disk attached to the computer.
- **Video analysis:** has not been tested in an actual NAS environment. The support for network folders is the same as before.
- **Installing Reelium on a NAS:** not checked on a real NAS, and there is no package for one. A NAS that runs Docker is not a supported system either.

## Known limits

- There is no installer and no automatic update.
- Without a digital signature and Apple's notarization, Windows and macOS may show a warning.
- To quit, press `Ctrl+C` instead of closing the window.
- Keep the data folder on a disk attached to the computer. External disks and exFAT have not been checked enough.
- After moving to another system, [some files may not be matched because of their names](../data/move.md#unmatched).
- Videos are not converted.
- [Video analysis](../guide/video.md) supports MP4, MOV, MKV, WebM and AVI only. Values may be missing for damaged videos and some MKV and AVI files.
- The details of a work with very many performers, files and pictures may open a little later than in 0.30.10.
- Providers can fail when a site changes or limits access or regions.
- Which formats and codecs play in the browser depends on the browser.

## Security notes

- `http` in remote access is not encrypted. Use it only on a network you trust, or with a VPN or HTTPS, and do not open the port to the internet on your router.
- Anyone who knows an address made for another player can watch that video without signing in. Do not share it.
- Privacy mode covers the screen. It is not authentication or access control.

## What has not been checked

- "Not checked" in the table above means that we have not tested it, not that it fails.
- Tests used made-up data. Very large real libraries have not been checked. 0.30.11 was also tested with 50,000 made-up files.
- The phone screens of 0.30.11 were checked on one Android phone connected by USB. Wireless access, HTTPS and sound on a phone, and iPhones, have not been checked with this version.
