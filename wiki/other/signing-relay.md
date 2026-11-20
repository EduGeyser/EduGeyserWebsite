---
title: Signing Relay
description: >-
  The EduGeyser Signing Relay signs the skins of Education Edition players so
  that Java Edition players can see them.
---

The EduGeyser Signing Relay is a service that signs the skin data of Minecraft: Education Edition players. With it, Java Edition players see the skins of Education players, as they see the skins of Bedrock Edition players.

Source: [EduGeyser/EduGeyser-Signing-Relay](https://github.com/EduGeyser/EduGeyser-Signing-Relay)

:::info
Server owners do not need to set up anything. EduGeyser uses the relay that the EduGeyser project runs at `https://api.edugeyser.org/sign`. Running your own relay is optional.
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

## Running your own relay

:::caution
EduGeyser has no config option for the address of the relay. The address is fixed in the source code, in the constant `SIGNING_RELAY_URL` in `core/src/main/java/org/geysermc/geyser/skin/FloodgateSkinUploader.java`. To use your own relay, change that constant and build EduGeyser yourself. See the [Developer Guide](/wiki/other/developer-guide) for how to build EduGeyser.
:::

### Build

The relay is written in Rust. Install a current Rust toolchain, then run:

```bash
git clone https://github.com/EduGeyser/EduGeyser-Signing-Relay
cd EduGeyser-Signing-Relay
cargo build --release
```

The program is `target/release/edugeyser-signing-relay`.

### Accounts

The relay signs with Xbox accounts that you add to it. Each account must be a Microsoft account that has logged in to Minecraft at least once. A free account is enough. The relay uses the accounts in turn and skips accounts that cannot sign at the moment, so more accounts give more redundancy.

```bash
# Add an account. The relay prints a link and a code, and you sign in in a web browser.
./edugeyser-signing-relay add-account

# List the accounts with their index
./edugeyser-signing-relay list-accounts

# Remove the account with index 2
./edugeyser-signing-relay remove-account 2
```

The relay stores the accounts in `accounts.json`. This file holds the sign in of every account, so keep it secret. On Unix, the relay makes the file readable by its owner only.

You can run the account commands while the server is running. A running server picks up added or removed accounts when it restarts.

The server checks every 5 minutes and renews each token that expires within 15 minutes. The same check tries again to log in accounts whose login failed.

### Start the server

```bash
./edugeyser-signing-relay serve
```

The server does not start without accounts. It starts to listen after every account has finished its first login attempt.

The relay serves plain HTTP. For HTTPS, put a reverse proxy in front of it.

### Configuration

The relay reads its configuration from environment variables.

| Variable | Default | Description |
| --- | --- | --- |
| `BIND_ADDR` | `0.0.0.0:8080` | The address and port that the server listens on. |
| `ACCOUNTS_FILE` | `accounts.json` | The path of the accounts file. |
| `STATS_FILE` | `stats.json` | The path of the file that keeps the statistics. |
| `GAME_VERSION` | `1.26.52` | The game version that the relay sends to Minecraft services when it starts a session. |
| `RUST_LOG` | `edugeyser_signing_relay=info` | The log level. |

### Docker

```bash
# Build the image
docker build -t edugeyser-relay .

# The container runs as uid 10001, which must be able to write the data directory
mkdir -p data && sudo chown 10001 data

# Add accounts (interactive, needs a terminal)
docker run -it -v ./data:/data edugeyser-relay add-account

# Run the server
docker run -d -p 8080:8080 -v ./data:/data edugeyser-relay serve
```

The image keeps `accounts.json` and `stats.json` in `/data`. Mount a directory there, not single files.

## Endpoints

### `POST /sign`

Signs the client data of an Education player.

The request must have the header `EduGeyser-Relay-Version: 2`. The body is JSON:

```json
{
  "client_data": "<client data JWT of the Education player>"
}
```

The response:

```json
{
  "token": "<multiplayer token JWT>",
  "client_data": "<signed client data JWT>",
  "hash": "<hex SHA-256 hash of the converted skin>",
  "is_steve": true
}
```

Errors are JSON with an `error` text:

| Status | Meaning |
| --- | --- |
| 400 with `"code": "outdated_client"` | The request has no `EduGeyser-Relay-Version` header, or an older version. EduGeyser must be updated. |
| 400 with `"code": "unsupported_relay_version"` | The request names a version that is newer than the relay supports. |
| 400 | The request body or the skin is not valid. |
| 500 | The relay failed to convert or sign the skin. |
| 503 | No account can sign at the moment. |

### `GET /health`

Returns how many accounts can sign.

```json
{
  "healthy_accounts": 3,
  "total_accounts": 3,
  "status": "ok"
}
```

An account is healthy when it is logged in and its token is valid for at least five more minutes. `status` is `ok` when all accounts are healthy, `degraded` when some are not, and `unhealthy` when none is. The response has status 503 when no account is healthy, and 200 otherwise.

### `GET /stats`

Returns request statistics. The relay saves them to the stats file every 60 seconds.

```json
{
  "total_requests": 1042,
  "successful": 1038,
  "failed_bad_request": 3,
  "failed_outdated_client": 0,
  "failed_no_session": 1,
  "failed_internal": 0,
  "unique_skins": 87,
  "avg_response_ms": 12.45,
  "started_at": "2026-04-01T12:00:00Z"
}
```

`unique_skins` is an estimate. `failed_outdated_client` counts the requests that were rejected with the code `outdated_client`.
