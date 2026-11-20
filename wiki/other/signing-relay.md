---
title: Signing Relay
description: >-
  The EduGeyser Signing Relay signs the skins of Education Edition players so
  that Java Edition players can see them.
---

The EduGeyser Signing Relay is a service that signs the skin data of Minecraft: Education Edition players. With it, Java Edition players see the skins of Education players, as they see the skins of Bedrock Edition players.

:::info
Server owners do not need to set up anything. EduGeyser uses the relay that the EduGeyser project runs at `https://api.edugeyser.org/sign`.
:::

## Why it exists

Skins of Bedrock players reach Java players through the skin uploading of the [Global API](/wiki/api/api.geysermc.org/global-api/). The Global API only accepts skin data that is signed by a key that Minecraft services vouch for. Education Edition logins are self-signed, so the Global API rejects the skins of Education players.

The relay signs the skin data with the key of a Minecraft multiplayer token that was issued to a real Xbox account. The Global API accepts that.

## How it works

1. An Education player joins. EduGeyser sends the client data of the player's login, which contains the skin, to the relay.
2. The relay converts the skin in the same way as the Global API and computes the hash of the result.
3. The relay signs the client data with the key of one of its Xbox accounts.
4. The relay returns the signed client data, the multiplayer token of that account and the hash.
5. EduGeyser sends the result to the Global API, in the same way as the skin of a Bedrock player.

## What server owners need to know

- Education skins are uploaded only when the server uses EduFloodgate (`auth-type: floodgate`), as for Bedrock skins.
- The server must be able to reach `https://api.edugeyser.org`. If your host blocks outgoing connections, allow that address.
- If the console shows `Education skins cannot be uploaded: This EduGeyser version can no longer upload Education skins. Update EduGeyser to fix skins.`, update EduGeyser. The relay no longer serves that version.

## Source code

The relay is open source: [EduGeyser/EduGeyser-Signing-Relay](https://github.com/EduGeyser/EduGeyser-Signing-Relay). Its README describes how the service is built and run.
