---
title: MCXboxBroadcast
description: >-
  MCXboxBroadcast is a Geyser extension that shows an EduGeyser server on the
  Xbox friends list of Bedrock Edition players.
---

MCXboxBroadcast is a Geyser extension that broadcasts an EduGeyser server over Xbox Live. You sign the extension in to an Xbox account. Players who are friends with that account see the server in the Friends tab in game and can join it from there.

The standard [MCXboxBroadcast](https://github.com/rtm516/MCXboxBroadcast) works on EduGeyser exactly as it does on standard Geyser. We recommend the EduGeyser build, a fork with optimizations made for EduGeyser: it advertises EduGeyser's own NetherNet endpoint, so players connect directly and stay in the Xbox session while they play. There is no transfer step and no separate NetherNet server. This page describes the EduGeyser build.

- Download: [GitHub releases](https://github.com/EduGeyser/MCXboxBroadcast/releases) (file `MCXboxBroadcastExtension.jar`)
- Source: [EduGeyser/MCXboxBroadcast](https://github.com/EduGeyser/MCXboxBroadcast)

:::info
Friends list joins are for Bedrock Edition players only. Education Edition has no Xbox friends list. Education players join with a connection ID, a join code or the Education server list, see [Connection Methods](/wiki/geyser/connection-methods).
:::

:::caution
Use a separate Microsoft account for the extension, not your personal one. The extension emulates some features of a Minecraft client, which may be against the terms of service, so the account could be banned. You use this project at your own risk. The contributors are not responsible for any damage or loss caused by the software.
:::

## Requirements

- EduGeyser. This build does not work with standard Geyser, because it uses the NetherNet endpoint that EduGeyser provides.
- A Microsoft account for the extension to sign in with.

This build is an extension only. It has no standalone version.

Friends list joins use the same NetherNet UDP port as all other players, so there is no extra port to open.

## Installation

1. If the standard MCXboxBroadcast extension is installed, remove it first. Both use the extension id `mcxboxbroadcast`, so only one of them can be installed.
2. Download `MCXboxBroadcastExtension.jar` from the [releases page](https://github.com/EduGeyser/MCXboxBroadcast/releases).
3. Put the file into EduGeyser's `extensions` folder (for example `plugins/Geyser-Spigot/extensions`).
4. Restart the server.

## Sign in

1. After the restart, wait until the extension prints a sign in code to the console:
   `To sign in, use a web browser to open the page https://www.microsoft.com/link and enter the code XXXXXXXX to authenticate.`
2. Open the link and enter the code.
3. Sign in with the account that the server should use.
4. Send a friend request to that account on Xbox Live. The extension accepts friend requests automatically.
5. Open the Friends tab in game. The server is listed there.

The extension saves the sign in to `cache.json` in its data folder, `extensions/mcxboxbroadcast`, so it does not ask again after a restart. To use another account, delete that file and restart the server.

If the console reports that the account requires age verification, sign in at xbox.com with that account, complete the age verification, then restart the server.

If the sign in keeps failing with `invalid_grant`, sign in with username and password, not with a passwordless method.

## What players see

The entry in the Friends tab shows the MOTD and the player count of the server. The extension reads both from EduGeyser at every update, so the values match what players see in the server list, including MOTD and player count passthrough. The account also shows as online and playing Minecraft in the Xbox app and on the Xbox website.

## Commands

All commands start with `/mcxboxbroadcast`.

| Command | Description |
| --- | --- |
| `restart` | Restarts the connection to Xbox Live. |
| `dumpsession` | Writes the session data to `lastSessionResponse.json` and `currentSessionResponse.json` in the data folder, for debugging. |
| `accounts list` | Lists the accounts in use, with their gamertag and number of friends. |
| `accounts add <sub-session-id>` | Adds another account. See [Multiple accounts](#multiple-accounts). |
| `accounts remove <sub-session-id>` | Removes an account that was added with `accounts add`. |
| `version` | Shows the version of the extension. |

`restart`, `dumpsession` and `accounts` only run from the server console.

## Multiple accounts

One account can have 1000 friends. To serve more players, add more accounts:

1. Run `/mcxboxbroadcast accounts add <sub-session-id>` from the console. The ID is a name that you choose, for example `second`.
2. The console prints a sign in code for the new account. Sign in with another Microsoft account, as described in [Sign in](#sign-in).

Every added account broadcasts the same server, so players can send their friend request to any of the accounts. The first account and each added account add each other as friends automatically. The extension keeps the data of an added account in a folder with the name of its ID, inside the data folder.

## Config

The extension creates `config.yml` in its data folder, `extensions/mcxboxbroadcast`, on the first start. Restart the server after you change it. The table lists an option inside a section as `section.option`.

| Option | Default | Description |
| --- | --- | --- |
| `session.update-interval` | `30` | Seconds between updates of the session information (MOTD and player count). It cannot be lower than 20, because of Xbox rate limits. |
| `friend-sync.update-interval` | `60` | Seconds between checks for new friend requests. It cannot be lower than 20, because of Xbox rate limits. |
| `friend-sync.auto-friend` | `true` | Accept friend requests automatically. |
| `friend-sync.initial-invite` | `true` | Send an invite to the server when a friend is added. |
| `friend-sync.expiry.enabled` | `false` | Remove friends that have not joined the server for some time. |
| `friend-sync.expiry.days` | `15` | Number of days without a join after which a friend is removed. |
| `friend-sync.expiry.check` | `1800` | Seconds between checks for expired friends. |
| `notifications.enabled` | `false` | Send messages to a Slack webhook. |
| `notifications.webhook-url` | empty | The webhook URL. For a Discord webhook, add `/slack` to the end of the URL. |
| `notifications.session-expired-message` | see the file | The message that is sent when the account must sign in again. The first `%s` is the sign in link, the second is the code. |
| `notifications.friend-restriction-message` | see the file | The message that is sent when a player cannot be added as a friend because of restrictions on their account. The first `%s` is the gamertag, the second is the XUID. |
| `config-version` | `5` | Do not change. |

## Custom image

To show a custom image on the profile page of the account, put a file named `screenshot.jpg` in the same folder as `config.yml`. The extension uploads it when it creates the session, so restart the server or run `/mcxboxbroadcast restart` afterwards.

The best settings for this image are 1200x675 pixels, quality 90 and chroma subsampling 4:2:0.

It can take a few minutes until the image shows in game.
