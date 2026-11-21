---
title: Floodgate API
description: >-
  EduFloodgate provides the Floodgate API to allow servers to get information
  about the Bedrock client. It also allows plugins access to Cumulus, an API to
  send and collect form data from Bedrock players.
crowdin_page_id: a610e670-c667-4028-9d22-dfd79e299424
---

EduFloodgate provides the Floodgate API to extend what is possible and allow servers to get information about the Bedrock client. It also allows other plugins access to [Cumulus](/wiki/geyser/forms/)

This page will contain information about class FloodgateApi.  
See the sidebar for more information about other parts of the API.

### Accessing the Floodgate API {/* #accessing-the-floodgate-api */}
See [here](/wiki/geyser/getting-started-with-the-api) for how to include the Floodgate API in your project.


The Floodgate API has changed in Floodgate 2.0. The most important change is that the API methods are no longer static and instead instance-based, as shown below.

The class FloodgateApi is the base class of the API and you need to use it to access any part of the API.  
To access it, you simply type:
```java
FloodgateApi.getInstance();
```

After you got the instance, you have access to all the methods.  
Use the documentation in the API module to see (and get info about) every single method available.  
Most [API methods have a simple explanation](https://github.com/EduGeyser/EduFloodgate/tree/master/api/src/main/java/org/geysermc/floodgate/api).

:::note

To see full, detailed documentation, see the [javadocs](https://repo.opencollab.dev/javadoc/maven-snapshots/org/geysermc/floodgate/api/latest).

:::

#### We'll highlight a few to get you started quickly: {/* #well-highlight-a-few-to-get-you-started-quickly */}
`FloodgateApi#isFloodgatePlayer(UUID)`  
Used to check if the given UUID of an **online** player is a Bedrock player.

`FloodgateApi#getPlayer(UUID)`  
Used to get the FloodgatePlayer instance of an **online** player.  
Click [here](/wiki/floodgate/player/) to get more information about the FloodgatePlayer class.

**Note**: You don't need to wait until the Bedrock player is online to use the getPlayer and isFloodgatePlayer methods.  
You can even use them in the pre-login events.

`FloodgateApi#getPlayerLink()`  
Used to get the PlayerLink instance used by EduFloodgate to check for linked accounts.  
Click [here](/wiki/floodgate/linking/) to get more information about the PlayerLink class

`FloodgateApi#sendForm(UUID, Form(Builder))`  
Used to send a form to the Bedrock player with the given UUID.  
Click [here](/wiki/geyser/forms/) to get more information about Forms.

#### Education players {/* #education-players */}
EduFloodgate extends the Floodgate API with methods for Minecraft: Education Edition players. Because these methods only exist in EduFloodgate, you need to compile against the EduFloodgate jar to use them.

`FloodgateApi#createEducationPlayerId(String)`  
Creates an Education player's Java UUID from their Entra object ID (OID), using the `modern` [UUID scheme](/wiki/floodgate/education#uuid-scheme).

`FloodgateApi#createLegacyEducationPlayerId(String, String)`  
Creates an Education player's Java UUID from their tenant ID and username, using the `legacy` UUID scheme.

`FloodgatePlayer#isEducationPlayer()`, `FloodgatePlayer#getTenantId()`, `FloodgatePlayer#getAdRole()`  
Identifies Education players and retrieves their organization and role.  
See [Education players](/wiki/floodgate/player/#education-players) for details, including which of these values are verified.

### Using the API on backend servers {/* #using-the-api-on-backend-servers */}
In order to successfully use the API on backend Spigot servers when using a proxy, `send-floodgate-data` must be set to `true` in your proxy's EduFloodgate config, and the `key.pem` file must be identical between all EduFloodgate instances.
