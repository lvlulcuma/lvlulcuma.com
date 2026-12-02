---
title: "Half a second too slow: retracing the xz backdoor on your own Linux"
date: 2026-09-28
topic: lab
dek: "In March 2024, a slow SSH login exposed a backdoor that had taken two years to plant. How it hid, what the project's own history shows, and six checks to run on your own Linux."
# revisions:          # after publishing, add a line for each change (the page shows the latest date)
#   - date: 2026-12-02
#     note: "Fixed a typo in the table"
---

On Friday, 29 March 2024, Andres Freund, a PostgreSQL developer at Microsoft
([TechTarget](https://www.techtarget.com/cybersecurity/news/366577602/XZ-backdoor-discovery-reveals-Linux-supply-chain-attack)),
posted a warning to oss-security, a public mailing list for security problems in open-source software
([Openwall](https://www.openwall.com/lists/oss-security/2024/03/29/4)). It started with small oddities on Debian's
unstable branch: SSH logins were using a lot of CPU, and Valgrind, a tool that checks how programs use memory, reported
errors. He timed a login with a user name that doesn't exist: 0.299 seconds before, 0.807 seconds after.

> [!ASIDE] xz and liblzma
> XZ Utils is a compression tool found on nearly every Linux system. liblzma is its library, the part other programs
> load when they need to pack or unpack data.

The extra half second came from liblzma. Its versions 5.6.0 and 5.6.1 carried a backdoor aimed at the SSH server, the
program administrators use to log in to Linux machines over the network. And Freund's report showed something stranger:
<mark>the switch that turned the backdoor on was never in the code people review. It existed only in the download.</mark>

This lab retraces it: two years of patience, where the pieces hid, what they would have done, and the checks you
can run on your own machine. Every command below was tested on Ubuntu 24.04.

## Two years of patience

XZ Utils was looked after by one volunteer, Lasse Collin. The pressure on him came in the open, on the project's
mailing list ([Russ Cox's timeline](https://research.swtch.com/xz-timeline)):

<div class="tablewrap">

| When | What happened |
|---|---|
| Oct 2021 | Jia Tan sends a first small patch |
| Apr–Jun 2022 | Two new names, Jigar Kumar and Dennis Ens, push Lasse to move faster or hand the project over |
| Jun 2022 | Lasse writes that Jia may get a bigger role and is practically a co-maintainer |
| Mar 2023 | Jia makes a release for the first time (5.4.2); Lasse's last one was in January |
| Jul 2023 | Jia switches off ifunc, a feature the backdoor later relied on, in Google's oss-fuzz tests |
| Feb–Mar 2024 | The backdoor goes into test files; releases 5.6.0 (24 Feb) and 5.6.1 (9 Mar) |
| 25–28 Mar 2024 | Hans Jansen, the name behind the 2023 ifunc patches, and Jia ask Debian and Ubuntu to ship 5.6.1 |
| 29 Mar 2024 | Freund's warning goes public |

</div>

The pressure was blunt. "Progress will not happen until there is new maintainer," Jigar Kumar wrote in June 2022. Lasse
answered that he had limited energy for the project because of long-term mental health issues, and that it was a hobby
he wasn't paid for. Three weeks later he called Jia practically a co-maintainer.

> [!ASIDE] Maintainer
> The person who decides what goes into a project and publishes its releases. In many open-source projects, that's one
> volunteer.

Nobody knows who is behind the name Jia Tan. Kaspersky's researchers call it a likely fictitious identity, and its
GitHub account was created on 26 January 2021
([Securelist](https://securelist.com/xz-backdoor-story-part-2-social-engineering/112476/)).

## What the history shows

The project's git history puts numbers on that patience. Here are the commits up to the 5.6.1 release, by author and
year. Jia Tan used four slightly different names and addresses; they count as one author here.

<div class="tablewrap">

| Year | Jia Tan | Lasse Collin | Others |
|---|---|---|---|
| 2022 | 48 | 255 | 2 |
| 2023 | 305 | 170 | 24 |
| Early 2024 | 100 | 103 | 3 |

</div>

Jia's first commit was written on 28 January 2022, the last on 9 March 2024: 453 commits in all, out of 2,330 since the
history began in 2007. In 2023, Jia wrote 305 of the year's 499 commits, 61%. Going by their subject lines, the biggest
groups are the library code (101), translations (81), the xz tool (49), tests (46) and automated builds (44). Two years
of useful, everyday work bought trust.

> [!ASIDE] How it's counted
> `git log v5.6.1`, grouped by the year each commit was written. Every address Jia Tan used contains "jiat".

The tags tell the same story. From March 2023 to March 2024, Jia tagged every release, 11 in all, two of them test
versions. They include 5.4.5 and 5.4.6, the versions Debian and CISA pointed people back to after the discovery
([Debian](https://www.debian.org/security/dsa-5649),
[Help Net Security](https://www.helpnetsecurity.com/2024/03/29/cve-2024-3094-linux-backdoor/)). Neither carries the
backdoor: Lasse's page about it names only 5.6.0 and 5.6.1 ([Tukaani](https://tukaani.org/xz-backdoor/)). Ubuntu 24.04 still ships 5.4.5.

## Where it hid

Each xz release came in two forms. There's the git repository, where developers can read every change. And there's
the tarball, which is what Linux distributions actually download and build. The attack was split between the two
([Openwall](https://www.openwall.com/lists/oss-security/2024/03/29/4)):

- **In git:** on 23 February 2024, Jia Tan added a few "test files", small compressed files meant to check how xz
  handles good and broken input. Two of them, bad-3-corrupt_lzma2.xz (484 bytes) and good-large_compressed.lzma (35,430 bytes),
  hid the backdoor's code. Freund noticed that no test in 5.6.0 even used them.
- **Only in the tarballs:** a build script, m4/build-to-host.m4, had an extra line. That line isn't in the original
  file, and the file isn't in xz's git at all.
- **During the build:** that line started a chain that pulled the hidden code out of the test files and built it into
  liblzma. Only on 64-bit x86 Linux, only with the gcc compiler and the GNU linker, and only when building a Debian
  or RPM package.

> [!ASIDE] Tarball
> A packed archive of a release, often with extra files that the build tools generate and git doesn't store. It's what
> distributions build their packages from.

Red Hat's description of the CVE says it plainly: the git version lacks the M4 macro that starts the build of the
backdoor ([Red Hat](https://access.redhat.com/security/cve/CVE-2024-3094)). A reviewer reading git saw test files and
nothing that used them.

Two small commits fit around this. On 15 February, Jia added build-to-host.m4 to the list of files git ignores. On
its face that's routine: the other files on that list are also copied in by build tools. But it meant a modified copy
would never show up as a change. And on 26 February, Jia sent a "fix" for the check that decides whether xz can use
Landlock, a Linux feature that lets a program lock itself out of files it doesn't need. In the CMake version of that
check, the test program now had a line with a single full stop. It can never compile, so the check always fails quietly
and xz is built without the sandbox. Lasse committed it two days later. On 30 March he titled his fix "CMake: Fix
sabotaged Landlock sandbox check."

## What it would have done

OpenSSH, the usual SSH server on Linux, doesn't use liblzma. But Debian, Fedora and other distributions patch it so it
can tell systemd, the program that starts services, when it's ready. They do that through a library called libsystemd,
and libsystemd loads liblzma ([Openwall](https://www.openwall.com/lists/oss-security/2024/03/29/4)). That was the way in.

Inside the SSH server, the backdoor used IFUNC to slip in early and hijack RSA_public_decrypt, a function the server
calls to check signatures. Its replacement waits for a message signed with the attacker's own Ed448 key and runs the command hidden
inside. Filippo Valsorda summed up the early analysis: "RCE, not auth bypass, and gated/unreplayable"
([Openwall](https://www.openwall.com/lists/oss-security/2024/03/30/36)). In plain words: whoever held that private key
could run commands on any affected server over SSH, and nobody else could, even with a copy of a working attempt.
The CVE got the highest possible score, 10.0 ([NVD](https://nvd.nist.gov/vuln/detail/CVE-2024-3094)).

> [!ASIDE] IFUNC
> A feature of glibc, Linux's main C library, that picks which version of a function to use as a program starts,
> for example a faster one for your processor. The backdoor took over that early moment.

Luckily, it was caught early. Only development and rolling versions, the ones that update first, had picked up 5.6.0
or 5.6.1:

<div class="tablewrap">

| System | What happened |
|---|---|
| Debian | testing, unstable and experimental only, never stable |
| Fedora | Rawhide and the Fedora 40 beta; never RHEL |
| openSUSE | Tumbleweed and MicroOS, 7–28 March 2024; never Leap or SUSE Linux Enterprise |
| Kali | 26–29 March 2024 |
| Arch | had 5.6.x, but its SSH server doesn't load liblzma |

</div>

Sources: [Debian](https://www.debian.org/security/dsa-5649),
[Red Hat](https://www.redhat.com/en/blog/urgent-security-alert-fedora-40-and-rawhide-users),
[openSUSE](https://news.opensuse.org/2024/03/29/xz-backdoor/),
[Kali](https://www.kali.org/blog/about-the-xz-backdoor/) and
[Arch](https://archlinux.org/news/the-xz-package-has-been-backdoored/). It was close. Fedora 40 was also the starting
point for CentOS Stream 10, the base of the next Red Hat Enterprise Linux, and Fedora Magazine noted that a discovery
two or three months later would have reached those builds too
([Fedora Magazine](https://fedoramagazine.org/cve-2024-3094-security-alert-f40-rawhide/)).

> [!ASIDE] Ed448
> A modern signature method. The backdoor carried only the public half of the attacker's key; without the private
> half, nobody else could open the door.

## The lab: check your own Linux

You need a Linux computer or virtual machine with git, curl and gpg, and about 20 minutes. Run it only on machines you
own or look after. Every step only reads; nothing here builds or runs the backdoored versions.

**1. Which xz do you have?**

```
xz --version
```

On Ubuntu 24.04 that prints `xz (XZ Utils) 5.4.5` and `liblzma 5.4.5`. If you see 5.6.0 or 5.6.1, update now.
Trust this line more than the package name: Debian's fix was a package called 5.6.1+really5.4.5-1, which holds the
5.4.5 code ([Debian](https://www.debian.org/security/dsa-5649)).

**2. Does your SSH server load liblzma?**

```
ldd /usr/sbin/sshd | grep -E 'libsystemd|liblzma'
```

Arch suggested the same `ldd` check in its warning. On Ubuntu 24.04 it prints nothing. That's on purpose: in a
changelog entry dated 5 April 2024, Ubuntu rebuilt its SSH server without libsystemd, and the entry says the xz backdoor taught them to
keep sshd's dependencies to a minimum. Read it yourself:

```
zcat /usr/share/doc/openssh-server/changelog.Debian.gz \
  | grep -A3 'Remove dependency on libsystemd'
```

If your system shows both libraries, it isn't infected because of it. It only means the road the backdoor needed is
there, so keep xz updated. libsystemd itself still depends on liblzma on Ubuntu 24.04; only sshd stopped using libsystemd.

**3. Time a failed login, like Freund did.** On a machine that runs an SSH server, such as a lab VM:

```
time ssh -o BatchMode=yes -o StrictHostKeyChecking=accept-new nonexistent@localhost
```

`BatchMode` stops ssh from asking for a password, and `accept-new` accepts the server's key the first time. On an
Ubuntu 24.04 test machine, the answer is `Permission denied (publickey,password).` with a `real` time between 0.15
and 0.17 seconds over several runs. Your
number depends on your machine. What matters is a sudden change against your own normal, which is exactly what Freund
noticed.

**4. Compare a tarball with git.** Take the current release, 5.8.4 from 9 September 2026:

```
git clone https://github.com/tukaani-project/xz
url=https://github.com/tukaani-project/xz/releases/download/v5.8.4
curl -LO $url/xz-5.8.4.tar.gz
curl -LO $url/xz-5.8.4.tar.gz.sig

tar -tzf xz-5.8.4.tar.gz | grep -v '/$' | sed 's|^xz-5.8.4/||' | sort > tarball.txt
git -C xz ls-tree -r --name-only v5.8.4 | sort > git.txt
wc -l tarball.txt git.txt                  # 655 and 527 files
comm -23 tarball.txt git.txt | wc -l       # 147 only in the tarball
comm -23 tarball.txt git.txt | grep build-to-host
```

The 147 files are mostly generated: the configure script, man page and program translations (100), build scripts
(25). And there's m4/build-to-host.m4. In 5.8.4 it's the genuine file, written by Bruno Haible for GNU, as its header
says. But it's exactly the kind of file a reviewer reading git never sees. The 19 files only in git are mostly settings
for automated builds.

**5. Read the signatures.**

```
gpg --verify xz-5.8.4.tar.gz.sig xz-5.8.4.tar.gz
git -C xz verify-tag v5.8.4      # RSA key 3690C240CE51B4670D30AD1C38EE757D69184620
git -C xz verify-tag v5.6.1      # RSA key 22D465F2B4C173803B20C6DE59FCF207FEA7F445
git -C xz verify-tag v5.4.5      # RSA key 22D465F2B4C173803B20C6DE59FCF207FEA7F445
```

"Can't check signature: No public key" is expected here: gpg still names the key that signed. To finish the check,
import the maintainer's key from a source you trust. The tarball and the 5.8.4 tag were signed by the same key, and the
tag's signature names Lasse Collin's address at tukaani.org. Now look at 5.6.1 and 5.4.5: both were signed with one key, the one
Jia Tan used. The backdoored releases were
properly signed; Lasse's own page says these tarballs were "created and signed by Jia Tan"
([Tukaani](https://tukaani.org/xz-backdoor/)). A signature proves who made a release, not that the release is safe.

**6. Find the footprints.** Still in the clone from step 4:

```
cd xz
git log --format='%h %ad %an  %s' --date=short -- \
  tests/files/bad-3-corrupt_lzma2.xz tests/files/good-large_compressed.lzma
git show 4323bc3e
git show a100f911 -- CMakeLists.txt | grep -n '^+\.$'
```

The first command shows the two test files' whole life: added by Jia Tan on 23 February 2024 ("Tests: Add a few test
files."), "updated" on 9 March, the day of 5.6.1, and removed by Lasse Collin on 8 April 2024 in a commit that names
the CVE. The second shows the 15 February change to the ignore list. The third finds the lone full stop, on line 28 of
its output.

## What changed after

- **xz:** Lasse released 5.6.2 on 29 May 2024 without the backdoor, and Sam James joined as a supporting maintainer
  ([Phoronix](https://www.phoronix.com/news/XZ-5.6.2-Released)). That release also dropped IFUNC, though its notes say
  that was to cut complexity, not for security. Every release since, through 5.8.4, has been tagged by Lasse.
- **systemd:** a change to stop linking liblzma into libsystemd had been merged on 5 March 2024, four days before
  5.6.1; by Russ Cox's reading, it would have defeated the attack. Since systemd 256 in June 2024, libsystemd loads
  such libraries only when they're needed
  ([Phoronix](https://www.phoronix.com/news/systemd-256-rc1)).
- **OpenSSH:** version 9.8, out on 1 July 2024, can notify systemd by itself, without libsystemd. Its release branch in
  git now also holds the generated files, such as configure, so that it matches the signed tarball exactly
  ([OpenSSH announcement](https://seclists.org/oss-sec/2024/q3/0)).
- **Arch** switched its xz package to build from git instead of the tarball the day before the disclosure
  ([Russ Cox's timeline](https://research.swtch.com/xz-timeline)).

The xz backdoor wasn't caught by an audit, a scanner or a signature check. It was caught because a login took half a
second too long and someone wanted to know why. Two habits from this lab are worth keeping: know what your SSH server
loads, and remember that what gets built is often the tarball, not the code you read on GitHub.
