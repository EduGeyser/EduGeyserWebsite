---
title: Commands and Permissions
description: Commands and their associated permission nodes for EduGeyser.
crowdin_sync: true
crowdin_page_id: cd92ff4f-9105-46a2-8696-8b0e2f8b9d31
---

# Commands and Permissions

EduGeyser features many built-in commands that can be used by players or server owners.

:::info

When using BungeeCord and Velocity, you will need to use a permission plugin such as [LuckPerms](https://luckperms.net/)
on the proxy server to assign permissions to players. Assigning permissions on the backend servers will not work.

:::

## Geyser commands & their permissions {/* #geyser-commands--their-permissions */}

|                Command                |            Permission           |                                                          Description                                                          |
|:-------------------------------------:|:-------------------------------:|:-----------------------------------------------------------------------------------------------------------------------------:|
|   `geyser` <br/> Geyser root command  |         `geyser.command`        |                                    The permission required to see/run any Geyser commands.                                    |
|     `geyser help` <br/> `geyser ?`    |      `geyser.command.help`      |                                            Shows help for all registered commands.                                            |
|         `geyser advancements`         |  `geyser.command.advancements`  |                                                Open the Java advancements menu.                                               |
|        `geyser connectiontest`        | `geyser.command.connectiontest` | Does not run a connection test in EduGeyser (the test pinged over RakNet, which EduGeyser does not serve). Instead, it lists the ports that need to be open. |
|             `geyser dump`             |      `geyser.command.dump`      |                                       Dumps EduGeyser debug information for bug reports.                                      |
|           `geyser gamerules`          |    `geyser.command.gamerules`   |              Opens the Java gamerules menu. Changes only apply if the player is an operator (level 2 or higher).              |
|             `geyser list`             |      `geyser.command.list`      |                                         List all players connected through EduGeyser.                                         |
|           `geyser nethernet`          |    `geyser.command.nethernet`   |               Shows NetherNet signaling status and diagnostics (console only; see [below](#geyser-nethernet)).                |
|            `geyser offhand`           |     `geyser.command.offhand`    |                                                 Puts an item in your offhand.                                                 |
|            `geyser reload`            |     `geyser.command.reload`     |                               Reloads the EduGeyser configurations. Kicks all players when used!                              |
|           `geyser settings`           |    `geyser.command.settings`    |          Opens a menu for the player's personal settings: coordinates, the cooldown indicator, and custom skulls.             |
| `geyser stop` <br/> `geyser shutdown` |      `geyser.command.stop`      |                               Shuts down EduGeyser.<br/>*This command only works on Standalone.*                              |
|          `geyser statistics`          |   `geyser.command.statistics`   |                                                 Open the Java statistics menu.                                                |
|            `geyser version`           |     `geyser.command.version`    |                       Shows the current EduGeyser version and the Java and Bedrock versions it supports.                      |
|           `geyser tooltips`           |    `geyser.command.tooltips`    |                                       Toggle showing Advanced Tooltips (F3 + H on Java)                                       |
|          `geyser extensions`          |   `geyser.command.extensions`   |              Lists all currently loaded extensions. This command is only registered if any extensions are loaded.             |
|             `geyser ping`             |      `geyser.command.ping`      |       Shows the ping between the player and EduGeyser, plus a full stack ping that includes the client's processing time.      |
|            `geyser options`           |     `geyser.command.options`    |                            Opens the "pause screen additions" dialogue, if sent by the Java server                            |
|         `geyser quickactions`         |  `geyser.command.quickactions`  |                                Opens the "quick actions" dialogue, if sent by the Java server.                                |

## The `geyser nethernet` command {/* #geyser-nethernet */}

`geyser nethernet` can only be run from the server console.

| Command                        | Description                                                                                                                                                                                                                                                                                               |
|:-------------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `geyser nethernet advertised`  | Shows the addresses that each running signaling source sends to joining players.                                                                                                                                                                                                                          |
| `geyser nethernet diagnostics` | Shows which local addresses the NetherNet UDP port is open on, and any it could not open on. In `nxs` and `hybrid` signaling modes, it also shows where NXS players connect, the connectivity checks the signaling service ran, and whether the service routes players to this server.                      |
| `geyser nethernet status`      | Shows this server's listing on the signaling service (NXS). Only available in `nxs` and `hybrid` signaling modes.                                                                                                                                                                                         |
| `geyser nethernet action`      | Fetches the signaling service's current operator link (such as a link to claim this server) and saves it to `operator-link.txt` in the `nethernet` folder. Only available in `nxs` and `hybrid` signaling modes.                                                                                         |

## Education commands {/* #education-commands */}

The `edu` commands manage join codes and the Education server list; see [Education Connection Methods](/wiki/geyser/connection-methods) for details. Their permissions are:

| Command          | Permission                     |
|:-----------------|:-------------------------------|
| `edu joincode`   | `edugeyser.command.joincode`   |
| `edu serverlist` | `edugeyser.command.serverlist` |

## Permissions for Geyser extensions {/* #extension-permissions */}

For the following, `<id>` refers to the extensions' id.

| Command                    | Permission                    | Description                                               |
|:---------------------------|:------------------------------|:----------------------------------------------------------|
| `<id> help` <br/> `<id> ?` | `geyser.command.exthelp.<id>` | Shows help for all commands registered by this extension. |

## Other Permissions {/* #other-permissions */}

Besides commands, there are other permissions that are used to guard specific EduGeyser features.

| Permission               | Description                                                                                                                                                                                                                                 |
|--------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `geyser.settings.server` | Allows players to change the difficulty and default game mode in the [game settings menu](/img/wiki/game_menu.png). (Also requires the player to have op.)                                                                                   |
| `geyser.update`          | Controls whether this player is notified on join when a Bedrock version is out that this EduGeyser version does not support. Note that the notification links to GeyserMC's download page; get EduGeyser updates from [our download page](/download) instead. |

## Permissions when using EduGeyser-Standalone/EduGeyser-ViaProxy {/* #standalone-viaproxy-permissions */}
EduGeyser-ViaProxy and EduGeyser-Standalone feature their own basic permission handler. To edit base permissions,
open the `permissions.yml` file and add or remove permissions that players should receive when joining.
See the file for more information.

You can further customize permission handling by creating a [Geyser extension](/wiki/geyser/extensions/) that makes use of Geysers API
to deal with permission checking.

## Permissions when using EduGeyser on platforms without permission handlers {/* #permissions-platforms-no-permission-handlers */}
The following affects EduGeyser-BungeeCord, EduGeyser-Velocity, and EduGeyser-Fabric.
These platforms unfortunately do not have built-in permission handlers. Because of that, you will need to grant permissions on those platforms
manually using permission handlers, such as [LuckPerms](https://luckperms.net/). EduGeyser's permission are listed above. For extension permissions, consult their documentation.

On Velocity, EduGeyser grants the player command permissions by default without requiring a permission plugin:
`geyser.command.help`, `geyser.command.advancements`, `geyser.command.offhand`, `geyser.command.settings`, `geyser.command.statistics`,
`geyser.command.tooltips`, `geyser.command.extensions`, `geyser.command.ping`, `geyser.command.options`, and `geyser.command.quickactions`.
A permission plugin can still deny them, and all other permissions must be granted explicitly.

Alternatively, you can use [LuckLink](https://github.com/onebeastchris/LuckLink), a third-party Geyser extension, to automatically register permissions using [LuckPerms](https://luckperms.net/).
- Install [LuckPerms](https://luckperms.net/) on the platform where you've installed EduGeyser (BungeeCord/Velocity/Fabric).
- To allow EduGeyser to automatically register permission defaults, install the [LuckLink](https://github.com/onebeastchris/LuckLink) Geyser extension
  by downloading the `LuckLink.jar` and adding it to EduGeyser's `extensions` folder.
- Restart the server, and permissions should be automatically registered.

## EduFloodgate commands and permissions {/* #floodgate-commands-and-permissions */}

For EduFloodgate commands, see [here](/wiki/floodgate/commands/).
