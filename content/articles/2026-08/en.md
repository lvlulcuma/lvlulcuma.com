---
title: "Unlocked by a license plate: how web bugs let strangers open, start and track cars"
date: 2026-08-31
topic: api
dek: "Researchers have unlocked, started and tracked other people's cars without touching them, through the websites behind the cars. Nine cases from 2022 to 2026 show what an attacker needed, which door they used, and what owners and builders can do."
related: "lab/web-app-hacking"
# revisions:          # after publishing, add a line for each change (the page shows the latest date)
#   - date: 2026-12-02
#     note: "Fixed a typo in the table"
---

In June 2024, a small team of security researchers built a tool with two steps. Type in a Kia's license plate, wait about
30 seconds, then send the car a command: unlock, start, honk, find. It worked on Kias built after 2013, whether or not the
owner paid for Kia's connected services. The owner got no message that anything had changed
([Sam Curry and team](https://samcurry.net/hacking-kia);
[Malwarebytes](https://www.malwarebytes.com/blog/news/2024/09/millions-of-kia-vehicles-were-vulnerable-to-remote-attacks-with-just-a-license-plate-number)).

Nobody touched the car. Nobody copied a key or recorded a radio signal. Every step was an ordinary web request to a Kia
server, the same kind a browser sends when you log in to an online shop.

Kia fixed it and says it was never used against real owners. But Kia wasn't alone. Between November 2022 and August 2026,
researchers published nine cases, Kia's among them. In each, strangers could control or track other people's cars through
the web systems of carmakers and car-tech companies. Side by side, they tell a clear story: <mark>none of the nine needed
the car, its key or the owner's password. At most it took a plate number, a VIN, a name or an email. Five times, the way
in was a door built for staff.</mark>

> [!ASIDE] VIN
> A car's 17-character serial number. It's printed on the dashboard and readable through the lower left of the windshield
> ([NHTSA](https://www.nhtsa.gov/recalls)). In the US and the UK, online services can also turn a license plate into a
> VIN, and the Kia tool used one
> ([Malwarebytes](https://www.malwarebytes.com/blog/news/2024/09/millions-of-kia-vehicles-were-vulnerable-to-remote-attacks-with-just-a-license-plate-number)).

## Your car has an account

A connected car has a mobile modem inside, but it doesn't take orders from your phone directly. When you tap "unlock" in
the app, the app asks the carmaker's servers, and the servers pass the order on to the car. In Kia's case, the owners'
website sent each command through a backend API whose job was to run commands on cars
([SecurityWeek](https://www.securityweek.com/millions-of-kia-cars-were-vulnerable-to-remote-hacking-researchers/)). The
car obeys its servers.

Those servers don't only answer the owners' app. Dealers use them to link a new car to its buyer's account
([Malwarebytes](https://www.malwarebytes.com/blog/news/2024/09/millions-of-kia-vehicles-were-vulnerable-to-remote-attacks-with-just-a-license-plate-number)).
Support staff use them to look up customers and their cars
([Sam Curry and Shubham Shah](https://samcurry.net/hacking-subaru)). Engineers collect data from them to improve batteries
and software ([heise](https://heise.de/-10220700)). Each of those jobs comes with its own website or tool, and each one
can reach the same cars.

So a car is only as safe as the weakest website that can talk to its servers. The owner's app is just one of them.

> [!ASIDE] Telematics
> The connected part of a car: the modem, the servers behind it and the services they run, from remote start to crash
> alerts and stolen-car tracking.

## Nine cases, side by side

The table lists every case published from November 2022 to August 2026 where outsiders could control or locate cars
through a web system. In each, the researchers said which system had the flaw. "Staff" means a door built for the company's
own people: dealers, support agents, administrators or internal tools.

> [!ASIDE] How the cases were chosen
> The 2023 write-up behind the Spireon and Reviver rows also lists Porsche, Ford, Nissan and Kia. It doesn't say which
> system failed or how, so they aren't counted. Leaks of data alone, with no way to control or locate cars, are left out
> too.

<div class="tablewrap">

| Published | Whose cars | The door | Needed to start | What it opened |
|---|---|---|---|---|
| Nov 2022 | Hyundai, Genesis | Owners: the app's login check | the owner's email | locks, engine, horn, lights, trunk |
| Nov 2022 | Honda, Nissan, Infiniti, Acura | Owners: SiriusXM's service behind the apps | VIN | unlock, start, locate, owner's profile |
| Jan 2023 | Spireon trackers, incl. police and ambulance fleets | Staff: company-wide admin panel | nothing | about 15.5 million devices: locate, unlock, start, disable the starter |
| Jan 2023 | Reviver digital license plates | Owners: a customer account that could make itself admin | a free account | track cars, change plates, mark cars stolen |
| Sep 2024 | Kia, model years 2014–2025 | Staff: dealer portal | license plate | unlock, start, locate, camera; owner's name, phone, address |
| Dec 2024 | VW, Audi, Seat, Skoda electric cars | Staff: an internal tool's debugging page | nothing | location history of about 460,000 cars |
| Jan 2025 | Subaru in the US, Canada and Japan | Staff: employee admin portal | last name and ZIP code, email, phone or plate | unlock, start, a year of locations |
| Aug 2025 | an unnamed carmaker, 1,000+ US dealers | Staff: dealer portal | name or VIN | link any car to any app account, unlock; live location of loaner cars |
| May 2026 | Audi | Owners: add any car to your account as a guest | VIN | lock status; the owner's location after a "honk and flash" |

</div>

## What the table shows

### Nothing secret was needed

Hyundai and Genesis cars could be taken over with the owner's email address
([The Record](https://therecord.media/researchers-find-bugs-allowing-access-remote-control-of-cars/)). SiriusXM's service
took the VIN itself as proof that you were allowed to send commands
([The Register](https://www.theregister.com/2022/11/30/siriusxm_connected_cars_hacking/)). Audi's portal let any account
add any car as a guest by its VIN ([Decoder](https://decoder.cloud/2026/05/08/oh-myaudi/)).

> [!ASIDE] One supplier, many brands
> In 2022, SiriusXM said its connected services ran in more than 12 million cars in North America, from Acura and BMW
> to Subaru and Toyota ([SecurityWeek](https://www.securityweek.com/several-car-brands-exposed-hacking-flaw-sirius-xm-connected-vehicle-service/)).
> The flaw was confirmed on four of those brands.

Subaru's portal found cars by last name and ZIP code. The unnamed carmaker's lookup tool searched by first and last name
alone ([TechCrunch](https://techcrunch.com/2025/08/10/security-flaws-in-a-carmakers-web-portal-let-one-hacker-remotely-unlock-cars-from-anywhere/)).
Spireon's admin login could be skipped with SQL injection, an old trick that slips database commands into a login form.
The VW tool asked for nothing at all.

All of it is easy to find: on a windshield, a registration card, a business card or a public profile. A strong password
protects an account. It can't protect a car from a server that never asks for it.

### The staff door is the wide one

Five of the nine went through it, including four of the five published since 2024. At Subaru, the researchers started
with the owners' app and found it well secured. The flaw was in the admin portal for Subaru's own staff. There, a
password reset didn't check the reset code, and the second login step ran only in the browser
([Sam Curry and Shubham Shah](https://samcurry.net/hacking-subaru)). At Kia, the team also started with the owners'
website and app. They got in through the dealer portal, where a crafted request was enough to register as a dealer.

Staff tools are powerful by design. A dealer has to be able to link any car to any buyer. A support agent has to be able
to find any customer. Writing about Subaru's portal, Sam Curry noted that the whole system "relies on trust". Subaru told
Wired that its employees can still use the system to track customers' cars
([Kelley Blue Book](https://www.kbb.com/car-news/security-researchers-we-could-remotely-start-track-subarus)).

So one bug in such a tool hands an outsider everyone's access at once. The VW Group case exposed about 800,000 electric
cars, with precise locations for some 460,000
([Engadget](https://www.engadget.com/transportation/evs/huge-volkswagen-data-leak-exposed-the-locations-of-460000-ev-drivers-194000006.html)).
The unnamed carmaker's portal served more than 1,000 dealerships
([Eaton Zveare](https://eaton-works.com/2025/10/13/def-con-33/)).

> [!ASIDE] Leaks of data alone
> They lean the same way. The same 2023 write-up reached BMW and Rolls-Royce through their employee login. It reached
> Mercedes-Benz through internal tools and Ferrari through its back office
> ([Sam Curry and team](https://samcurry.net/web-hackers-vs-the-auto-industry)). Tata Motors left keys to its cloud
> storage in the code of its spare-parts shop ([Eaton Zveare](https://eaton-works.com/2025/10/28/tata-motors-hack/)).

### The owners weren't told

In the Subaru test, the researchers added themselves as a user of a friend's car and unlocked it. She got no
notification, text or email. At Kia, nothing told the owner that the car had been accessed or that someone had changed
who controls it.

## How fast they fixed it

Once told, most companies moved fast, but not all of them:

- **Within a day:** SiriusXM ([The Register](https://www.theregister.com/2022/11/30/siriusxm_connected_cars_hacking/)),
  Reviver, Subaru (about 16 hours after the report) and Cariad, VW Group's software company. Cariad closed the hole within
  hours ([futurezone](https://futurezone.at/digital-life/datenleck-bei-vw-bewegungprofile-kundendaten-volkswagen-e-auto-oesterreich/402992558)).
- **About a week:** Spireon
  ([The Record](https://therecord.media/ferrari-bmw-rolls-royce-porsche-and-more-fix-vulnerabilities-giving-car-takeover-capabilities/))
  and the unnamed carmaker, in February 2025.
- **Before publication:** Hyundai was told about the bug roughly two months before it went public
  ([The Daily Swig](https://portswigger.net/daily-swig/critical-vulnerability-allowed-attackers-to-remotely-unlock-control-hyundai-genesis-vehicles)).
- **64 days:** Kia. The researchers reported on 11 June 2024, sent four reminders, and heard on 14 August that the
  problem had been fixed.
- **Partly:** Audi. When the researcher published in May 2026, guests could no longer see the owner's pending
  requests, the ones that carried the location. Adding any car by its VIN and seeing its SIM card numbers were still
  under evaluation, and the researcher's follow-ups had gone unanswered.

Kia, Subaru, SiriusXM, Cariad and the unnamed carmaker all said they found no sign that anyone else had used the hole.
Every case here was found by people who reported it and waited. The table can't show the cases found by people who didn't.

## Check your own car

Most of the fixing is the carmakers' job. Every bug in the table lived on their servers, so every fix happened there, and
owners had nothing to install. A few things are still in your hands:

1. **See who can use your car.** Open the app and find the list of users, drivers or shared access. Remove anyone you
   don't know, and look again now and then: the Subaru test showed that a new user can appear without a message.
2. **Selling? Unlink the car, then reset it.** Remove the car from your account in the app. Deleting the app alone doesn't
   remove your access ([Which?](https://www.which.co.uk/news/2020/06/high-numbers-of-used-cars-sold-could-contain-previous-owners-personal-data/)).
   Then use the car's factory reset and cancel or transfer connected subscriptions, since a reset alone may not end them
   ([FTC](https://consumer.ftc.gov/blog/2018/08/selling-your-car-clear-your-personal-data-first)).
3. **Buying used? Make sure the last owner is gone.** In 2020, a driver told KrebsOnSecurity about a leased Ford he had
   returned four years earlier. His old login still showed the car's location and could start, lock and unlock it. Ford
   said dealers are supposed to reset used cars, which cuts off earlier accounts
   ([KrebsOnSecurity](https://krebsonsecurity.com/2020/02/when-your-used-car-is-a-little-too-mobile/)). Ask the seller
   to confirm it, then set up your own account.
4. **Don't count on skipping the subscription.** The Kia attack worked whether or not the car had an active Kia Connect
   plan. The modem is there either way.
5. **Ask what they keep.** Subaru's portal held a year of location history, accurate to within 5 meters. In the EU, the
   GDPR's right of access lets you ask a carmaker for a copy of the personal data it holds about you
   ([EDPB](https://www.edpb.europa.eu/system/files/2025-09/right-of-access-guidelines-summary_en.pdf)).

## If you build APIs

None of these bugs is special to cars. They're the same mistakes the OWASP API Security Top 10 (2023 edition) lists for
any API ([OWASP](https://owasp.org/www-project-api-security/)):

<div class="tablewrap">

| Risk | The mistake | Where it happened |
|---|---|---|
| API1 | An ID treated as proof of ownership (Broken Object Level Authorization) | SiriusXM, Audi |
| API2 | An email check that can be fooled (Broken Authentication) | Hyundai, Genesis |
| API2 | A password reset that skips the reset code, and a login step that runs only in the browser (Broken Authentication) | Subaru |
| API3 | Users who can set their own role (Broken Object Property Level Authorization) | Reviver |
| API5 | Staff functions open to anyone who signs up (Broken Function Level Authorization) | Kia, the unnamed carmaker |
| API8 | A debugging page left open to the internet (Security Misconfiguration) | VW Group |

</div>

The API1 mistake has its own page here: [IDOR, when changing an ID shows someone else's data](/en/cwe/639/). Five lessons
stand out:

- **A staff portal is an internet product.** Give it the same server-side checks as the customer API. Give each account
  only what its job needs: a dealer sees its own customers, not the whole country. Eaton Zveare called features
  that let admins act as other users "security nightmares waiting to happen"
  ([TechCrunch](https://techcrunch.com/2025/08/10/security-flaws-in-a-carmakers-web-portal-let-one-hacker-remotely-unlock-cars-from-anywhere/)).
- **Check on the server, every time.** A second login step that runs only in the browser can simply be removed from it.
- **Make the owner the alarm.** Send a message whenever a user is added, ownership changes or a remote command runs. In
  the Subaru and Kia cases, that message would have been the only warning.
- **Know every host you run.** The VW Group's data was found through a search for the company's subdomains. It led to
  a memory dump anyone could reach ([heise](https://heise.de/-10246010)), with cloud keys inside in plain text
  ([CSO](https://www.csoonline.com/article/3631055/volkswagen-massive-data-leak-caused-by-a-failure-to-secure-aws-credentials.html)).
- **Keep keys out of anything you ship.** Ferrari's back office had credentials in its JavaScript. Tata Motors' shop
  had cloud keys in its page code, used only to download a 4 KB file of tax codes. A key a browser can read is a key
  anyone can read.

> [!ASIDE] The rules caught up
> Since July 2024, a new car can only be sold in the EU if its maker runs an approved cybersecurity management system
> ([INCIBE](https://incibe.es/en/incibe-cert/segmentados/segmentados-desarrollo)). The rule's list of threats starts with
> the back-end servers, and its first example is staff abusing their access
> ([UN Regulation No. 155](https://eur-lex.europa.eu/eli/reg/2025/5/oj/eng/pdf)).

To practice on the same kinds of bugs without touching anyone's car, try OWASP's crAPI. It's a made-up web service for
car owners, vulnerable on purpose, and it runs on your own computer in the
[Web and API hacking lab](/en/lab/web-app-hacking/#add-crapi-optional).

Your car's key is still in your pocket. Its other keys live on servers you'll never see, behind portals for dealers,
support agents and engineers. The safest cars are the ones whose makers guard that staff door as carefully as the front
one.
