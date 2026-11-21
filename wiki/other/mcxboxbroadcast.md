---
title: MCXboxBroadcast
description: >-
  MCXboxBroadcast is a Geyser extension that lists your EduGeyser server on
  Bedrock Edition players' Xbox friends list.
---

MCXboxBroadcast is a Geyser extension that broadcasts an EduGeyser server over Xbox Live. Once you sign the extension into an Xbox account, players who add that account as a friend will see your server in their in-game Friends tab and can join from there.

The standard [MCXboxBroadcast](https://github.com/rtm516/MCXboxBroadcast) works on EduGeyser just as it does on standard Geyser. However, we recommend using the EduGeyser build, a fork that is optimized for EduGeyser: it advertises EduGeyser's own NetherNet endpoint so players connect directly and stay in the Xbox session while playing, without a transfer step or a separate NetherNet server. This page covers the EduGeyser build.

- Download: [GitHub releases](https://github.com/EduGeyser/MCXboxBroadcast/releases) (file `MCXboxBroadcastExtension.jar`)
- Source: [EduGeyser/MCXboxBroadcast](https://github.com/EduGeyser/MCXboxBroadcast)

:::info
Friends list joins are for Bedrock Edition players only, since Education Edition does not have an Xbox friends list. Education players join using a connection ID, a join code, or the Education server list (see [Connection Methods](/wiki/geyser/connection-methods)).
:::

:::caution
Use a dedicated Microsoft account for the extension rather than your personal one. Because the extension emulates parts of a Minecraft client, it may violate the terms of service and put the account at risk of being banned. Use this project at your own risk; the contributors are not responsible for any damage or loss caused by the software.
:::

## Requirements

- EduGeyser (this build does not work with standard Geyser, as it relies on EduGeyser's NetherNet endpoint).
- A Microsoft account for the extension to sign into.

This build is available as an extension only; there is no standalone version.

Friends list joins use the same NetherNet UDP port as all other players, so you do not need to open any extra ports.

## Installation

1. If you already have the standard MCXboxBroadcast extension installed, remove it first. Both use the `mcxboxbroadcast` extension ID, so only one can be installed at a time.
2. Download `MCXboxBroadcastExtension.jar` from the [releases page](https://github.com/EduGeyser/MCXboxBroadcast/releases).
3. Place the jar into EduGeyser's `extensions` folder (for example, `plugins/Geyser-Spigot/extensions`).
4. Restart the server.

## Sign in

1. After restarting, wait for the extension to print a sign-in code in the console:
   `To sign in, use a web browser to open the page https://www.microsoft.com/link and enter the code XXXXXXXX to authenticate.`
2. Open the link in your browser and enter the code.
3. Sign in with the Microsoft account you want the server to use.
4. Send a friend request to that account on Xbox Live. The extension accepts friend requests automatically.
5. Open the Friends tab in game to see your server listed there.

The extension saves the sign-in to `cache.json` in its data folder (`extensions/mcxboxbroadcast`) so it will not ask again after a restart. To switch accounts, delete that file and restart the server.

If the console reports that the account requires age verification, sign in at xbox.com with that account, complete the verification, and then restart the server.

If sign-in keeps failing with `invalid_grant`, sign in using a username and password instead of a passwordless method.

## What players see

The Friends tab entry displays your server's MOTD and player count. Because the extension reads both from EduGeyser on every update, they match what players see in the server list, including MOTD and player count passthrough. The account also appears as online and playing Minecraft in the Xbox app and on the Xbox website.

## Commands

All commands start with `/mcxboxbroadcast`.

| Command | Description |
| --- | --- |
| `restart` | Restarts the connection to Xbox Live. |
| `dumpsession` | Writes the session data to `lastSessionResponse.json` and `currentSessionResponse.json` in the data folder for debugging. |
| `accounts list` | Lists the accounts in use, along with their gamertags and friend counts. |
| `accounts add <sub-session-id>` | Adds another account. See [Multiple accounts](#multiple-accounts). |
| `accounts remove <sub-session-id>` | Removes an account added with `accounts add`. |
| `version` | Shows the extension version. |

`restart`, `dumpsession`, and `accounts` can only be run from the server console.

## Multiple accounts

Each Xbox account can have up to 1,000 friends. To support more players, you can add extra accounts:

1. Run `/mcxboxbroadcast accounts add <sub-session-id>` from the console, choosing any name you like for the ID (for example, `second`).
2. Follow the sign-in code printed to the console to authenticate with another Microsoft account, just as in [Sign in](#sign-in).

Every additional account broadcasts the same server, so players can send a friend request to any of them. The primary account and each added account automatically friend one another. Each added account's data is stored in a subfolder named after its ID inside the extension's data folder.

## Config

The extension generates `config.yml` in its data folder (`extensions/mcxboxbroadcast`) on first startup. Restart the server after making changes. Nested options are written below as `section.option`.

| Option | Default | Description |
| --- | --- | --- |
| `session.update-interval` | `30` | How often (in seconds) to update the session information (MOTD and player count). Cannot be lower than 20 due to Xbox rate limits. |
| `friend-sync.update-interval` | `60` | How often (in seconds) to check for new friend requests. Cannot be lower than 20 due to Xbox rate limits. |
| `friend-sync.auto-friend` | `true` | Automatically accept incoming friend requests. |
| `friend-sync.initial-invite` | `true` | Send an invite to the server when a friend is added. |
| `friend-sync.expiry.enabled` | `false` | Remove friends who have not joined the server for some time. |
| `friend-sync.expiry.days` | `15` | Number of days without joining before a friend is removed. |
| `friend-sync.expiry.check` | `1800` | How often (in seconds) to check for expired friends. |
| `notifications.enabled` | `false` | Send messages to a Slack webhook. |
| `notifications.webhook-url` | empty | The webhook URL. For a Discord webhook, append `/slack` to the end of the URL. |
| `notifications.session-expired-message` | see the file | Message sent when the account needs to sign in again. The first `%s` is the sign-in link, and the second is the code. |
| `notifications.friend-restriction-message` | see the file | Message sent when a player cannot be added as a friend due to account restrictions. The first `%s` is the gamertag, and the second is the XUID. |
| `config-version` | `5` | Do not change. |

## Custom image

To display a custom image on the account's profile page, place a file named `screenshot.jpg` in the same folder as `config.yml`. Because the extension uploads it when creating the session, restart the server or run `/mcxboxbroadcast restart` after adding it.

For best results, use a 1200x675 image at quality 90 with 4:2:0 chroma subsampling.

It may take a few minutes for the image to appear in game.
