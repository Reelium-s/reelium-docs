---
description: Open your Reelium library on a phone or tablet over your home network, a VPN or HTTPS, and what to watch out for.
---

# Mobile and remote access (optional)

By default, Reelium can only be opened on the computer it runs on. Nothing is installed on phones and tablets; they use a browser.

1. In **Settings → Network**, choose the address to accept connections on, enter your password, save, and restart Reelium.
2. If the firewall asks, allow it. On Windows allow **private networks only**. Reelium does not change firewall settings.
3. In the browser of the other device, open the address shown on the screen and sign in.

<Shot name="m-works" phone dark alt="The list of works on a phone" />

- Play in the browser, or with an address or playlist for a player on that device. Videos are not converted.
- You can see the signed-in browsers in the settings and sign them out.

## With Docker

`compose.yaml` opens the port only on `127.0.0.1` of that computer. To use it from devices on the same network, change two places and run `docker compose up -d` again.

1. Change `ports` in `compose.yaml` to `"<LAN address of the server>:8765:8765"`.
2. Set `"public_url"` in `reelium.json` of the state folder to `"http://<LAN address of the server>:8765"`.

Behind an HTTPS proxy, set `"public_url"` to its https address and let the proxy pass the original `Host`. There is one main address, and connections under another name are refused.

::: danger Please keep to this
- `http` connections are **not encrypted.** Use them only on a home network you trust; from outside, use a VPN or HTTPS. Do not open the port to the internet on your router.
- Anyone who knows an address made for another player can watch that video without signing in. Do not share it.
:::
