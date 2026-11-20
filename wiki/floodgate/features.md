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

The command exists on Spigot, Paper, Fabric and NeoForge servers. It does not exist on BungeeCord and Velocity proxies. Behind a proxy, [install EduFloodgate on the backend server](/wiki/floodgate/setup/?platform=proxy-servers) to use it.

### Education players and the pending whitelist {/* #pending-whitelist */}

EduFloodgate cannot look up an Education player by name before that player joins. For this reason `fwhitelist add <name>` also stores the name in a pending whitelist. When a player with that name next joins, EduFloodgate adds the player to the whitelist and removes the pending entry. This also covers a Bedrock player when the Xbox lookup fails.

- Add `edu` or `bedrock` after the name to limit the entry to that player type: `fwhitelist add Mark edu`. Without it, the entry applies to both types. EduFloodgate then also whitelists the Bedrock player whose gamertag is that name, if one exists. Use `edu` for Education players.
- Use the name that the player has in Education Edition, with or without the prefix. Upper and lower case do not matter.
- If the name contains spaces, wrap it in quotes: `fwhitelist add "Mark S" edu`.
- `fwhitelist remove <name>` removes a pending entry. To remove an Education player who is already on the whitelist, use the UUID: `fwhitelist remove <uuid>`. EduFloodgate writes the UUID to the server log when it uses a pending entry.
- The pending entries are stored in `pending-whitelist.yml` in the EduFloodgate data folder.

:::caution
Education names are not unique. A pending entry whitelists the first Education player with that name who joins.
:::

## What is skin uploading? {/* #what-is-skin-uploading */}
Skins of Bedrock player should be visible to Java players on servers with EduFloodgate installed.  
If they aren't, it's most likely that the skin uploading queue has grown too large and can take a while to upload your skin.

Skin uploading is also a part of the [Global Api](/wiki/api/api.geysermc.org/global-api/). It is responsible for converting Bedrock skins to Java skins and uploading them to Mojang servers make them show up on Java Edition.

Skins of Education players are uploaded in the same way. EduGeyser first has them signed by the [EduGeyser Signing Relay](https://github.com/EduGeyser/EduGeyser-Signing-Relay), because the Global Api only accepts skin data that is signed with a key from Minecraft services.

We're using MineSkin internally. MineSkin is running on accounts donated by the community. So if you want to support MineSkin and make the upload times faster, feel free to look at [this page](https://mineskin.org/account) for more info.

![Example skin upload](/img/wiki/skin_upload_example.png)
