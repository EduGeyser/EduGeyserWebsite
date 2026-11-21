---
title: Signing Relay
description: >-
  The EduGeyser Signing Relay signs Education Edition player skins so Java
  Edition players can see them.
---

The EduGeyser Signing Relay signs skin data for Minecraft: Education Edition players, allowing Java Edition players to see Education players' skins just like Bedrock Edition skins.

:::info
Server owners do not need to set anything up. EduGeyser uses the relay hosted by the EduGeyser project at `https://api.edugeyser.org/sign`.
:::

## Why it exists

Bedrock player skins are shown to Java players through the [Global API](/wiki/api/api.geysermc.org/global-api/)'s skin uploader. However, the Global API only accepts skin data signed by a key that Minecraft services vouch for. Because Education Edition logins are self-signed, the Global API rejects Education players' skins.

The relay solves this by signing the skin data using the key from a Minecraft multiplayer token issued to a real Xbox account, which the Global API accepts.

## How it works

1. When an Education player joins, EduGeyser sends the login's client data (which includes the skin) to the relay.
2. The relay converts the skin the same way the Global API does and computes a hash of the result.
3. The relay signs the client data with the key from one of its Xbox accounts.
4. The relay returns the signed client data, that account's multiplayer token, and the hash.
5. EduGeyser submits the result to the Global API, just as it does for a Bedrock player's skin.

## What server owners need to know

- Just like Bedrock skins, Education skins are only uploaded when the server uses EduFloodgate (`auth-type: floodgate`).
- Your server must be able to reach `https://api.edugeyser.org`. If your host blocks outgoing connections, allow that address.
- If the console logs `Education skins cannot be uploaded: This EduGeyser version can no longer upload Education skins. Update EduGeyser to fix skins.`, update EduGeyser; the relay no longer supports that version.

## Source code

The relay is open source at [EduGeyser/EduGeyser-Signing-Relay](https://github.com/EduGeyser/EduGeyser-Signing-Relay). See its README for instructions on building and running the service.
