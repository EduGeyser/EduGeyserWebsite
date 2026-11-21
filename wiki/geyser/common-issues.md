---
title: Common Issues
description: >-
  Common issues that people may encounter with EduGeyser and potential fixes for
  them.
crowdin_page_id: 301468c5-271b-4c31-b7a3-35fa55db0bf2
---

# Common Issues

Commonly, people may have issues with EduGeyser not showing up in their server list or run into similar issues. 
This page contains a few common issues people may encounter that you might have as well as potential fixes for them. 
If you still can't make it work, join [our Discord](https://edugeyser.org/discord) for support.

# Education Edition

### "An error occurred" immediately after connecting {/* #an-error-occurred-immediately-after-connecting */}
This usually means the server is not actually running EduGeyser. Make sure you are using the EduGeyser jar rather than standard Geyser.
Because both use the same plugin name, hosts and tools that update Geyser automatically can replace EduGeyser with standard Geyser.

### Education players have usernames like `+Mark` or `+Mark_1` {/* #education-players-have-usernames-like-mark-or-mark_1 */}
This is expected behavior. Education players receive a prefix (which you can configure in the EduFloodgate config), and EduFloodgate appends a `_N` suffix when two Education players with the same display name are online at the same time. See [Education Players](/wiki/floodgate/education).

### Regular Bedrock players can no longer connect {/* #regular-bedrock-players-can-no-longer-connect */}
EduGeyser supports Education and Bedrock clients at the same time. If Bedrock players cannot connect, make sure EduFloodgate is installed alongside EduGeyser and set up as described in the [Floodgate setup guide](/wiki/floodgate/setup/).

### Players get "Invalid Tenant ID" or are disconnected immediately {/* #players-get-invalid-tenant-id-or-are-disconnected-immediately */}
The player's Education sign-in may have expired. Have them restart Education Edition to start a fresh session.

# EduFloodgate {/* #floodgate */}
For EduFloodgate issues see: [EduFloodgate: Known Issues/Caveats](/wiki/floodgate/issues/).

# I can't connect! (Either the server doesn't show up in the friends list or I get "Unable to connect to world")
* If you don't use a reverse proxy such as TCPShield make sure that `advanced.java.use-haproxy-protocol` is set to false.
To fix "Unable to connect to world" with no console errors, see [here](/wiki/geyser/fixing-unable-to-connect-to-world/).

## If the server doesn't show up in the friends list {/* #if-the-server-doesnt-show-up-in-the-friends-list */}

EduGeyser does not announce itself on the local network, so it does not appear in the friends list as a LAN game.

- *If using Windows 10, iOS, or Android*: add the server to the Servers list in-game.
- *If using a console* (Xbox One, PS4, or Nintendo Switch): see the [console guide](/wiki/geyser/using-geyser-with-consoles/) for how to connect.
- *If you want Bedrock players to join from their Xbox friends list*: use MCXboxBroadcast. The standard extension works, though we recommend the [EduGeyser build](/wiki/other/mcxboxbroadcast). Note that Education Edition does not have an Xbox friends list.

*If the EduGeyser instance is locally hosted:* try using `localhost` or `0.0.0.0` as the IP address.
*If that doesn't work, or your EduGeyser instance is on another computer in the network*: use your **local** IPv4 address.

:::warning

See [here](/wiki/geyser/fixing-unable-to-connect-to-world/) for fixing "Unable to Connect to World" with no console errors

:::

### `java.net.BindException: Address already in use: bind` on startup. {/* #javanetbindexception-address-already-in-use-bind-on-startup */}
This means something (likely another instance of EduGeyser) is running on the port you have specified in the config. Please make sure you close all applications running on this port. If you don't recall opening anything, usually restarting your computer fixes this.

EduGeyser uses the Bedrock port over both TCP and UDP. If another program is already using the TCP side (such as a Java server on the same port), EduGeyser logs `HTTP signaling unavailable on TCP` along with the address, and players will not be able to join by address or from the Education server list. To fix this, set `port` under `bedrock.signaling` in the config to a different TCP port and open that port.

### [...]` has been compiled by a more recent version of the Java Runtime (class file version 69.0)` {/* #-has-been-compiled-by-a-more-recent-version-of-the-java-runtime */}

EduGeyser and EduFloodgate require Java 25 or newer. See this link for updating Java: https://docs.papermc.io/misc/java-install.

### Hosting provider will not immediately open up UDP. {/* #hosting-provider-will-not-immediately-open-up-udp */}

These steps only apply for the standalone version of EduGeyser.
This usually has something to do on your host's end. Most commonly, it's because they do not open up ports over the UDP protocol, which carries all Bedrock and Education player traffic, opposed to Minecraft: Java Edition using TCP.
EduGeyser also uses the Bedrock port over TCP for HTTP signaling, so the port must be open for both protocols.
One way to get around this (if you're using an online host) is to shut down your server, and when asking for a server jar, select Nukkit, or any other Bedrock edition server software (you won't actually be switching to Nukkit). Afterward, open up your FTP file manager and find the Nukkit jar. Then, replace this jar with the server software you're using. Upon starting up the server, it should open up ports over UDP whilst still allowing you to use the server jar you desire.

**PLEASE NOTE:** If your server automatically redownloads jars upon startup, such as with an autoupdate system, this workaround will not work. Please contact your host if this does not work for you as there is nothing we can do.

# Stuck on "Locating Server" with no errors

You may need to update your Java version, as EduGeyser and EduFloodgate require Java 25 or newer. You can download an update at [Adoptium.net](https://adoptium.net/).

The `mtu` option from older versions has been removed because it was only for RakNet, which EduGeyser does not serve. To inspect what happens during a connection attempt, enable `advanced.bedrock.nethernet-debug` in your EduGeyser config and run `geyser nethernet diagnostics` in the server console.

# Login Failed

***If you are using EduGeyser-Standalone:*** make sure `java.address` and `java.port` in your EduGeyser config point to your Java server. The plugin versions connect to the server they run on and do not have these settings.

### Cannot reply to EncryptionRequestPacket without profile and access token {/* #cannot-reply-to-encryptionrequestpacket-without-profile-and-access-token */}

There are two causes of this message:

*EduFloodgate issue*:

This message can occur with an EduFloodgate setup. Usually, it means that a misconfiguration occurred, or another plugin is conflicting. If you copied the EduFloodgate key from its folder to the Geyser folder on the same server, this is now unnecessary and you can safely remove the copy in the Geyser folder, restart, and try again.

*Server is in Online Mode while EduGeyser is in Offline Mode*:

If you have your configuration set up like this, put simply, it won't work. If authentication for the Java server is set to online, it is expected EduGeyser is configured the same way. The server requires a valid Minecraft: Java Edition account, and if you aren't logging into one with EduGeyser, then you will be unable to join the server. If your configuration is set up properly and you're still getting this issue, it could be that your credentials are invalid.

### Connection Refused: [INSERT IP AND/OR DOMAIN] {/* #connection-refused-insert-ip-andor-domain */}

Connection Refused usually means that a Java server could not be found on that port, or the server denied access to the connection on a network level. 
The latter can happen with anti-DDOS plugins such as TCPShield, but otherwise ensure that the server you're trying to connect to is spelled correctly in the config, is up and is port forwarded correctly.

### Floodgate Misconfiguration {/* #floodgate-misconfiguration */}
See [this page](/wiki/floodgate/setup/) for more information.

### Missing profile key. This server requires secure profiles. {/* #missing-profile-key-this-server-requires-secure-profiles */}

See [this page](/wiki/geyser/secure-chat/).

### Mojang Resetting Account Credentials {/* #mojang-resetting-account-credentials */}
This is unfortunately something we have no control over, and is most likely the case when you're running EduGeyser as a plugin on a server host or joining a friend far away from your location. If you're running EduGeyser locally, this should not happen to you, but what we recommend for servers is a plugin we make called [EduFloodgate](https://github.com/EduGeyser/EduFloodgate), which allows for Bedrock and Education clients to join your server without needing a Java Edition account. Take a look [here](/wiki/floodgate) for more information.

# "Invalid IP address!" from Bedrock
This can happen if the domain you are entering resolves to a SRV record, which Bedrock does not support. Try using the IPv4 address instead.
Additionally, this can happen when trying to specify both the ip and port in the ip tab - in which case, see [here](/img/wiki/edit_server_form.png) for how to properly connect to "test.geysermc.org:19132".

# Bedrock clients freeze when opening up commands for the first time
Disable `gameplay.command-suggestions` in your EduGeyser config. This will stop the freezing at the expense of removing command suggestions from Bedrock clients.
If you're a dedicated server admin, you can have a list of commands players should be using. This will remove any unnecessary commands from tab completion as well for Java players. 
It has other benefits too. Here's a plugin that can just do that: 
[CommandWhitelist](https://www.spigotmc.org/resources/81326/). Alternatively, use the [HideCommands](https://github.com/Redned235/HideCommands) Geyser extension to hide commands just for Bedrock players.

# Failed to load locale asset cache: Unrecognized token 'Cannot'
This or anything else related to failing to download a locale file on startup is usually caused by java trying to connect using IPv6 and Mojang only use IPv4, so start EduGeyser or the server up with this flag `-Djava.net.preferIPv4Stack=true`, EG: `java -Xms1024M -Djava.net.preferIPv4Stack=true -jar EduGeyser-Standalone.jar`

# Outdated client! Please use 1.x.x

The server is too new or EduGeyser is outdated. Make sure you're on the [latest EduGeyser](/download).

# Outdated server! I'm still on 1.x.x

Update the server or ask them to install [ViaVersion](https://viaversion.com/viaversion). You can also try [VIAaaS](https://github.com/ViaVersion/VIAaaS) (ViaVersion as a Service).

# Only for BungeeCord with EduFloodgate {/* #only-for-bungeecord-with-floodgate */}

If you use EduFloodgate ensure that it is installed on all of your Spigot backend servers as following:

1.  `Bungee: EduGeyser and EduFloodgate`
2.  `Lobby: EduFloodgate`
3.  `Server-1: EduFloodgate`
4.  `Server-2: EduFloodgate`

And so on.

- Please also make sure that you have the same `key.pem` and `config.yml` on all of your servers.

If your players can't connect from the lobby to another backend server, check console.
