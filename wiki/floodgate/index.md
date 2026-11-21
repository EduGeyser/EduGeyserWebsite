---
title: Overview
permalink: /floodgate/
description: >-
  EduFloodgate is a hybrid mode plugin that allows Minecraft: Education Edition
  and Minecraft: Bedrock Edition players to join Minecraft: Java Edition servers
  without needing a Minecraft: Java Edition account.
crowdin_page_id: 8305f35d-f481-4fd7-92cb-0f8203151788
---

# Overview

EduFloodgate is a fork of Floodgate, a hybrid-mode server plugin. It replaces standard Floodgate and is installed and configured the same way. It provides these features:
- Ability for clients to join Minecraft: Java Edition servers with Minecraft: Education Edition or Minecraft: Bedrock Edition accounts without needing a paid Minecraft: Java Edition account.
- A separate username prefix and a configurable UUID scheme for [Education players](/wiki/floodgate/education).
- A [whitelist command](/wiki/floodgate/features#whitelist-command) that works for both Education and Bedrock players.
- Ability to [see Bedrock player skins on Java edition](/wiki/floodgate/features#what-is-skin-uploading).
- Ability for plugins to [send Bedrock forms](/wiki/geyser/forms/).
- Ability to query players through the [Global Api](/wiki/api/api.geysermc.org/global-api/), 
- Allowing Bedrock players to link to a Java account using [Global Linking](/wiki/floodgate/linking#what-is-global-linking), or Local Linking.

This is something you install in addition to EduGeyser. Unlike EduGeyser, EduFloodgate can only be installed as a plugin on Spigot (including Paper and forks), BungeeCord, and Velocity, and can only be utilized on servers that have it installed. On Fabric and NeoForge servers, use EduFloodgate Modded instead; both are available on the [download page](/download/?project=floodgate). EduFloodgate requires Java 25 or newer.
