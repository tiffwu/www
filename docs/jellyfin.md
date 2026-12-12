---
layout: page
page_class: devices
title: Connecting to Tiff's Jellyfin media server
---

# Connecting to Tiff's Jellyfin media server

I'll send:
- a **Tailscale invite** to your email
- your **Jellyfin username** (password left blank to start)

On every device you want to stream from, you'll need to do two things:
- Install Tailscale and log in. This allows your device to connect to the server.
- Install a streaming app to watch media. You'll log in with the server address **[http://media.twu.io](http://media.twu.io)** and your Jellyfin username and password.

## 1. Set up Tailscale

1. Make a free account at [tailscale.com](https://tailscale.com).
2. Open your Tailscale invite and **accept** it with that account. You should see `t-mini` in your Tailscale machine list.

## 2. Start streaming

On each device:
1. Install **Tailscale** (see table below). Open it, log in with the same account you used above, and connect.
2. Install the streaming app (see table below).
3. Add the server **[http://media.twu.io](http://media.twu.io)**.
4. Sign in with your Jellyfin username.

**Important: Tailscale MUST be connected on the device for anything to work!**

| Device | Tailscale | Keeping Tailscale connected | Streaming app |
|---|---|---|---|
| iPad or iPhone | [App Store](https://apps.apple.com/us/app/tailscale/id1470499037) | Turn on **VPN On Demand** in Tailscale's settings. | **[Zuno](https://apps.apple.com/us/app/zuno-media-player/id6759619793)** (offline downloads require subscription) or **[Streamyfin](https://apps.apple.com/us/app/streamyfin/id6593660679)** (free) |
| Google TV | [Google Play](https://play.google.com/store/apps/details?id=com.tailscale.ipn) | | **[Wholphin](https://play.google.com/store/apps/details?id=com.github.damontecres.wholphin)** (free) |
| Apple TV | [App Store](https://apps.apple.com/us/app/tailscale/id1470499037) | | **[Zuno](https://apps.apple.com/us/app/zuno-media-player/id6759619793)** or **[Neptune](https://apps.apple.com/us/app/neptune-media-player/id6756797773)** |
| Mac | [Mac App Store](https://apps.apple.com/us/app/tailscale/id1475387142) | Turn on **Launch at login** in Tailscale's settings. | **[Plezy](https://apps.apple.com/us/app/plezy/id6754315964)** (paid) or go to **[http://media.twu.io](http://media.twu.io)** in your browser  |

## 3. Request a movie or show

If something isn't on the server yet, you can request it in Seerr!

1. Make sure Tailscale is connected on this device.
1. Open **[http://requests.twu.io](http://requests.twu.io)** in a browser and sign in with your Jellyfin username and password.
2. Search for the title and click **Request**. For a show, pick the seasons you want.

- Requests are approved automatically. You'll get an email once the title is available.
- A title marked **Available** is already on the server.

## Set your Jellyfin password (optional)

1. Make sure Tailscale is connected on this device.
2. Open **[http://media.twu.io](http://media.twu.io)** in a browser. Enter your username and leave the password empty.
3. Click your avatar (top right) → **Profile** → **Password**.
4. Leave "Current password" empty, enter the new password twice, and click **Save**.

I can reset your password if you forget it.

## If something doesn't work

- **Loading issues:** First check that Tailscale is connected on the device. Open Tailscale and connect, then quit and reopen the streaming app.
- **Playback stutters:** Tell me which title and which device.
- **Subtitle problems:** Tell me the episode and the timestamp.
- **Low video quality:** Tell me which show and I can grab a higher-quality version.
