---
description: Collect titles, performers and images from metadata providers or local NFO files, and choose which of the 16 providers Reelium may contact.
---

# Metadata and providers

## Collect

Click **Collect missing** or **Collect this number** in Jobs or Files. You can also have it collect automatically after a scan. For items that failed, Jobs shows the reason and lets you try again.

<Shot name="guide-collected" alt="The collecting step of the setup guide" />

- NFO files and images in your video folders are read.
- **Values you edited** stay when you collect again. If you lock an item, collecting, translating and image updates do not change it.

::: warning Do not add NFO files you do not trust
If an NFO names the path of another image on this PC, that image can be imported.
:::

## Providers

Turn them on and off one by one in **Settings → Providers**. In a new installation only R18.dev, LibreDMM, JAVBus and JAV321 are on.

<Shot name="set-providers" alt="The settings for providers" />

- The others are off: FC2, DMM, JAVLibrary, JavDB, MGStage, JAVStash, AVEntertainment, Caribbeancom, DL Getchu, Tokyo Hot, XCity and AV Channel. Most of them have not been tested against the real site.
- **Language to collect in:** for R18.dev, JAVBus, JAVLibrary, JAVStash, AVEntertainment, Caribbeancom and Tokyo Hot, choose it in the provider's settings.
- **JAVStash API key:** add, change or delete it in the provider's settings. A saved key is not shown again. It is stored **as plain text** in `configs/config.yaml` in the data folder and is not included in backups.

::: warning About outside sites
Reelium sends the code to a provider, and the site can see your IP address. Some regions may need a VPN, and collecting can fail when a site changes. Check the terms of each site yourself. Reelium does not guarantee that you may use them.
:::
