---
title: Features
description: >-
  Learn about the features of EduFloodgate, including the whitelist command and
  skin uploading.
crowdin_page_id: 92f27f70-d154-493d-ad49-adc7e35e6953
---

## Whitelist command {/* #whitelist-command */}

EduFloodgate has a whitelist command, `fwhitelist`, that should be used for adding or removing Bedrock and Education players to whitelist.json. The username prefix doesn't need to be included.
`fwhitelist add Tim203`
`fwhitelist remove Tim203`

You can also specify a UUID: `fwhitelist add 00000000-0000-0000-0009-01f64f65c7c3`

The permission node is `floodgate.command.fwhitelist`.

This command is available on Spigot, Paper, Fabric, and NeoForge servers, but not on BungeeCord or Velocity proxies. If you run a proxy, [install EduFloodgate on the backend server](/wiki/floodgate/setup/?platform=proxy-servers) to use it.

### Education players and the pending whitelist {/* #pending-whitelist */}

Because EduFloodgate cannot look up an Education player by name before they have joined, `fwhitelist add <name>` also saves the name to a pending whitelist. The next time a player with that name connects, EduFloodgate adds them to the whitelist and removes the pending entry. This also covers Bedrock players when the Xbox lookup fails.

- Add `edu` or `bedrock` after the name to restrict the entry to that player type (for example, `fwhitelist add Mark edu`). If you leave this out, the entry applies to both types, and EduFloodgate will also whitelist any Bedrock player with that gamertag if one exists. Use `edu` for Education players.
- Enter the player's Education Edition name, with or without the prefix. Capitalization does not matter.
- If the name contains spaces, wrap it in quotes: `fwhitelist add "Mark S" edu`.
- Run `fwhitelist remove <name>` to remove a pending entry. To remove an Education player who is already whitelisted, use their UUID instead: `fwhitelist remove <uuid>`. EduFloodgate writes the UUID to the server log when it uses a pending entry.
- Pending entries are stored in `pending-whitelist.yml` inside the EduFloodgate data folder.

:::caution
Education names are not unique. A pending entry will whitelist whichever Education player with that name joins first.
:::

## What is skin uploading? {/* #what-is-skin-uploading */}
Skins of Bedrock player should be visible to Java players on servers with EduFloodgate installed.  
If they aren't, it's most likely that the skin uploading queue has grown too large and can take a while to upload your skin.

Skin uploading is also a part of the [Global Api](/wiki/api/api.geysermc.org/global-api/). It is responsible for converting Bedrock skins to Java skins and uploading them to Mojang servers make them show up on Java Edition.

Education players' skins are uploaded the same way, except EduGeyser first sends them to the [EduGeyser Signing Relay](https://github.com/EduGeyser/EduGeyser-Signing-Relay) to be signed, since the Global Api only accepts skin data signed with a key from Minecraft services.

We're using MineSkin internally. MineSkin is running on accounts donated by the community. So if you want to support MineSkin and make the upload times faster, feel free to look at [this page](https://mineskin.org/account) for more info.

![Example skin upload](/img/wiki/skin_upload_example.png)
