---
title: FloodgatePlayer
description: FloodgatePlayer is the main class for accessing bedrock player data.
crowdin_page_id: dda466f5-f41f-47f1-b7b6-2463ce1e988f
---

FloodgatePlayer is something that every player who's connect through EduFloodgate has.  
It contains information about the Bedrock client which can be useful in various situations.

You can get a FloodgatePlayer by using the `FloodgateApi#getPlayer(uuid)` method (where uuid is the unique id of the connected player)

## Education players {/* #education-players */}

EduFloodgate adds three methods for Minecraft: Education Edition players. They exist only in EduFloodgate, so compile against the EduFloodgate jar to use them.

| Method | Returns |
|--------|---------|
| `isEducationPlayer()` | `true` if the player uses Minecraft: Education Edition. |
| `getTenantId()` | The ID of the player's Microsoft 365 tenant, which is the organization the account belongs to. An empty string if the player is not an Education player. |
| `getAdRole()` | The role of the account in its organization: `0` for a student, `1` for a teacher. `-1` if the player is not an Education player. |

### Which values are verified {/* #which-values-are-verified */}

EduGeyser lets an Education player join only with a token that Microsoft education services signed.

- `isEducationPlayer()` and `getTenantId()` are verified. EduGeyser reads the tenant ID from that token.
- `getAdRole()` is not verified. The client reports this value itself, so in theory a modified client could report another role.
