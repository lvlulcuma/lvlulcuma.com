---
# Guide → lvlulcuma.com/en/guides/install-burp-suite/
title: "Install Burp Suite Community Edition"
date: 2026-12-18
category: install   # install | quick | configure | use | harden | fix
order: 14   # position within its category
time: 15   # rough minutes to complete
platforms: [windows, macos, linux]   # windows | macos | linux
requires: []   # guides to do first (folder names); shown as "Before you start"
dek: "Burp Suite's free edition on Windows, macOS or Linux: the right installer, a checked download, a first start, and Burp's own browser ready for testing."
visuals:
  # PortSwigger's latest Community release page (16 Dec 2026): the downloads and how it says to tell them apart.
  which:
    kind: cards
    layout: rows
    cards:
      - title: "Windows"
        text: "Open <strong>Settings > System > About</strong> and look at <strong>System type</strong>."
        tags: ["Windows (x64)", "Windows (ARM)"]
      - title: "macOS"
        text: "Open the Apple menu > <strong>About This Mac</strong> and look at <strong>Chip</strong> or <strong>Processor</strong>."
        tags: ["macOS (Apple silicon)", "macOS (Intel)"]
      - title: "Linux"
        text: "Run <code>uname -m</code>: <code>x86_64</code> is x64, <code>aarch64</code> or <code>arm64</code> is ARM."
        tags: ["Linux (x64)", "Linux (ARM)"]
    caption: "The release page also offers a JAR file. Skip it: it's for custom Java installations, and on Apple silicon and ARM computers Burp's own browser doesn't work with it."
  # PortSwigger's startup wizard page (18 Dec 2026): the three project options and which edition has them.
  project:
    kind: window
    title: "Burp Suite · startup"
    head: ["Project", "In Community Edition"]
    rows:
      - ["Temporary project in memory", "Yes"]
      - ["New project on disk", "Professional only"]
      - ["Open existing project", "Professional only"]
    mark: 1
    caption: "A temporary project lives in memory: everything in it is gone when you close Burp."
  # PortSwigger's Burp's browser and Proxy docs: Open browser on Proxy > Intercept, every request in Proxy > HTTP history.
  check:
    kind: route
    stages:
      - where: "In Burp"
        steps: ["<strong>Proxy > Intercept</strong>", "<strong>Open browser</strong>"]
      - where: "In Burp's browser"
        steps: ["Open <code>https://portswigger.net</code>"]
      - where: "Back in Burp"
        steps: ["<strong>Proxy > HTTP history</strong> lists the request"]
    caption: "Burp's browser is set up for Burp already, HTTPS included, so it needs no proxy settings and no certificate."
  # PortSwigger's Proxy intercept docs and the 2021.12 release notes (Intercept is off on new installations).
  intercept:
    kind: window
    title: "Proxy > Intercept"
    head: ["Setting", "What happens"]
    rows:
      - ["Intercept", "…"]
    mark: 1
    states:
      - { label: "Intercept off", value: "Requests go straight through, and Burp records them", tone: go }
      - { label: "Intercept on", value: "Each request waits until you click <strong>Forward</strong>", tone: stop }
    caption: "Pages that never finish loading usually mean Intercept is on. Click the button to switch it off."
---

Burp Suite sits between your browser and a website and shows every request and response that passes between them.
Its free Community Edition has everything you need to learn web testing: the proxy, Repeater to send requests again,
and its own browser that needs no setup. Since version 2026.4, one installer covers both editions, and you pick
Community Edition while installing. This guide was written for version 2026.12.4.

## Pick the right download

1. Open PortSwigger's [latest Community Edition release](https://portswigger.net/burp/releases/community/latest).
2. Find out which download your computer needs:

   <!-- pic: which -->
3. Click **Download** next to yours.
4. Check the file: under **Checksums**, the page lists a SHA-256 hash for each download, in the same order as the
   downloads. Work out your file's hash and compare the two. If they don't match, delete the file and download it
   again.
   <!-- guide: check-hash -->

## Install

<!-- for: windows -->
1. Open the downloaded `.exe` file. When Windows asks whether to allow the app to make changes, choose **Yes**.
2. When the installer asks which edition to install, choose **Community Edition**.
3. Go through the remaining screens with their suggested settings, and finish.
<!-- for: macos -->
1. Open the downloaded `.dmg` file and start the installer inside it.
2. When the installer asks which edition to install, choose **Community Edition**.
3. Go through the remaining screens with their suggested settings, and finish.
<!-- for: linux -->
1. Open a terminal in your Downloads folder and make the installer runnable. Replace `FILE.sh` with the file's name:
   type its first letters and press <kbd>Tab</kbd> to fill in the rest.

   ```sh
   chmod +x FILE.sh
   ```
2. Run it as your normal user, without `sudo`. Burp then installs into your home folder and runs as you, which
   Burp's browser needs: its sandbox can't start when Burp runs as root.

   ```sh
   ./FILE.sh
   ```
3. When the installer asks which edition to install, choose **Community Edition**, then go through the remaining
   screens with their suggested settings, and finish.
<!-- /for -->

## Start Burp for the first time

1. Open **Burp Suite Community Edition**, the way you open any app on your system.
2. The startup wizard asks for a project. Choose **Temporary project in memory**, then click **Next**:

   <!-- pic: project -->
3. Keep the default configuration and click **Start Burp**.

> [!NOTE]
> Community Edition starts a new temporary project every time. Anything you want to keep, such as an interesting
> request, goes in your own notes before you close Burp.

## Check it works

<!-- pic: check -->

1. In Burp, go to **Proxy > Intercept** and click **Open browser**. Burp's own browser opens.
2. In that browser, open `https://portswigger.net`. The page loads with no certificate warning.
3. Back in Burp, open **Proxy > HTTP history**. The request to `portswigger.net` is in the list. Click it to see the
   request and the response.

Burp works. To learn what to do with it, PortSwigger's
[getting-started tutorials](https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic)
cover the four moves: intercept, change, resend and set the scope. To test with a second browser too, for two
accounts at once, set up a Firefox testing profile.
<!-- guide: set-up-firefox-burp -->

## If something goes wrong

- **Pages in Burp's browser never finish loading.** **Intercept** is on, and Burp is holding each request until you
  click **Forward**. It's off on a new installation, but it's easy to switch on by accident.

  <!-- pic: intercept -->
- **Burp's browser won't open on a Mac with Apple silicon, or on an ARM computer.** Burp was started from the JAR
  file, which can't run Burp's browser on these chips. Download the installer for your system and install Burp
  with it.
- **Burp's browser won't open on Linux.** In Burp, open **Help > Health check for Burp's browser** and read what it
  reports. If Burp runs as root, the browser's sandbox can't start: install and run Burp as your normal user. Don't
  switch the sandbox off to get around it. PortSwigger warns that this puts your computer at more risk. On Ubuntu
  24.04 and later, the cause is often Ubuntu's restriction on user namespaces, which the sandbox uses. PortSwigger's
  support team gave an AppArmor profile as a fix in
  [this support thread](https://forum.portswigger.net/thread/burp-s-browser-renderer-is-not-working-how-do-i-fix-this-a1194e46).
