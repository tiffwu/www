---
layout: page
page_class: devices guide
stylesheet: jellyfin.css
title: Connecting to Tiff's Jellyfin media server
---

# Connecting to Tiff's Jellyfin media server

Jellyfin is like a private Netflix that runs on my computer at home. To watch on a device, you need two apps on it:
- **Tailscale** gives your device a private, secure line to my computer. Without it, nothing loads.
- A **streaming app** is where you browse and watch.

I'll send:
- a **Tailscale invite** to your email
- your **Jellyfin username** (no password to start)

## 1. Accept the Tailscale invite

1. Make a free account at [tailscale.com](https://tailscale.com).
2. Open the invite email and **accept** it, signed in with that account.

## 2. Set up each device

On each device you want to watch on:
1. Install **Tailscale** (see the table below) and open it. Sign in with the same Tailscale account you used above.
2. Turn Tailscale on. It should say **Connected**, and `t-mini` should be in its list of devices.
3. Install the **streaming app** (see the table below).
4. When the app asks for a server address, type exactly **[http://media.twu.io](http://media.twu.io)**. Keep `http`, not `https`.
5. Sign in with your Jellyfin username, and leave the password empty until you set one ([below](#set-your-jellyfin-password-optional)).

Important: Tailscale has to be on for anything to work. If nothing loads, open Tailscale and turn it on.

| Device | Tailscale app | Keeping Tailscale on | Streaming app |
|---|---|---|---|
| iPhone/iPad | <a href="https://apps.apple.com/us/app/tailscale/id1470499037"><img src="https://twu.io/icons/tailscale.png" alt="" width="64" height="64"><br>Tailscale</a> | In Tailscale's settings, turn on **VPN On Demand**. Tailscale then turns itself on whenever you need it. | <a href="https://apps.apple.com/us/app/zuno-media-player/id6759619793"><img src="https://twu.io/icons/zuno.png" alt="" width="64" height="64"><br>Zuno</a> <a href="https://apps.apple.com/us/app/streamyfin/id6593660679"><img src="https://twu.io/icons/streamyfin.png" alt="" width="64" height="64"><br>Streamyfin</a> |
| Android | <a href="https://play.google.com/store/apps/details?id=com.tailscale.ipn"><img src="https://twu.io/icons/tailscale.png" alt="" width="64" height="64"><br>Tailscale</a> | Open your phone's Settings and search for **VPN**. Tap the gear next to Tailscale and turn on **Always-on VPN**, so Tailscale stays on. Leave **Block connections without VPN** off. | <a href="https://play.google.com/store/apps/details?id=dev.jdtech.jellyfin"><img src="https://twu.io/icons/findroid.png" alt="" width="64" height="64"><br>Findroid</a> <a href="https://play.google.com/store/apps/details?id=com.fredrikburmester.streamyfin"><img src="https://twu.io/icons/streamyfin.png" alt="" width="64" height="64"><br>Streamyfin</a><br>I haven't tried these apps -- let me know which one you prefer. |
| Google TV | <a href="https://play.google.com/store/apps/details?id=com.tailscale.ipn"><img src="https://twu.io/icons/tailscale.png" alt="" width="64" height="64"><br>Tailscale</a> | | <a href="https://play.google.com/store/apps/details?id=com.github.damontecres.wholphin"><img src="https://twu.io/icons/wholphin.png" alt="" width="64" height="64"><br>Wholphin</a> |
| Apple TV | <a href="https://apps.apple.com/us/app/tailscale/id1470499037"><img src="https://twu.io/icons/tailscale.png" alt="" width="64" height="64"><br>Tailscale</a> | | <a href="https://apps.apple.com/us/app/neptune-media-player/id6756797773"><img src="https://twu.io/icons/neptune.png" alt="" width="64" height="64"><br>Neptune</a> <a href="https://apps.apple.com/us/app/zuno-media-player/id6759619793"><img src="https://twu.io/icons/zuno.png" alt="" width="64" height="64"><br>Zuno</a> |
| Mac | <a href="https://apps.apple.com/us/app/tailscale/id1475387142"><img src="https://twu.io/icons/tailscale.png" alt="" width="64" height="64"><br>Tailscale</a> | In Tailscale's settings, turn on **Launch at login**, so it starts by itself when your Mac starts. | <a href="https://apps.apple.com/us/app/plezy/id6754315964"><img src="https://twu.io/icons/plezy.png" alt="" width="64" height="64"><br>Plezy</a><br>Or go to **[http://media.twu.io](http://media.twu.io)** in your browser. |
| Windows | <a href="https://tailscale.com/download/windows"><img src="https://twu.io/icons/tailscale.png" alt="" width="64" height="64"><br>Tailscale</a> | Tailscale starts by itself when you sign in to Windows. If it's ever off, open it from the Start menu. | <a href="https://apps.microsoft.com/detail/9n5r1s1t68h7"><img src="https://twu.io/icons/plezy.png" alt="" width="64" height="64"><br>Plezy</a><br>Or go to **[http://media.twu.io](http://media.twu.io)** in your browser. |

## 3. Request a movie or show

If something isn't on the server yet, you can request it.

1. Make sure Tailscale is on.
2. Open **[http://requests.twu.io](http://requests.twu.io)** in a browser and sign in with your Jellyfin username and password.
3. Search for the title and click **Request**.

## Set your Jellyfin password (optional)

1. Make sure Tailscale is on.
2. Open **[http://media.twu.io](http://media.twu.io)** in a browser. Enter your username and leave the password empty.
3. Click your profile icon (top right), then **Profile**, then **Password**.
4. Leave "Current password" empty, enter the new password twice, and click **Save**.

I can reset your password if you forget it.

## If something doesn't work

- **Nothing loads:** Tailscale is probably off. Open Tailscale and turn it on, then quit and reopen the streaming app.
- **Playback stutters:** Tell me which title and which device.
- **Subtitle problems:** Tell me the episode and the timestamp.
- **Low video quality:** Tell me which show and I can grab a higher-quality version.

Stuck on anything else? Just text me.
