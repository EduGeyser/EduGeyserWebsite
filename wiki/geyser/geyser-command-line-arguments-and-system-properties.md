---
title: EduGeyser Command Line Arguments and System Properties
description: >-
  EduGeyser offers a few command line arguments/system properties to allow you to
  configure EduGeyser without editing the config files.
crowdin_page_id: 20df42ef-b997-4185-9408-f1188333b504
---

# EduGeyser Command Line Arguments and System Properties

EduGeyser offers a few command line arguments/system properties to allow you to configure EduGeyser without editing the config files.
Additionally, you can suppress some warnings that may be printed to the console.
The properties keep the names they have in standard Geyser, so they start with `geyser` or `Geyser`.

## Configuration system properties {/* #configuration-system-properties */}

You can set EduGeyser to automatically bind to a specific address and port by using the following command line arguments.   
This is primarily aimed at server hosting providers to automatically configure servers for users.

:::note

The Geyser specific properties are prioritized over the plugin properties!

:::

- ```-DgeyserUdpPort=server``` or ```-DpluginUdpPort=server```
  - ```-1``` means UDP is not supported and will forcibly stop EduGeyser.
  - ```server``` means to match the port of the TCP server.
  - any other number means to use that specific port
  - This sets the Bedrock `port`, used as the HTTP signaling (TCP) port and the NetherNet (WebRTC, UDP) port.
    The NetherNet port follows it even if `webrtc-port` is set in the config. The HTTP signaling port follows it unless `port` in the `signaling` section is set.
  - With `server`, the Bedrock port is the Java server's port, which the Java server already uses over TCP. HTTP signaling then does not start, unless `-DgeyserSignalingPort` or `port` in the `signaling` section gives it a TCP port of its own.
    EduGeyser does not switch to external signaling by itself. Without HTTP signaling, players cannot join with the server's address or from the Education server list. Joins with a connection ID, a join code or the Xbox friends list still work.

- ```-DgeyserUdpAddress=server``` or ```-DpluginUdpAddress=server```
  - ```server``` means to match the bind address of the TCP server
  - any other string will be used as-is for the bind address.
  - This address is also used for HTTP signaling and NetherNet. NetherNet does not work on a loopback address such as `127.0.0.1`.

## NetherNet system properties {/* #nethernet-system-properties */}

EduGeyser serves Bedrock and Education players over NetherNet only. These properties override the NetherNet options in the `bedrock` section of the config.
HTTP signaling is what the config calls built-in signaling: the signaling that EduGeyser runs itself, over TCP.

- `-DgeyserSignalingMode=builtin`
  - One of: `builtin` (EduGeyser runs HTTP signaling itself), `nxs` (EduGeyser registers with an external signaling service, Warden by default), or `hybrid` (both). Overrides `mode` in the `signaling` section.
  - With `nxs`, HTTP signaling does not run, so players cannot join with the server's address or from the Education server list. The default service, Warden, does not take Education players.
    Joins with a connection ID, a join code or the Xbox friends list work in every mode.
  - EduGeyser never changes the mode by itself. If the HTTP signaling port is the Java server's port, it logs an error and does not use external signaling instead.

- `-DgeyserWebrtcPort=19133`
  - The UDP port NetherNet (WebRTC) connections use. Overrides `webrtc-port`, and takes priority over `-DgeyserUdpPort`.
  - When not set, the NetherNet port is the port from `-DgeyserUdpPort`, or else `webrtc-port` from the config, or else the Bedrock `port`.

- `-DgeyserSignalingPort=19134`
  - The TCP port HTTP signaling listens on, for both HTTP and HTTPS. Overrides `port` in the `signaling` section.
  - Use this to give signaling its own TCP port, for example when the Bedrock port is the Java server's port.
  - When not set, HTTP signaling uses `port` from the `signaling` section, or else the Bedrock port (`-DgeyserUdpPort`).

- `-DgeyserAdvertiseAddresses=203.0.113.5,198.51.100.7`
  - A comma-separated list of public addresses that EduGeyser tells players to connect to, for servers behind a NAT or in a container without a public address. Without a port, the NetherNet (WebRTC) port is used; add one (e.g. `203.0.113.5:19133`) if players reach it on a different port number. Port forwarding is not set up for you.
  - Overrides `advertise-addresses` in the `signaling` section. The addresses are used however a player joins, external signaling included.
  - Listing an address turns STUN discovery off for HTTP signaling and for joins with a connection ID, a join code or the Xbox friends list.

- `-DgeyserStunDiscovery=true`
  - `true` or `false`. Overrides `stun-discovery` in the `signaling` section: whether EduGeyser asks public STUN servers for this server's public address when no address is advertised.

- `-DgeyserStunServers=stun:stun.example.com:3478`
  - A comma-separated list of the STUN servers that STUN discovery asks instead of the default ones, each written as `stun:host` or `stun:host:port`. An empty value asks none.
  - Ignored when STUN discovery does not run.

- `-DgeyserNetherNetLogLevel=DEBUG`
  - How much NetherNet logs. One of: `OFF`, `ERROR`, `WARN`, `INFO`, `DEBUG` or `TRACE`. Takes priority over `nethernet-debug` in the `advanced` section of the config, which is the same as `DEBUG`.
  - This has no effect on BungeeCord, which writes the messages of every plugin to one shared logger.

## Disabling warnings and advanced configuration {/* #disabling-warnings-and-advanced-configuration */}
You may disable some warnings that may be printed to the console by using the following command line arguments. The values shown are the defaults used by EduGeyser, unless otherwise noted.

:::caution

Disabling EduGeyser warnings from being logged will not fix the real issue! Only disable them if you know what you are doing.

:::

- `-DGeyser.PrintSecureChatInformation=true`
  - Allows you to disable the warning about secure chat being disabled. 
  Since the warning is sent when the server sends the warning, this option does not do much anymore.
- `-DGeyser.ShowScoreboardLogs=true`
  - Allows you to disable warnings related to scoreboards, such as "Tried to update score without the existence of its requested objective".
- `-DGeyser.ShowResourcePackLengthWarning=true`
  - Allows you to disable the warning about a resource pack having too long paths. Disabling this warning will not fix the underlying issue! 
  Console players might not be able to join your server at all if you have a resource pack with paths exceeding the 80 character limit.
- `-DGeyser.PrintPingsInDebugMode=true`
  - Controls if pings are being logged in debug mode.
- `-DGeyser.UseDirectAdapters=true`
  - Allows you to disable the usage of NMS adapters. Disabling will result in a performance penalty and should only be used for debugging.
  This is Spigot-only and will not work on other platforms.
- `-DGeyser.AddTeamSuggestions=true`
  - Allows you to turn off suggestions for teams in the scoreboard command. This is enabled by default, disabling this can help with performance if there are a lot of teams defined. 
  Setting "command-suggestions" to false in the config will also disable this.
- `-DGeyser.NoPlayerListPS=true`
  - Enables a less-than-ideal workaround to resolve client crashing when chatting / typing commands on PlayStation consoles with lots of player online.
  Disabled by default, as it is not needed for most setups.
- `-DGeyser.HideProxyProtocolWarnings=false`
  - Set this to `true` to hide the startup warnings that EduGeyser prints when PROXY protocol is turned on in the `advanced` section of the config (`haproxy-protocol-whitelisted-ips`, `webrtc-proxy-protocol-relays` or `use-haproxy-protocol`).

## EduGeyser-Standalone Specific Options {/* #geyser-standalone-specific-options */}

### `--config [file]` {/* #--config-file */}
- **Alias: `-c`**
- Points to an alternative config file to use.

### `--gui` / `--nogui` {/* #--gui----nogui */}
- **Alias: `gui` / `nogui`**:
- Forces GUI or non-GUI usage, depending on context.

## Overriding specific config values {/* #overriding-specific-config-values */}
Overriding a standard config option (e.g. `debug-mode`):

`--debug-mode=true`

Overriding a nested config option (e.g. the `java` section with `address`):

`--java.address=play.example.com`
