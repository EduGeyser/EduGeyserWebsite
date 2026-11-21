---
title: FloodgatePlayer
description: FloodgatePlayer is the main class for accessing bedrock player data.
crowdin_page_id: dda466f5-f41f-47f1-b7b6-2463ce1e988f
---

FloodgatePlayer is something that every player who's connect through EduFloodgate has.  
It contains information about the Bedrock client which can be useful in various situations.

You can get a FloodgatePlayer by using the `FloodgateApi#getPlayer(uuid)` method (where uuid is the unique id of the connected player)

## Education players {/* #education-players */}

EduFloodgate adds three methods for Minecraft: Education Edition players. Because these methods only exist in EduFloodgate, you need to compile against the EduFloodgate jar to use them.

| Method | Returns |
|--------|---------|
| `isEducationPlayer()` | `true` if the player is using Minecraft: Education Edition. |
| `getTenantId()` | The player's Microsoft 365 tenant ID (the organization their account belongs to), or an empty string if they are not an Education player. |
| `getAdRole()` | The account's role in its organization: `0` for a student, `1` for a teacher, or `-1` if the player is not an Education player. |

### Which values are verified {/* #which-values-are-verified */}

EduGeyser only allows an Education player to join with a token signed by Microsoft education services.

- `isEducationPlayer()` and `getTenantId()` are verified. EduGeyser reads the tenant ID from that token.
- `getAdRole()` is not verified. Because the client reports this value itself, a modified client could theoretically report a different role.
