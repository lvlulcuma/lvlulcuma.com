---
# Guide → lvlulcuma.com/en/guides/set-up-firefox-burp/
title: "Set up a Firefox testing profile for Burp"
date: 2026-12-18
category: configure   # install | quick | configure | use | harden | fix
order: 5   # position within its category
time: 15   # rough minutes to complete
platforms: [windows, macos, linux]   # windows | macos | linux
requires: [install-burp-suite]   # guides to do first (folder names); shown as "Before you start"
dek: "A separate Firefox just for testing: its traffic goes through Burp with FoxyProxy, HTTPS works with Burp's certificate, and even a lab on your own computer shows up in Burp."
visuals:
  # FoxyProxy Standard 9.10 source (options.html and its English labels): the Proxies tab's Add form.
  foxyproxy:
    kind: window
    title: "FoxyProxy · Options > Proxies > Add"
    head: ["Field", "Enter"]
    rows:
      - ["Title", "Burp"]
      - ["Type", "HTTP"]
      - ["Hostname", "127.0.0.1"]
      - ["Port", "8080"]
    caption: "127.0.0.1:8080 is where Burp listens by default. FoxyProxy's <strong>Type</strong> list also has a ready-made <strong>Burp</strong> entry that fills in the same address and port."
  # FoxyProxy 9.10 source (popup.html): the toolbar popup's choices.
  popup:
    kind: window
    title: "FoxyProxy · toolbar button"
    head: ["Choice", "What it does"]
    rows:
      - ["Disable", "Firefox connects directly, without Burp"]
      - ["Proxy by Patterns", "Only addresses you list go through a proxy"]
      - ["Burp", "Everything goes through Burp"]
    mark: 3
    caption: "Switch to <strong>Disable</strong> whenever Burp isn't running, or pages won't load."
  # PortSwigger: Installing Burp's CA certificate in Firefox (18 Dec 2026).
  cert:
    kind: route
    stages:
      - where: "With Burp running"
        steps: ["Open <code>http://burpsuite</code>", "<strong>CA Certificate</strong> downloads the file"]
      - where: "In Firefox's settings"
        steps: ["<strong>Privacy & Security > Certificates > View Certificates</strong>", "<strong>Authorities > Import</strong>, then pick the file", "Tick <strong>This certificate can identify websites</strong>"]
      - where: "Finally"
        steps: ["Restart Firefox"]
    caption: "Burp makes its own certificate for every HTTPS site you visit. Firefox accepts them once it trusts Burp's certificate authority."
  # Mozilla bug 1535581 and FoxyProxy 9.0 (Firefox 137+): localhost is only proxied when this preference is true.
  localhost:
    kind: window
    title: "about:config"
    head: ["Preference", "Value"]
    rows:
      - ["network.<wbr>proxy.<wbr>allow_<wbr>hijacking_<wbr>localhost", "…"]
    mark: 1
    states:
      - { label: "Firefox's default", value: "false", tone: stop }
      - { label: "For testing", value: "true", tone: go }
    caption: "With <code>false</code>, requests to <code>127.0.0.1</code> and <code>localhost</code> skip every proxy, so a lab on your own computer never reaches Burp."
---

Burp's own browser already sends everything through Burp. A Firefox testing profile is a second browser that does the
same, so you can be signed in to a test site as two different users at once, one in each browser. A profile is a
separate Firefox with its own settings, add-ons and logins, so none of this touches the Firefox you use every day.

> [!TIP]
> Use the testing profile only for testing: no personal accounts, no saved passwords, and don't sign in to sync.

## Make a testing profile

1. In Firefox's toolbar, click the account icon, then the **Profiles** item, then **+ New profile**. Firefox opens the
   new profile in a second window.
2. Name it "testing", then click **Done editing**.
3. No **Profiles** item? Mozilla is still rolling it out. Type `about:profiles` in the address bar instead, click
   **Create a New Profile**, then **Next**, name it "testing" and click **Finish**. Under the new profile, click
   **Launch profile in new browser**.

Do everything below in the testing window. To open it again later, click the account icon, then the name of your
current profile, and pick "testing".

## Send its traffic to Burp

FoxyProxy is a free add-on that switches Firefox between proxies with one click, so the testing profile can go
through Burp when you test and connect directly when you don't.

1. Open [FoxyProxy Standard](https://addons.mozilla.org/firefox/addon/foxyproxy-standard/) on Firefox's add-ons site
   and click **Add to Firefox**, then confirm.
2. Click FoxyProxy's toolbar button and choose **Options**. If you can't see the button, open the Extensions button
   (the puzzle piece) in the toolbar first.
3. Open the **Proxies** tab, click **Add** and fill in the form:

   <!-- pic: foxyproxy -->
4. Click **Save**.
5. Click FoxyProxy's toolbar button and choose **Burp**:

   <!-- pic: popup -->

## Trust Burp's certificate

Without this step, every HTTPS site shows a security warning, because Burp opens the connection and signs it with
its own certificate.

<!-- pic: cert -->

1. Start Burp if it isn't running, and keep FoxyProxy on **Burp**.
2. Open `http://burpsuite`. Burp's welcome page appears. Click **CA Certificate** in the top-right corner and save
   the file.
3. Open Firefox's **Settings**, go to **Privacy & Security**, scroll to **Certificates** and click **View
   Certificates**.
4. On the **Authorities** tab, click **Import**, pick the file you saved and click **Open**.
5. Tick **This certificate can identify websites** and click **OK**.
6. Restart Firefox (the testing profile).

> [!WARNING]
> Import Burp's certificate in the testing profile only. A browser that trusts it accepts every certificate Burp
> makes, so it doesn't belong in the Firefox you use for banking or email.

## Let it proxy your own computer

Practice labs usually run on your own computer, at `127.0.0.1`. Firefox never sends those requests through a proxy
unless one preference says it may.

1. Type `about:config` in the address bar and accept the warning.
2. Search for `network.proxy.allow_hijacking_localhost` and click its toggle button, so the value reads `true`:

   <!-- pic: localhost -->

The preference belongs to this profile, so your everyday Firefox keeps its default.

## Check it works

1. With Burp running and FoxyProxy on **Burp**, open any HTTPS site. It loads with no security warning.
2. In Burp, open **Proxy > HTTP history**. The site's requests are in the list.
3. If a lab runs on your computer, such as the [Web and API hacking lab](/en/lab/web-app-hacking/), open it in the
   testing profile. Its requests to `127.0.0.1` show in **HTTP history** too.

## If something goes wrong

- **`http://burpsuite` won't open, or no page loads at all.** Burp isn't running, or FoxyProxy isn't on **Burp**. If
  both are fine, check Burp's listener: in Burp's **Settings**, go to **Tools > Proxy**. Under **Proxy listeners**,
  `127.0.0.1:8080` should have **Running** ticked.
- **Every HTTPS site shows a security warning.** The certificate isn't imported in this profile, or **This
  certificate can identify websites** wasn't ticked. Each Burp installation makes its own certificate, so after
  reinstalling Burp, remove the old one and import the new one.
- **The lab loads, but its requests aren't in Burp.** `network.proxy.allow_hijacking_localhost` is still `false` in
  this profile.
- **To remove Burp's certificate later:** go back to **View Certificates > Authorities**, select **PortSwigger CA**,
  click **Delete or Distrust**, then **OK**, and restart Firefox.
