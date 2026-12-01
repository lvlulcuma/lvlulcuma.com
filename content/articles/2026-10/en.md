---
title: "Mirai at ten: the Minecraft botnet that keeps breaking records"
date: 2026-10-26
topic: research
dek: "On 21 October 2016, hacked cameras and video recorders made Twitter, Netflix and Reddit hard to reach for hours. I read the code behind them, compared 2016 with 2026 and listed what to check at home."
# revisions:          # after publishing, add a line for each change (the page shows the latest date)
#   - date: 2026-12-02
#     note: "Fixed a typo in the table"
---

On Friday, 21 October 2016, Twitter, Amazon, Reddit, Spotify, Netflix and other big sites became hard to reach for
hours ([KrebsOnSecurity](https://krebsonsecurity.com/2016/10/hacked-cameras-dvrs-powered-todays-massive-internet-outage/)).
None of them was attacked directly. The target was Dyn, the company that answered their DNS lookups. Its servers were
flooded by up to 100,000 hacked devices, most of them security cameras and video recorders running malware called Mirai
([The Register](https://www.theregister.co.uk/2016/10/27/how_many_internet_of_st_devices_knocked_out_dyn_fewer_than_you_expect/)).

> [!ASIDE] DNS
> The internet's address book. It turns a name like twitter.com into the address of a server. When it fails, the site is
> still there, but browsers can't find it.

The strangest part came later. Researchers who went through the attack commands found that the same attacker was hitting
PlayStation's servers at the same time. Their conclusion: the real target was probably gaming, and Dyn's customers were
collateral damage ([USENIX Security 2017](https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis)).

Ten years on, I wanted to know two things: how Mirai actually got in, and what has changed since. The short answer:
<mark>the old doors are still open, and the biggest floods are more than 30 times bigger.</mark>

## A botnet built for Minecraft

Mirai was written in the summer and fall of 2016 by three young Americans, aged 20 and 21 when they pleaded guilty a year
later ([US Justice Department](https://www.justice.gov/opa/pr/justice-department-announces-charges-and-guilty-pleas-three-computer-crime-cases-involving)).
Two of them ran a company that sold protection against DDoS attacks, the floods of junk traffic that knock a site offline
([KrebsOnSecurity](https://krebsonsecurity.com/2017/12/mirai-iot-botnet-co-authors-plead-guilty/)). According to the FBI,
the plan was to knock rival Minecraft servers offline and win their business. That's why the botnet went after OVH, a
French host whose anti-DDoS service protected many Minecraft servers
([Wired](https://www.wired.com/story/mirai-botnet-minecraft-scam-brought-down-the-internet/)).

> [!ASIDE] Botnet
> Many hacked devices taking orders from one controller. Each sends a little traffic; together they bury a target. More in
> [Common attacks](/en/roadmap/topics/common-attacks/#denial-of-service).

On the evening of 20 September 2016, Mirai hit the site of the security journalist Brian Krebs with about 620 gigabits per
second, nearly double the biggest attack Akamai, which protected the site for free, had seen before
([KrebsOnSecurity](https://krebsonsecurity.com/2016/09/krebsonsecurity-hit-with-record-ddos/)). Akamai ended the free
protection ([KrebsOnSecurity](https://krebsonsecurity.com/2016/11/akamai-on-the-record-krebsonsecurity-attack/)), and the
site was offline for nearly four days.

On 30 September, a user called "Anna-senpai" posted Mirai's source code on Hackforums, a hacking forum
([KrebsOnSecurity](https://krebsonsecurity.com/2016/10/source-code-for-iot-botnet-mirai-released/)). According to
investigators, it was meant to throw off suspicion. It also handed the weapon to everyone else: the FBI told Wired the
three weren't behind the Dyn attack three weeks later, and their charges don't mention it. In September 2018 they got five
years of probation, 2,500 hours of community service and $127,000 in restitution, but no prison, after helping the FBI with
other cases ([US Attorney's Office, Alaska](https://www.justice.gov/usao-ak/pr/hackers-cooperation-fbi-leads-substantial-assistance-other-complex-cybercrime)).

## What I found in the code

The code posted in 2016 is still mirrored on GitHub. I read its scanner, the part that finds new victims. Here is how it
worked, at the level of ideas:

- **It knocked on random doors.** Each infected device picked random internet addresses and tried Telnet, an old login
  service that sends everything, passwords included, as plain text: 9 times out of 10 on port 23, once on port 2323.
- **It skipped a few neighbors.** A hard-coded list kept it away from private networks and from the address blocks of
  the US Department of Defense, the US Postal Service, General Electric and Hewlett-Packard.
- **It tried 62 logins, some far more often than others.** Every entry has a weight. The top five, root/xc3511,
  root/vizxv, root/admin, admin/admin and root/888888, make up 26% of all tries. Each device got up to 10 guesses.
- **It locked the door behind it.** Once in, it shut down the device's Telnet service (and SSH, in the versions its
  build script made) and held the port itself, so rival botnets couldn't log in the same way.
- **It lived only in memory.** A restart wiped it. But scanning was so constant that a device with the same password
  could be infected again within minutes ([KrebsOnSecurity](https://krebsonsecurity.com/2016/10/source-code-for-iot-botnet-mirai-released/)).

> [!ASIDE] The comments lie
> The logins in the code are scrambled, with a plain-text comment beside each. Two comments are wrong: "admin 1234" is
> really admin/4321, and "Administrator admin" is Administrator/meinsm. Read the code, not the comments.

The list is a catalog of lazy defaults. Eleven of the 62 repeat the username as the password (admin/admin,
support/support), two have no password at all, and twenty are only digits. The researchers who studied Mirai matched
many of the passwords to the devices that shipped with them
([USENIX Security 2017](https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis)):

<div class="tablewrap">

| Login in the code | Device the password belongs to |
|---|---|
| root / xc3511 | Chinese H.264 video recorders |
| root / vizxv | Dahua IP cameras |
| root / 888888 | Dahua video recorders |
| ubnt / ubnt | Ubiquiti AirOS routers |
| root / Zte521 | ZTE routers |
| root / realtek | Realtek routers |
| root / dreambox | Dreambox TV receivers |
| admin / 54321 | Packet8 internet phones |

</div>

It worked frighteningly well. Mirai infected 64,500 devices in its first 20 hours and peaked at about 600,000 at the end
of November 2016. On 21 September, Brazil, Colombia and Vietnam alone held 41.5% of the infections. Between September 2016
and February 2017, Mirai botnets were ordered to attack 15,194 times; the most-attacked victim was Lonestar Cell, a mobile
operator in Liberia, with 616 attacks
([USENIX Security 2017](https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis)).

> [!ASIDE] Hello in russian
> Mirai's control panel asks its operator for a "пользователь" and a "пароль" (user and password) in russian. Its
> authors were three Americans.

## Ten years later, in numbers

Mirai never went away. The largest of its heirs, Aisuru, appeared in 2024
([Censys](https://censys.com/blog/mirai-and-its-heirs-a-decade-of-structural-neglect-in-iot-security/)) and is built on
the bones of the 2016 code. Like Mirai, it has gone mostly after Minecraft servers
([KrebsOnSecurity](https://krebsonsecurity.com/2025/10/ddos-botnet-aisuru-blankets-us-isps-in-record-ddos/)).

<div class="tablewrap">

| | 2016: Mirai | 2025–2026: its heirs |
|---|---|---|
| Biggest attack | close to 1 Tbps, on OVH | 31.4 Tbps, late 2025 |
| Krebs's site | about 620 Gbps | 6.35 Tbps, May 2025 |
| Infected devices | about 600,000 at the peak | over 3 million in four botnets |
| Way in | 62 factory logins over Telnet | old firmware, factory settings, a hijacked update server, TV boxes infected before sale |
| Reach | devices open to the internet | also devices behind home routers |
| Favorite target | Minecraft servers | still Minecraft servers |

</div>

The OVH figure comes from the [SANS Internet Storm Center](https://isc.sans.edu/diary/21511). The 31.4 Tbps attack lasted
35 seconds ([Cloudflare](https://blog.cloudflare.com/ddos-threat-report-2025-q4/)) and has been tied to Aisuru and its
cousin Kimwolf ([BleepingComputer](https://www.bleepingcomputer.com/news/security/aisuru-botnet-sets-new-record-with-314-tbps-ddos-attack/)).
The rest is sourced below.

> [!ASIDE] Gbps and Tbps
> Gigabits and terabits per second; 1 Tbps is 1,000 Gbps. A 100 Gbps attack can knock most unprotected data centers
> offline ([Cloudflare](https://blog.cloudflare.com/ddos-threat-report-2026-h1/)).

**The giants became routine.** In 2016, an attack close to 1 Tbps was among the biggest ever seen. From April to June
2026, Cloudflare alone blocked 805 attacks bigger than that
([Cloudflare](https://blog.cloudflare.com/ddos-threat-report-2026-h1/)).

**The ways in multiplied.** Aisuru grew through routers, cameras and video recorders running outdated firmware or factory
settings, and in April 2025 through a hacked firmware update server of the router maker Totolink. That May, it came back
for Krebs's site with 6.35 Tbps, ten times the 2016 attack
([KrebsOnSecurity](https://krebsonsecurity.com/2025/10/ddos-botnet-aisuru-blankets-us-isps-in-record-ddos/)). Kimwolf,
its Android cousin, infected more than 2 million devices, mostly cheap unofficial Android TV boxes, many of them sold with
proxy software already installed
([KrebsOnSecurity](https://krebsonsecurity.com/2026/01/who-benefited-from-the-aisuru-and-kimwolf-botnets/)).

**The home router stopped being a wall.** Mirai could only reach devices that faced the internet. Kimwolf's operators
sent their commands through residential proxy networks into people's home networks, and infected the devices behind the
router from there ([KrebsOnSecurity](https://krebsonsecurity.com/2026/01/the-kimwolf-botnet-is-stalking-your-local-network/)).

> [!ASIDE] Residential proxy
> A service that rents out other people's home internet connections, so its customers' traffic looks like an ordinary
> household's.

**Takedowns help, but don't end it.** On 19 March 2026, the US, Canada and Germany seized the control servers of Aisuru,
KimWolf, JackSkid and Mossad. Together, the four had hijacked more than 3 million devices, mostly video recorders, webcams
and Wi-Fi routers, and Aisuru alone had issued more than 200,000 attack commands
([US Justice Department](https://www.justice.gov/usao-ak/pr/authorities-disrupt-worlds-largest-iot-ddos-botnets-responsible-record-breaking-attacks)).
On 20 May, a 23-year-old was arrested in Ottawa and charged with running KimWolf
([US Justice Department](https://www.justice.gov/usao-ak/pr/canadian-man-arrested-international-authorities-charged-administrating-kimwolf-ddos)).
Yet within four months of the takedown, Aisuru's reported infrastructure had more than doubled, according to community
data collected by [Censys](https://censys.com/blog/mirai-and-its-heirs-a-decade-of-structural-neglect-in-iot-security/).

**And the passwords didn't change.** From 21 to 27 September 2026, APNIC's honeypots, decoy devices that record every
login attempt, ranked the Telnet passwords tried from the most addresses. The top eight: admin, an empty password, 1234,
Pon521, 12345, 123456, password and Samsung
([APNIC](https://blog.apnic.net/2026/10/26/one-week-on-the-apnic-honeynet-99000-ip-addresses-and-173-million-events/)).
I checked them against Mirai's 2016 list: six of the eight are on it, and so are seven of the eight top usernames.

## The rules finally changed

The biggest change since 2016 isn't in the malware. It's in the law.

- **California, from 1 January 2020:** a connected device must have a password unique to that device, or make the user
  set a new one before first use ([SB 327](https://legiscan.com/CA/text/SB327/2017)).
- **United Kingdom, from 29 April 2024:** universal default passwords and easy-to-guess ones are banned on consumer
  connected products. Makers must also say how to report security bugs and how long the product gets security updates
  ([GOV.UK](https://www.gov.uk/guidance/regulations-consumer-connectable-product-security)).
- **European Union:** cybersecurity rules for radio devices (Wi-Fi, Bluetooth and the like) apply since August 2025
  ([European Commission](https://single-market-economy.ec.europa.eu/sectors/electrical-and-electronic-engineering-industries-eei/radio-equipment-directive-red_en)).
  Under the Cyber Resilience Act, makers have had to report actively exploited flaws since 11 September 2026, and its
  full rules apply from 11 December 2027, when they replace the radio rules
  ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting)).

These rules shape what's sold from now on. They don't change the camera that has been on a wall since 2016, and the TV
boxes Kimwolf used were unofficial products to begin with. As Censys put it in August, the pool of devices to attack keeps
growing, while the attacks haven't needed to get any smarter.

## Check your home in 15 minutes

1. **See what's connected.** Your router's admin page lists every device on your network. Track down anything you
   can't name.
2. **Change every factory password:** the router's admin page, cameras, video recorders, printers. A device that won't
   let you change its password shouldn't be reachable from the internet.
3. **Turn off what you don't use:** Telnet, remote administration from the internet, and UPnP, which lets devices open
   ports on your router by themselves.
4. **Update the firmware and check the support period.** When the updates stop, plan a replacement.
5. **Skip no-name TV boxes that promise free channels.** The FBI lists streaming boxes sold as "unlocked", devices that
   ask you to turn off Google Play Protect and apps from unofficial stores as warning signs, and suggests disconnecting
   a device you suspect ([FBI](https://www.ic3.gov/PSA/2025/PSA250605)).
6. **Don't count on a restart.** It clears Mirai-style malware from memory, but only a closed door keeps it out.

Is Telnet open on your router? Check it from a computer on your network, on your own devices only. Put your router's
address in place of 192.168.1.1:

```
# Linux or macOS
nc -vz 192.168.1.1 23

# Windows (PowerShell)
Test-NetConnection 192.168.1.1 -Port 23
```

A line ending in "succeeded!" (on Ubuntu 24.04) or `TcpTestSucceeded : True`
([Microsoft](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection)) means something answers
on Telnet's port: find the setting and turn it off. Anything else, such as "Connection refused" or `False`, means nothing
answered. Since Kimwolf, a door that only opens inside your home counts too.

Mirai didn't need a single unknown bug. It needed 62 logins anyone could look up and a service nobody had switched off.
Ten years later, laws in more and more places ban the first. The second is still up to whoever owns the device.
