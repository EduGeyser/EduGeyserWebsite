---
title: Fixing 'Unable to Connect to World'
description: Common issues and solutions for the 'Unable to Connect to World' error.
crowdin_page_id: e55f0045-e209-470e-8b24-222418e46756
---

## Fixing 'Unable to Connect to World' errors {/* #fixing-unable-to-connect-to-world-errors */}
This is by far the most common error people get when attempting to set up EduGeyser. Here's some steps on how to solve it.
Usually, this error is caused by improper configuration of EduGeyser, or issues with your network.

:::warning
If you are using a Minecraft server hosting provider (e.g. Aternos, or Apex Hosting), you should refer to the hosting provider setup instructions on 
the [setup](/wiki/geyser/setup) page. Following these will most likely resolve the issue!
:::

If you are not using a Minecraft server hosting provider, carry on.

:::info
EduGeyser cannot test on its own whether players can reach your server. Run `geyser connectiontest` in your server console to see which ports need to be open and forwarded.
:::

### Java Edition players can't connect! {/* #java-edition-players-cant-connect */}

This **should not be** an EduGeyser problem. EduGeyser does not modify server behavior. EduFloodgate does modify the login structure, but only for Bedrock players. 
Contact your hosting provider or look elsewhere for fixing this connection issue.

### Connecting fails after updating EduGeyser {/* #connecting-fails-after-updating-geyser */}

If this occurred after updating a plugin version of EduGeyser, ensure that you shut off your server, swapped the EduGeyser jar, and then started up your server. 
Incase you reset your configuration file, check out the [setup guide](/wiki/geyser/setup/) again.

Also make sure the jar is still EduGeyser. Because both use the same plugin name, hosts and tools that update Geyser automatically can replace EduGeyser with standard Geyser.

### There are errors in my console! {/* #there-are-errors-in-my-console */}

Please read through the [common issues page](/wiki/geyser/common-issues/). If there is another error not documented there, join us on our [Discord](https://edugeyser.org/discord).

### Try restarting the server and game {/* #try-restarting-the-server-and-game */}

Especially on mobile devices, sometimes just restarting Minecraft fixes the issue.

### Is it the server or the client? {/* #is-it-the-server-or-the-client */}

Run your Java server IP here: https://mcsrvstat.us/. It's a great way of determining if the server is reachable in the first place. 
Do not rely on a status checker for the Bedrock address. Any checker that pings Bedrock servers over RakNet will report an EduGeyser server as offline, because EduGeyser serves NetherNet only.
To test the TCP side of your Bedrock port instead, open `http://<your server IP>:19132` in a web browser from another network. Seeing an error page such as "404 Not Found" means signaling is reachable, while a timeout means it is not. Keep in mind that this does not check UDP.
Additionally, check if you can see a connection attempt in the server console. If you can't, it's likely a network issue.

For console players specifically: If only they can't join, while other Bedrock players can, it is likely an issue with their console connecting method.

# General troubleshooting steps

### Ensure you're connecting on the right IP and Port {/* #ensure-youre-connecting-on-the-right-ip-and-port */}

You should be connecting with the Java server IP and the Bedrock port (set in the Geyser config). If you port forwarded 19132, for example, you should specify port 19132 when connecting from Bedrock.

Education Edition players do not enter an IP address; they join with a connection ID, a join code, or the Education server list (see [Connection Methods](/wiki/geyser/connection-methods)).

### I'm using a hosting provider or VPS! {/* #im-using-a-hosting-provider-or-vps */}

Please select your hosting provider in the [setup guide](/wiki/geyser/setup/) to see if there are extra configuration steps required for your hosting or server provider.
Some VPS/KVM providers may require further setup, such as OVH, SoYouStart, and Oracle Cloud. Please read this [note](/wiki/geyser/port-forwarding#issues-with-specific-vpskvm-providers) for more information.

### Issues using Docker or Pterodactyl {/* #issues-using-docker-or-pterodactyl */}
Make sure you assign the port to pterodactyl, and on docker, to the docker compose file. See our [port-forwarding](/wiki/geyser/port-forwarding#using-docker-or-pterodactyl) page for fixes.

## Port forwarding issues {/* #port-forwarding-issues */}

Your server does need to be port forwarded to allow connections from outside the local network. See [our port-forwarding guide](/wiki/geyser/port-forwarding/) for more information.

### Forwarding only TCP or only UDP {/* #using-tcp-in-dns-optionsport-forwarding-instead-of-udp */}

Minecraft: Java Edition uses TCP for connections, whereas EduGeyser uses the Bedrock Edition port over both TCP and UDP: players find the server over TCP (signaling) and play on it over UDP.
Forward your Bedrock Edition port for `TCP/UDP` (both protocols). If you forward only TCP, no player can join. If you forward only UDP, players cannot join using the server's address or through the Education server list.

### Bedrock port is less than 10000 {/* #bedrock-port-is-less-than-10000 */}

Historically, having a Bedrock port that is a lower number will cause issues. Setting it to 10000 or above seems safe.

### Bedrock players can connect *after* hitting the server on a TCP port (e.g. on Java or a website on the same server), OR only people who also play on Java Edition can join from EduGeyser {/* #bedrock-players-can-connect-after-hitting-the-server-on-a-tcp-port-eg-on-java-or-a-website-on-the-same-server-or-only-people-who-also-play-on-java-edition-can-join-from-geyser */}

This is likely a firewall issue on your server. Try the following workaround:
Attempt to connect to the Bedrock IP and port through a web browser - for example, `http://<your server IP>:19132`. It will only show an error page, but then try connecting through Bedrock, and it should work.

Specific host fixes for OVH/SoYouStart can be found [here](/wiki/geyser/port-forwarding#issues-with-specific-vpskvm-providers).

### Changing the `bedrock` `address` in the Geyser config. {/* #changing-the-bedrock-address-in-the-geyser-config */}

Except for a few specific hosting providers, you generally do not need to change this part of the Geyser config. 
However, in rare instances, it does fix issues - for example, when Windows has multiple network adapters (check by running `ipconfig` in cmd), 
it can help to set the `address` to the local IP of the adapter you want to use.

## Using a hosting provider or other location {/* #using-a-hosting-provider-or-other-location */}

### Pterodactyl {/* #pterodactyl */}

If you get this error while using the Pterodactyl Panel, try editing the Geyser config and changing the port to something besides `19132` (e.g. `25566`).

## Hosting EduGeyser on another computer on the same network {/* #hosting-geyser-on-another-computer-on-the-same-network */}

### Can only connect from the same computer and not anywhere else {/* #can-only-connect-from-the-same-computer-and-not-anywhere-else */}

Your firewall is likely in the way. Try adding an exception to Java, or disable the firewall for testing purposes.

## As a last resort for troubleshooting... {/* #as-a-last-resort-for-troubleshooting */}

Minecraft offers a vanilla Bedrock server [here](https://www.minecraft.net/download/server/bedrock). Downloading, running, and attempting to connect to it may help isolate if the issue is on EduGeyser's end, or your computer/network's end.
