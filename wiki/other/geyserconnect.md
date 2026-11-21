---
title: GeyserConnect
description: >-
  GeyserConnect is a extension for Geyser that allows you to join multiple
  servers using a single Geyser proxy.
crowdin_page_id: 2cb4e25c-82d5-48a2-b0b5-92239e82e845
---

GeyserConnect is a extension for Geyser that allows you to join multiple servers using a single GeyserMC proxy.

:::note
GeyserConnect is a GeyserMC project built for Geyser. Because EduGeyser keeps Geyser's API, it loads extensions made for Geyser, but it has not been verified whether every feature of GeyserConnect works with EduGeyser.
:::

## Setup {/* #setup */}
(For GeyserConnect to work, you need an open port on both TCP and UDP; the default is `19132`.)
1. Download the latest EduGeyser build from the [downloads page](/download)
2. Download the latest build from [here](https://geysermc.org/download/?project=other-projects&geyserconnect=expanded)
3. Extract the downloaded ZIP file, and put the extracted JAR file into the `extensions` folder in your EduGeyser standalone installation.
4. Start EduGeyser standalone as you do with a normal EduGeyser install. EG: `java -Xms1024M -jar EduGeyser-Standalone.jar` (More info on [Creating a Startup Script](/wiki/geyser/creating-a-startup-script/))
5. Shutdown the standalone EduGeyser instance, and make you're desired changes to the GeyserConnect configuration in `GeyserConnect` in the `extensions` folder.
6. Connect to it to make sure its all working.

## DNS {/* #dns */}
There are [DNS](https://github.com/GeyserMC/GeyserConnect/tree/master/bind9) (using bind9) configs in the repo if you would like to use them.

## Config {/* #config */}
See [here](https://github.com/GeyserMC/GeyserConnect/blob/master/src/main/resources/config.yml).
