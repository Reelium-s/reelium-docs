---
description: Where to report bugs, suggest features, ask questions and report security problems in Reelium and Reelium CLI, and what never to post.
---

# Support

Help for Reelium, Reelium CLI and this documentation is on GitHub, in the repository of the official downloads. You can write in English or Korean. You need a GitHub account to post.

| You want to | Go to |
|---|---|
| Look it up first | [FAQ and troubleshooting](faq.md), [Supported systems and limits](limits.md) |
| Report a bug or suggest a feature | [Choose a form in GitHub Issues](https://github.com/Reelium-s/reelium-release/issues/new/choose) |
| Ask how to do something | [Q&A in GitHub Discussions](https://github.com/Reelium-s/reelium-release/discussions/categories/q-a) |
| Report a security problem | [Report it privately](https://github.com/Reelium-s/reelium-release/security/advisories/new), never in a public post |

::: info No promised answers or dates
Support for the public preview is best effort, and the latest version comes first. We do not guarantee when or whether we answer, fix a problem or add a suggestion. [Support policy](https://github.com/Reelium-s/reelium-release/blob/main/SUPPORT.md)
:::

## What to write

The bug form asks for these one by one. It helps to have them ready.

```text
Reelium version (Settings > System):
System and version; regular, headless or Docker:
Browser, player, kind of disk with the videos:
Which screen or feature:
What you wanted to do:
What you did (step by step):
What you expected:
What happened (the exact text on the screen):
How often: always / sometimes / once / not sure
How bad: cannot use it / there is a way around / minor
```

## Before you post

Anyone can see what you post and attach on GitHub, and deleting it does not remove copies made elsewhere.

Logs are in `userdata/data/logs`; with Docker, in `userdata` of the state folder. Remove file names, folder paths, titles, codes, performer names and user names from logs and screenshots, and post only the lines that matter.

::: danger Never post these
Passwords, API keys, the setup code, addresses made for another player, video files or their names and paths, images of real works, the `userdata` folder, settings files, backup ZIPs. The Reelium program does not send feedback or errors automatically.
:::
