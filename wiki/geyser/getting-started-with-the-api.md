---
title: Getting Started with the API
description: A primer on how to use the Geyser and Floodgate APIs.
crowdin_page_id: 688d71d9-4619-4d95-a498-fdcf443bc267
---

EduGeyser and EduFloodgate provide the Geyser API and the Floodgate API under the same package and class names as the upstream projects. They do not publish API artifacts of their own. Compile against the artifacts of upstream Geyser and Floodgate, as this page shows. The result runs on EduGeyser and EduFloodgate.

To start, add the Open Collaboration repository to your project:

**Maven**
```xml
<repository>
    <id>opencollab-snapshot</id>
    <url>https://repo.opencollab.dev/main/</url>
</repository>
```
The "main" repository contains both release and snapshot versions.

**Gradle**
```groovy
repositories {
    maven {
        url = uri("https://repo.opencollab.dev/main/")
    }
}
```

## Using Geyser {/* #using-geyser */}

Add Geyser's API codebase as a dependency:

**Maven**
```xml
<dependency>
    <groupId>org.geysermc.geyser</groupId>
    <artifactId>api</artifactId>
    <version>2.11.2-SNAPSHOT</version>
    <scope>provided</scope>
</dependency>
```

**Gradle**
```groovy
dependencies {
    compileOnly('org.geysermc.geyser:api:2.11.2-SNAPSHOT')
}
```

EduGeyser 2.28.0 provides Geyser API version 2.12.1. Compile against `2.12.1-SNAPSHOT` or an older version.

To get a Geyser player, or check if a player is from Bedrock:

```java
GeyserConnection connection = GeyserApi.api().connectionByUuid(uuid);
```

`connection` can be null if such a player does not exist on Geyser.

`GeyserApi.api()` may be null until after the Geyser plugin enables.

For more information on the Geyser API, see [here](/wiki/geyser/api/). That page also describes the one addition that EduGeyser makes to the API.

## Using Floodgate {/* #using-floodgate */}
This page has a very simple primer for the Floodgate API. For a full breakdown, see [here](/wiki/floodgate/api/).

Add Floodgate's API as a dependency:

**Maven**
```xml
<dependency>
    <groupId>org.geysermc.floodgate</groupId>
    <artifactId>api</artifactId>
    <version>2.2.5-SNAPSHOT</version>
    <scope>provided</scope>
</dependency>
```

**Gradle**
```groovy
dependencies {
    compileOnly('org.geysermc.floodgate:api:2.2.5-SNAPSHOT')
}
```

Get the Floodgate API using:
```java
FloodgateApi api = FloodgateApi.getInstance();
api.isFloodgatePlayer(uuid);
```

For more information on the Floodgate API, see [here](/wiki/floodgate/api/).
