---
description: What to write when you report a problem with Reelium, and what never to send.
---

# Feedback

::: info There is no place to send feedback yet
Participants will be told when the closed test begins. We do not promise individual support or answers for the public preview. Below is what a report should contain.
:::

```text
Reelium version (Settings > System):
Operating system and version, how it runs (regular, headless, Docker), environment (browser, player, kind of disk with the videos):
Which part of the documentation you followed, and what was hard to understand:
Which screen or feature:
What you wanted to do:
What you did (step by step):
What you expected:
What happened (the exact text on the screen):
How often: always / sometimes / once / not sure
How bad: cannot use it / there is a way around / minor
Screenshot attached: yes (covered) / no
What was inconvenient or unclear, ideas:
```

## Before you send

Logs are in `userdata/data/logs`; with Docker, in `userdata` of the state folder. Remove file names, folder paths, codes and user names from logs and screenshots.

::: danger Never send these
Passwords, API keys, the setup code, addresses made for another player, video files or their names and paths, the `userdata` folder, settings files, backup ZIPs. Reelium sends nothing automatically.
:::
