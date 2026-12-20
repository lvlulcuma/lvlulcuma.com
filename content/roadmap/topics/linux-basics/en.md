---
# Roadmap topic. Its title and summary show on every job page that lists "linux-basics" in learn.yml.
# The text under the dashes is the topic's own page: lvlulcuma.com/en/roadmap/topics/linux-basics/
# How these pages are written: docs/claude/roadmap-topic.md
title: "Linux basics"
summary: "The file system, users and permissions, processes and services, package managers, where logs live (/var/log), and everyday shell commands like ls, cd, grep, cat, tail, ps and ssh."
date: 2026-11-15
revisions:
  - date: 2026-12-19
    note: "Shorter and easier to read: 15 minutes instead of 32."
sources:
  - name: "Canonical: Canonical releases Ubuntu 26.04 LTS Resolute Raccoon"
    url: "https://canonical.com/blog/canonical-releases-ubuntu-26-04-lts-resolute-raccoon"
  - name: "Ubuntu 26.04 LTS release notes"
    url: "https://documentation.ubuntu.com/release-notes/26.04/"
  - name: "Debian: Debian 13 \"trixie\" released, August 9, 2025"
    url: "https://www.debian.org/News/2025/20250809.en.html"
  - name: "Kali Docs: Kali's relationship with Debian"
    url: "https://www.kali.org/docs/policy/kali-linux-relationship-with-debian/"
  - name: "Ubuntu project docs: Package format"
    url: "https://documentation.ubuntu.com/project/how-ubuntu-is-made/concepts/package-format/"
  - name: "Linux Foundation: Filesystem Hierarchy Standard 3.0, 2015"
    url: "https://refspecs.linuxfoundation.org/FHS_3.0/fhs/index.html"
  - name: "systemd: file-hierarchy(7)"
    url: "https://www.freedesktop.org/software/systemd/man/255/file-hierarchy.html"
  - name: "Debian 13 release notes: Issues to be aware of for trixie"
    url: "https://www.debian.org/releases/stable/release-notes/issues"
  - name: "Debian 12 release notes: Issues to be aware of for bookworm"
    url: "https://www.debian.org/releases/bookworm/amd64/release-notes/ch-information.en.html"
  - name: "Debian 11 release notes (yescrypt by default)"
    url: "https://www.debian.org/releases/bullseye/amd64/release-notes"
  - name: "Microsoft Learn: Adjust case sensitivity (WSL)"
    url: "https://learn.microsoft.com/windows/wsl/case-sensitivity"
  - name: "Linux man-pages: passwd(5)"
    url: "https://man7.org/linux/man-pages/man5/passwd.5.html"
  - name: "Linux man-pages: shadow(5)"
    url: "https://man7.org/linux/man-pages/man5/shadow.5.html"
  - name: "Debian manpages: crypt(5), libxcrypt"
    url: "https://manpages.debian.org/trixie/libcrypt-dev/crypt.5.en.html"
  - name: "Ubuntu manpages: login.defs(5)"
    url: "https://manpages.ubuntu.com/manpages/stonking/man5/login.defs.5.html"
  - name: "Ubuntu Server docs: User management"
    url: "https://documentation.ubuntu.com/server/how-to/security/user-management"
  - name: "Ubuntu Community Help: RootSudo"
    url: "https://help.ubuntu.com/community/RootSudo"
  - name: "Red Hat: Managing sudo access (RHEL 10)"
    url: "https://docs.redhat.com/en/documentation/Red_Hat_Enterprise_Linux/10/html/security_hardening/managing-sudo-access"
  - name: "Ubuntu Discourse: Ubuntu 25.10 (Questing Quokka) release notes"
    url: "https://discourse.ubuntu.com/t/questing-quokka-release-notes/59220"
  - name: "Trifecta Tech Foundation: Memory-safe sudo to become the default in Ubuntu, May 2025"
    url: "https://trifectatech.org/blog/memory-safe-sudo-to-become-the-default-in-ubuntu"
  - name: "GNU Coreutils manual: Mode structure"
    url: "https://www.gnu.org/s/coreutils/manual/html_node/Mode-Structure.html"
  - name: "GNU Coreutils manual: What information is listed (ls)"
    url: "https://gnu.org/software/coreutils/manual/html_node/What-information-is-listed.html"
  - name: "Arch manual pages: chmod(1)"
    url: "https://man.archlinux.org/man/chmod.1.txt"
  - name: "procps-ng: ps(1)"
    url: "https://man.archlinux.org/man/core/procps-ng/ps.1.en"
  - name: "Linux man-pages: signal(7)"
    url: "https://www.man7.org/linux/man-pages/man7/signal.7.html"
  - name: "Linux man-pages: proc_pid_exe(5)"
    url: "https://man7.org/linux/man-pages/man5/proc_pid_exe.5.html"
  - name: "SUSE: What is a kernel thread?"
    url: "https://www.suse.com/blog/what-is-a-kernel-thread/"
  - name: "Elastic Security: Executable Masquerading as Kernel Process (detection rule)"
    url: "https://www.elastic.co/guide/en/security/current/executable-masquerading-as-kernel-process.html"
  - name: "Linux man-pages: systemd.unit(5)"
    url: "https://man7.org/linux/man-pages/man5/systemd.unit.5.html"
  - name: "systemd: systemd.exec(5)"
    url: "https://www.freedesktop.org/software/systemd/man/253/systemd.exec.html"
  - name: "systemd: systemd.service(5)"
    url: "https://www.freedesktop.org/software/systemd/man/systemd.service.html"
  - name: "Microsoft Learn: Use systemd to manage Linux services with WSL"
    url: "https://learn.microsoft.com/windows/wsl/systemd"
  - name: "Debian manpages: crontab(5)"
    url: "https://manpages.debian.org/testing/cron/crontab.5.en.html"
  - name: "Debian manpages: apt-secure(8)"
    url: "https://manpages.debian.org/unstable/apt/apt-secure.8.en.html"
  - name: "dpkg(1) manual"
    url: "https://www.mankier.com/1/dpkg"
  - name: "Red Hat: Verifying packages with rpm -V"
    url: "https://access.redhat.com/documentation/en-US/Red_Hat_Enterprise_Linux/5/html/Deployment_Guide/s2-rpm-verifying.html"
  - name: "Red Hat: DNF commands list (RHEL 10)"
    url: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/managing_software_with_the_dnf_tool/dnf-commands-list"
  - name: "Fedora Project Wiki: DNF"
    url: "https://fedoraproject.org/wiki/DNF"
  - name: "Alpine Linux Wiki: Alpine Package Keeper"
    url: "https://wiki.alpinelinux.org/wiki/Alpine_Package_Keeper"
  - name: "Red Hat: Troubleshooting problems by using log files (RHEL 10)"
    url: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/risk_reduction_and_recovery_operations/troubleshooting-problems-by-using-log-files"
  - name: "Ubuntu tutorial: Viewing and monitoring log files"
    url: "https://ubuntu.com/tutorials/viewing-and-monitoring-log-files"
  - name: "Ubuntu: rsyslog default rules (50-default.conf)"
    url: "https://patches.ubuntu.com/r/rsyslog/rsyslog_8.2504.0-1ubuntu2.patch"
  - name: "systemd: journald.conf(5)"
    url: "https://www.freedesktop.org/software/systemd/man/258/journald.conf.html"
  - name: "Linux man-pages: journalctl(1)"
    url: "https://man7.org/linux/man-pages/man1/journalctl.1.html"
  - name: "GNU Bash manual: Bash History Facilities"
    url: "https://www.gnu.org/s/bash/manual/html_node/Bash-History-Facilities.html"
  - name: "IANA: Service Name and Transport Protocol Port Number Registry"
    url: "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml"
  - name: "RFC 4251: The Secure Shell (SSH) Protocol Architecture, 2006"
    url: "https://www.rfc-editor.org/rfc/rfc4251"
  - name: "RFC 4252: The Secure Shell (SSH) Authentication Protocol, 2006"
    url: "https://www.rfc-editor.org/rfc/rfc4252"
  - name: "Linux man-pages: ssh(1)"
    url: "https://man7.org/linux/man-pages/man1/ssh.1.html"
  - name: "Linux man-pages: sshd(8)"
    url: "https://man7.org/linux/man-pages/man8/sshd.8.html"
  - name: "Linux man-pages: sshd_config(5)"
    url: "https://man7.org/linux/man-pages/man5/sshd_config.5.html"
  - name: "OpenSSH 9.8 release notes (sshd-session)"
    url: "https://www.openssh.com/txt/release-9.8"
  - name: "OpenSSH 10.0 release notes (sshd-auth)"
    url: "https://openssh.com/txt/release-10.0"
  - name: "MITRE ATT&CK T1548.001: Setuid and Setgid"
    url: "https://attack.mitre.org/techniques/T1548/001/"
  - name: "MITRE ATT&CK T1036.004: Masquerade Task or Service"
    url: "https://attack.mitre.org/techniques/T1036/004/"
  - name: "MITRE ATT&CK T1543.002: Systemd Service"
    url: "https://attack.mitre.org/techniques/T1543/002/"
  - name: "MITRE ATT&CK T1053.006: Systemd Timers"
    url: "https://attack.mitre.org/techniques/T1053/006/"
  - name: "MITRE ATT&CK T1053.003: Cron"
    url: "https://attack.mitre.org/techniques/T1053/003/"
  - name: "MITRE ATT&CK T1546.004: Unix Shell Configuration Modification"
    url: "https://attack.mitre.org/techniques/T1546/004/"
  - name: "MITRE ATT&CK T1098.004: SSH Authorized Keys"
    url: "https://attack.mitre.org/techniques/T1098/004/"
  - name: "MITRE ATT&CK T1110.001: Password Guessing"
    url: "https://attack.mitre.org/techniques/T1110/001/"
  - name: "OverTheWire: Bandit"
    url: "https://overthewire.org/wargames/bandit/"
  - name: "Linux Foundation: Introduction to Linux (LFS101)"
    url: "https://training.linuxfoundation.org/training/introduction-to-linux/"
  - name: "TryHackMe: free learning path"
    url: "https://tryhackme.com/resources/blog/free_path"
visuals:
  # ls -l on the passwd program, one piece per row; the setuid bit is the point.
  lsl:
    kind: window
    title: "ls -l /usr/bin/passwd, piece by piece"
    lead: ["-rwsr-xr-x 1 root root 64152 May 30 2024 /usr/bin/passwd", "from one Ubuntu computer; the size and date differ on yours"]
    head: ["Piece", "What it means"]
    rows:
      - ["<code>-</code>", "The file type: a regular file. <code>d</code> would be a directory, <code>l</code> a link"]
      - ["<code>rws</code>", "The owner may read, write and run it. The <code>s</code> in place of <code>x</code> is setuid: it runs as its owner"]
      - ["<code>r-x</code>", "The group may read and run it"]
      - ["<code>r-x</code>", "Everyone else may read and run it"]
      - ["<code>1</code>", "How many names (hard links) the file has"]
      - ["<code>root root</code>", "The owner, then the group"]
      - ["<code>64152</code>", "The size in bytes"]
      - ["<code>May 30 2024</code>", "When the contents last changed"]
    mark: 2
    caption: "Anyone may run <code>passwd</code>, and thanks to the <code>s</code> it runs as root. That's how it can write your new password into <code>/etc/shadow</code>, a file you can't even read."
  # What happens when a normal user types sudo.
  sudo:
    kind: route
    stages:
      - where: "You type sudo apt update"
        steps: ["sudo asks for your own password, not root's"]
      - where: "sudo checks the rules"
        steps: ["In /etc/sudoers: may your account, or one of your groups, run this?"]
      - where: "apt runs"
        steps: ["As root, user 0", "Your shell stays yours: only that one command had root's powers"]
    caption: "If the rules don't allow it, sudo refuses and nothing runs as root. Who may borrow root's powers is set in <code>/etc/sudoers</code>, usually by group: <code>sudo</code> on Debian and Ubuntu, <code>wheel</code> on Red Hat."
  # Parent and child pairs on Linux: what's normal, what needs an explanation.
  ptree:
    kind: cards
    cards:
      - title: "Normal"
        text: "Pairs you'll see on any healthy server."
        tags: ["sshd → sshd-session → bash", "kthreadd (PID 2) → [kworker/0:1]", "systemd (PID 1) → cron → sh"]
      - title: "Needs an explanation"
        text: "Not always an attack, but never something to wave through."
        tags: ["nginx → sh → curl", "[kworker/0:2] whose parent isn't PID 2", "a program running from /tmp or /dev/shm", "/proc/PID/exe ending in (deleted)"]
    caption: "A name in brackets proves nothing: any program can call itself <code>[kworker]</code>. Its parent, its user and its file in <code>/proc</code> tell you much more."
  # A made-up unit file, line by line.
  unit:
    kind: window
    title: "/etc/systemd/system/backup-agent.service (made up)"
    head: ["Line", "What it does"]
    rows:
      - ["<code>[Unit]</code>", "Starts the section that describes the unit"]
      - ["<code>Description=Nightly backup agent</code>", "The name <code>systemctl status</code> shows"]
      - ["<code>[Service]</code>", "Starts the section on how to run it"]
      - ["<code>ExecStart=/opt/backup-agent/bin/agent</code>", "The program systemd starts"]
      - ["<code>User=backup</code>", "The account it runs as. Without this line, a system service runs as root"]
      - ["<code>Restart=on-failure</code>", "Start it again if it crashes or exits with an error"]
      - ["<code>[Install]</code>", "Starts the section that <code>systemctl enable</code> reads"]
      - ["<code>WantedBy=multi-user.target</code>", "enable links the unit here, so it starts at every boot"]
    mark: 4
    caption: "To judge a service, read three lines: what it runs (<code>ExecStart</code>), as whom (<code>User</code>) and whether it starts at boot (<code>WantedBy</code>, once enabled)."
  # The first places to check for anything that starts by itself, with their ATT&CK technique.
  persist:
    kind: cards
    layout: rows
    cards:
      - title: "systemd services"
        text: "A unit file, enabled to start at every boot, usually as root. Making a system-wide one takes root."
        tags: ["/etc/systemd/system", "~/.config/systemd/user", "ATT&CK T1543.002"]
      - title: "systemd timers"
        text: "A .timer unit that starts a service on a schedule, like a scheduled task on Windows."
        tags: ["systemctl list-timers", "ATT&CK T1053.006"]
      - title: "cron"
        text: "A line in a crontab runs a command at set times, or at every boot with @reboot. Every user can have their own."
        tags: ["crontab -l", "/etc/crontab", "/etc/cron.d", "ATT&CK T1053.003"]
      - title: "Shell startup files"
        text: "Commands in .bashrc or .profile run each time that user opens a shell. Changing your own needs no root."
        tags: ["~/.bashrc", "/etc/profile", "ATT&CK T1546.004"]
      - title: "SSH authorized_keys"
        text: "One more line here lets someone log in with their own key, no password needed."
        tags: ["~/.ssh/authorized_keys", "ATT&CK T1098.004"]
    caption: "The first five places to check for something that starts by itself or lets someone back in."
  # One made-up journal line from the SSH server, piece by piece.
  logline:
    kind: window
    title: "One SSH login in the journal (made up)"
    lead: ["Nov 12 09:41:09 web-01 sshd-session[2211]: Accepted password for deploy from 203.0.113.50 port 51562 ssh2", "as journalctl prints it"]
    head: ["Piece", "What it means"]
    rows:
      - ["<code>Nov 12 09:41:09</code>", "When it happened, in the computer's local time. No year"]
      - ["<code>web-01</code>", "The computer's name"]
      - ["<code>sshd-session[2211]</code>", "The program and its PID: the SSH server (<code>sshd</code> before OpenSSH 9.8)"]
      - ["<code>Accepted password</code>", "The login worked, with a password. A key login says <code>Accepted publickey</code>"]
      - ["<code>for deploy</code>", "The account"]
      - ["<code>from 203.0.113.50 port 51562</code>", "Where it came from: the address and its port"]
    mark: 4
    caption: "After hundreds of failed guesses from the same address, this is the line that matters: someone now has a shell as <code>deploy</code>."
  # SSH keys: what lives where, and what proves what.
  ssh:
    kind: route
    stages:
      - where: "On your computer"
        steps: ["ssh-keygen makes two files: id_ed25519 (private) and id_ed25519.pub (public)", "The private key never leaves your computer"]
      - where: "On the server"
        steps: ["Your public key goes into ~/.ssh/authorized_keys of your account there", "The server's own host key proves it's the machine you meant"]
      - where: "When you connect"
        steps: ["ssh compares the host key with known_hosts and warns if it changed", "Your ssh signs with the private key; the server checks it with the public one", "No password crosses the network"]
    caption: "Whoever can add a line to <code>authorized_keys</code> can log in as that account. That's why attackers like it (ATT&amp;CK T1098.004) and why defenders check it."
  quiz:
    kind: questions
    items:
      - q: "<code>ls -ld /tmp</code> shows <code>drwxrwxrwt</code>. What does the <code>t</code> do, and why does <code>/tmp</code> need it?"
        a: "It's the sticky bit. Everyone may create files in <code>/tmp</code>, but only a file's owner (or the folder's owner, or root) may delete or rename it. Without it, any user could delete everyone else's temporary files."
      - q: "<code>/etc/shadow</code> is <code>-rw-r----- root shadow</code>. Can alex, who isn't in the shadow group, read it? What's the mode as a number?"
        a: "No. The owner (root) may read and write, the group (shadow) may read, everyone else gets nothing. That's 640: 4+2, 4, 0."
      - q: "Root's crontab runs <code>/opt/scripts/cleanup.sh</code> every night, and <code>ls -l</code> shows it as <code>-rwxrwxrwx</code>. Why is that serious?"
        a: "Anyone on the computer can change the script, and whatever they put in it runs as root at the next run. A file that root runs must be writable only by root."
      - q: "A process called <code>[kworker/0:2]</code> runs as deploy with parent PID 1, and <code>/proc/2290/exe</code> points to <code>/dev/shm/.k (deleted)</code>. Kernel thread or not?"
        a: "Not. Real kernel threads belong to root, are started by kthreadd (PID 2) and have no program file. This is a program borrowing a trusted name (ATT&amp;CK T1036.004) that deleted its own file. You can still copy it from <code>/proc/2290/exe</code> while it runs, so do that before you stop it."
      - q: "<code>kill 2290</code> doesn't stop a process: it catches the signal and carries on. What can you send instead, and what's the catch?"
        a: "<code>kill -9 2290</code> sends SIGKILL, which can't be caught, blocked or ignored. The catch: the program can't clean up, and in an investigation whatever was only in its memory is gone, so collect evidence first."
      - q: "SSH warns you that a server's host key has changed. What could have happened, and what do you do?"
        a: "The server may have been reinstalled or given new keys, or someone may be sitting between you and it. ssh disables password logins for that connection for exactly this reason. Check with whoever runs the server before you remove the old key from <code>known_hosts</code>."
      - q: "On a Debian 13 server there's no <code>/var/log/auth.log</code>. Where did the login messages go?"
        a: "Into the systemd journal. Since Debian 12, rsyslog, the program that writes those text files, isn't installed by default. Read them with <code>journalctl</code>, for example <code>journalctl -u ssh</code>."
      - q: "<code>sudo dpkg --verify coreutils</code> prints <code>??5??????   /usr/bin/ls</code>. What does that tell you, and what doesn't it prove?"
        a: "The file's contents no longer match the checksum the package recorded: someone or something changed <code>ls</code>. Worth a close look. But dpkg calls this an integrity check, not security verification: an attacker who is root can change the database too, so a clean result doesn't prove the file is safe."
      - q: "alex runs <code>sudo -l</code> and sees <code>(ALL : ALL) ALL</code>. What does that mean if an attacker steals alex's password?"
        a: "alex may run any command as any user, root included. With the password, the attacker becomes root with one <code>sudo</code>. That's why <code>sudo -l</code> is among the first commands attackers run, and why defenders keep the sudo group small."
---

## The short version

Think of a Linux computer as a big library.

- Every shelf and book hangs off one map that starts at the front door, `/`: the **file system**.
- Everyone carries a **library card** with a number: a **user** and its **UID**.
- Every book has a label saying what its **owner**, its **group** and **everyone else** may do with it: read, write or
  run. Those are **permissions**.
- One card opens every door: **root**, number 0. Staff borrow its powers for one job at a time with **sudo**.

<mark>On Linux, almost everything is a file in one tree that starts at `/`, and every file and every process belongs
to a user. Three sets of read, write and execute permissions decide who can do what, and root, user 0, can do almost
anything.</mark> Most of what defenders check on a Linux server comes back to three questions: who am I, what can I
touch, and what starts by itself?

By the end of this page you'll be able to:

- find your way around the file system and its key folders;
- read `/etc/passwd`, explain what a UID is and say who may use `sudo`;
- read `ls -l` and modes like 755, and spot a risky setuid file;
- list processes and services, and the places where programs start by themselves;
- check where a program came from, and find and search the logs;
- chain everyday commands with pipes, and log in with SSH keys.

## Words you'll need

- **Kernel:** the core of the system that runs programs and talks to the hardware.
- **Distribution (distro):** the kernel plus programs, ready to install: Ubuntu, Debian, Red Hat Enterprise Linux
  (RHEL), Fedora, Kali.
- **Shell:** the program in the terminal window that reads your commands, usually **bash**.
- **Daemon:** a program that runs in the background, often with a name ending in d: `sshd`.

> [!NOTE]
> The examples come from Ubuntu 26.04 LTS (April 2026) and Debian 13 (August 2025). Ubuntu and Kali are built on
> Debian, so what works on one mostly works on the others.

## The file system

### One tree from `/`

Windows has drive letters; Linux has one tree. Everything hangs from its top, `/`, and a file's address, its **path**,
starts there: `/home/alex/notes.txt`. `~` is your home folder and `..` the folder above.

- Names are **case-sensitive**: `Report.txt` and `report.txt` are two files.
- A name that starts with a dot is **hidden**: `.ssh`. `ls -a` shows it. Hidden isn't secret, but it's an easy place
  to tuck a file.

### The folders worth knowing

The **Filesystem Hierarchy Standard** (FHS 3.0) puts the same folders on almost every Linux computer:

| Folder | What's in it | Why it matters in security |
|---|---|---|
| `/etc` | Settings, as text files | Change a file here and you change the system |
| `/home`, `/root` | One folder per person; `/root` is root's | Files, SSH keys and shell history |
| `/var/log` | Logs | The first place to look after something happened |
| `/tmp`, `/var/tmp`, `/dev/shm` | Temporary files | Every user can write there: a favorite drop spot |
| `/usr/bin` | Programs | A "system" program somewhere else is odd |
| `/proc` | Each running process as a folder | Live evidence about every process |

A normal user can write to only a few places: the temporary folders, their home folder and a small folder under
`/run`. That's where an attacker who gets in as a normal user puts their files, so defenders look there first.

> [!NOTE]
> On Debian 13, `/tmp` is emptied at every reboot, and unused files are deleted after 10 days (30 in `/var/tmp`).
> Evidence there has a short life.

Settings are text files and devices are files in `/dev`: on Linux, almost everything is a file. That's why the same
few tools, `cat`, `grep` and `ls`, work on almost all of it.

## Users, groups and root

### Accounts are lines in a text file

Every account is one line in `/etc/passwd`, a file **everyone can read**, with seven fields:

```
alex:x:1000:1000:Alex Example:/home/alex:/bin/bash
```

| Field | Here | What it means |
|---|---|---|
| Name | `alex` | The login name |
| Password | `x` | The hash is in `/etc/shadow` |
| UID | `1000` | The user's number: Linux checks this, not the name |
| GID | `1000` | The user's main group |
| Comment | `Alex Example` | Usually the full name |
| Home | `/home/alex` | The home folder |
| Shell | `/bin/bash` | Runs at login; `/usr/sbin/nologin` means no login |

The password hashes live in **`/etc/shadow`**, which normal users can't read. `$y$` marks **yescrypt**, Debian's
default since Debian 11; `$6$` the older **SHA-512 crypt**.

### UIDs: the number behind the name

| UID | Who |
|---|---|
| `0` | root. Any account with UID 0 has root's powers, whatever its name |
| `1`–`999` | System and service accounts, such as `www-data` |
| `1000` and up | People |

A second account with UID 0 is a classic hiding place. `id` shows who you are:

```sh
id
```

```
uid=1000(alex) gid=1000(alex) groups=1000(alex),4(adm),27(sudo)
```

### Groups, root and sudo

Users belong to **groups**, listed in `/etc/group`. Members of **sudo** (Debian, Ubuntu) or **wheel** (Red Hat,
Fedora) may run commands as root, and **adm** may read the whole system journal.

root can read and change any file, so everyday work is done as a normal user:

- On **Ubuntu**, root's password is locked. The first account made during installation is in the **sudo** group.
- **`sudo`** runs one command as root after asking for **your own** password. Who may use it is set in `/etc/sudoers`;
  edit it only with `visudo`, which checks for mistakes.
- **`sudo -l`** lists what you may run with sudo. Attackers run it right after getting in.

<!-- pic: sudo -->

> [!ASIDE] A new sudo on Ubuntu
> Since Ubuntu 25.10, the `sudo` command is provided by **sudo-rs**, a memory-safe rewrite in the Rust programming
> language by the Trifecta Tech Foundation. You still type `sudo`, so nothing on this page changes, but it's why you
> may see "sudo-rs" in package names and messages on Ubuntu 26.04. The original sudo is still there, with its programs
> renamed with a `.ws` ending.

## Permissions

### Reading `ls -l`

Every file has an **owner**, a **group** and a **mode**: three sets of bits, for the owner, the group and everyone
else. Each set says who may **r**ead, **w**rite or e**x**ecute the file.

<!-- pic: lsl -->

On a **folder**, **r** lets you list the names inside. **w** lets you create and delete files in it, even files you
can't write to. **x** lets you go into it.

### Modes as numbers

Each letter has a value: **r = 4, w = 2, x = 1**. Add them up for each set and you get three digits:

| Mode | Letters | Typical use |
|---|---|---|
| `755` | `rwxr-xr-x` | Programs: everyone runs, only the owner changes |
| `644` | `rw-r--r--` | Ordinary files: the owner edits, everyone reads |
| `600` | `rw-------` | Private files, such as SSH keys |
| `700` | `rwx------` | Private folders, such as `~/.ssh` |
| `1777` | `rwxrwxrwt` | `/tmp`: everyone writes, the sticky bit protects each file |
| `777` | `rwxrwxrwx` | Anyone may change it: almost always a mistake |

`chmod` changes the mode and `chown` the owner:

```sh
chmod 600 ~/.ssh/id_ed25519
chmod u+x backup.sh
sudo chown alex:alex report.txt
```

### Three special bits

- **setuid** (`4000`, an `s`): the program runs as **the file's owner**, not as you. `passwd` needs it to change
  `/etc/shadow`.
- **setgid** (`2000`): the same for the group.
- **sticky bit** (`1000`, a `t`): in a shared folder, only a file's owner (or the folder's owner, or root) may delete
  it.

A setuid-root program with a bug, or one that can run other commands, hands out root. Attackers search for them first
(ATT&CK T1548.001), and so should you:

```sh
find / -perm -4000 -type f 2>/dev/null
```

In `/usr/bin` on a small Ubuntu 24.04 install there are ten, such as `passwd` and `sudo`. A new one, above all in `/tmp` or a home folder,
needs an explanation.

> [!WARNING]
> `chmod 777` "fixes" a permission error by letting everyone change the file. If root ever runs it, anyone can run
> their own code as root.

## Processes

### What a process has

A **process** is a running program. Each has a **PID** (process ID), a parent (**PPID**), a **user** it runs as and a
command line. PID 1 is **systemd**, which starts everything else. PID 2, **kthreadd**, starts the kernel's own helpers,
**kernel threads**, which `ps` shows in brackets: `[kworker/0:1]`.

### Seeing them

```sh
ps -ef
ps -ef --forest
top
```

`ps -ef` lists every process; `--forest` draws them as a tree of who started whom. `top` shows the busiest live.

<!-- pic: ptree -->

### Looking inside `/proc`

Each process has a folder, `/proc/<PID>`. Its **`exe`** links to the program file. If the file was deleted, a common
malware trick, the link ends in ` (deleted)`, and you can still copy it from there while the process runs. A program
can fake the name `ps` shows; the `exe` link, kept by the kernel, still points to the real file.

### Stopping a process: signals

`kill` sends a process a **signal**:

| Signal | Number | What it asks |
|---|---|---|
| SIGTERM | 15 | "Please stop": the default; the program may ignore it |
| SIGINT | 2 | What Ctrl+C sends |
| SIGKILL | 9 | Stop now. It can't be ignored |

```sh
kill 2290
kill -9 2290
```

> [!TIP]
> In an investigation, don't rush to `kill -9`: the process's memory and deleted file go with it. Collect first.

## Services and systemd

### Units

A **service** is a program that runs in the background, usually from boot. **systemd** describes each one in a small
text file, a **unit**, such as `ssh.service`. A unit in `/etc/systemd/system` wins over a package's unit of the
same name in `/usr/lib/systemd/system`.

<!-- pic: unit -->

```sh
systemctl status ssh
systemctl list-units --type=service --state=running
systemctl list-unit-files --state=enabled
sudo systemctl enable ssh
systemctl list-timers
```

`status` shows whether a service runs, `enable` makes it start at every boot, and a **timer** starts one on a schedule.
The SSH server's unit is `ssh` on Debian and Ubuntu, `sshd` on Red Hat and Fedora.

### cron

The older **cron** is still common. Each line of a **crontab** has five time fields and a command:

```
# minute  hour  day of month  month  day of week   command
  30      2     *             *      *             /usr/local/bin/backup.sh
  @reboot                                          /home/alex/start.sh
```

The first line runs daily at 02:30 (`*` means "every"), the second at every boot. `crontab -l` lists yours; root can
read anyone's with `sudo crontab -l -u alex`.

### Where programs start by themselves

Services, timers, cron and shell startup files bring a program back after every reboot. Attackers use them for
**persistence**, the way they use services and Run keys on Windows.

<!-- pic: persist -->

## Package managers

Programs come as **packages** from your distribution's signed **repositories**, installed by a **package manager**.

| Family | Package files | Tools | Used by |
|---|---|---|---|
| Debian | `.deb` | `apt`, `dpkg` | Debian, Ubuntu, Kali |
| Red Hat | `.rpm` | `dnf`, `rpm` | RHEL, Fedora |
| Alpine | `.apk` | `apk` | Alpine Linux |

```sh
sudo apt update
sudo apt upgrade
sudo apt install nmap
```

`update` gets the newest list, `upgrade` installs newer versions, `install` adds one. A package installs with root's
powers, so adding someone else's repository means trusting its author with root. The package manager also remembers
which package put each file where:

```sh
dpkg -S /usr/bin/ls
sudo dpkg --verify coreutils
```

`dpkg -S` names the package a file came from: `coreutils: /usr/bin/ls`. A program in `/usr/bin` from no package
deserves a closer look. `dpkg --verify` prints nothing when the files match their install checksums; `??5??????`
means the contents changed. On Red Hat and Fedora: `rpm -qf` and `rpm -V`.

> [!WARNING]
> An attacker who is root can change the package database too, so a clean `--verify` means "nothing obvious", not
> "safe".

## Logs: where they live

### Two kinds of log

- **The journal**, kept by systemd, holds messages from the kernel and every service. You read it with
  **`journalctl`**.
- **Text files in `/var/log`** are written by **rsyslog**. You read them with `less`, `tail` and `grep`.

Since Debian 12, rsyslog **isn't installed by default**, so Debian has only the journal. Red Hat runs both.

| What | Debian and Ubuntu, with rsyslog | Red Hat (RHEL) |
|---|---|---|
| Logins, SSH and other security messages | `/var/log/auth.log` | `/var/log/secure` |
| Almost everything else | `/var/log/syslog` | `/var/log/messages` |
| Installed packages | `/var/log/dpkg.log`, `/var/log/apt/history.log` | |

### Reading the journal

```sh
journalctl -u ssh --since today
journalctl -f
journalctl -b -p err
```

`-u` picks one unit, `--since` the time, `-f` follows new messages and `-b -p err` shows this boot's errors. Reading
the whole journal takes root or a group such as **adm**.

<!-- pic: logline -->

> [!NOTE]
> Since OpenSSH 9.8 (2024), many SSH login messages come from **`sshd-session`**, and since 10.0 (2025) some from
> **`sshd-auth`**. Searches for `sshd` alone can miss them.

**`~/.bash_history`** keeps a user's typed commands. Anyone can empty their own, so missing history is a clue too.

## Everyday commands

| Command | What it does | Example |
|---|---|---|
| `pwd` | Shows where you are | `pwd` |
| `ls` | Lists a folder: `-l` details, `-a` hidden files | `ls -la ~` |
| `cd` | Changes folder | `cd /var/log` |
| `cat`, `less` | Prints a file, or pages through it | `less /etc/passwd` |
| `tail` | The last lines; `-f` follows a growing file | `tail -f auth.log` |
| `grep` | Lines that contain a text: `-i` any case | `grep -i error syslog` |
| `find` | Files by name, owner, age or mode | `find /tmp -type f` |
| `cp`, `mv`, `rm` | Copy, move, delete | `cp a.txt b.txt` |
| `man` | The manual for a command | `man grep` |

The real power is in joining commands: `|` (a **pipe**) sends one command's output into the next. This line counts
the failed SSH passwords per address since midnight:

```sh
journalctl -u ssh --since today | grep 'Failed password' | grep -o 'from [0-9.]*' | sort | uniq -c | sort -rn | head -5
```

```
   1790 from 203.0.113.50
     61 from 198.51.100.23
     22 from 198.51.100.77
```

Left to right: SSH messages, failed passwords only, the address only, sorted, counted, highest first, top five. (The
numbers are made up.)

> [!WARNING]
> `rm` has no undo, and `rm -r` deletes a whole folder. Read any `sudo` or `rm` command twice before you press Enter.

## SSH: logging in from elsewhere

**SSH** (Secure Shell) gives you an encrypted shell on another computer, on **TCP port 22**. The client is `ssh` and the
server `sshd`; on Linux, both almost always come from **OpenSSH**.

```sh
ssh alex@203.0.113.10
```

ssh saves each server's **host key** in `~/.ssh/known_hosts` and warns you loudly if it ever changes: someone may be
pretending to be your server. A **key pair** beats a password: the server holds only your public key, which can't log
anyone in.

```sh
ssh-keygen -t ed25519
```

This makes `~/.ssh/id_ed25519` (private, mode `600`) and `id_ed25519.pub` (public), which you add to
`~/.ssh/authorized_keys` on the server.

<!-- pic: ssh -->

The server's settings are in `/etc/ssh/sshd_config`:

| Setting | OpenSSH default | What it means |
|---|---|---|
| `PermitRootLogin` | `prohibit-password` | root may log in with a key, never with a password |
| `PasswordAuthentication` | `yes` | Passwords are allowed, so they can be guessed |
| `PubkeyAuthentication` | `yes` | Key logins are allowed |

`sudo sshd -T` prints what the server really uses. One that takes passwords on the internet gets guesses all day
long (ATT&CK T1110.001).

## How it shows up on the job

A made-up check of a web server after an alert for "many failed SSH logins". Every line is one command and its
answer:

```
Made-up triage · web-01 (Debian 13) · 2026-11-12

$ sudo journalctl -u ssh --since today | grep -c 'Failed password'
1873
$ sudo journalctl -u ssh --since today | grep Accepted
Nov 12 09:41:09 web-01 sshd-session[2211]: Accepted password for deploy from 203.0.113.50 port 51562 ssh2
$ ps -u deploy -o user,pid,ppid,args
USER       PID  PPID COMMAND
deploy    2290     1 [kworker/0:2]
$ sudo ls -l /proc/2290/exe
lrwxrwxrwx 1 deploy deploy 0 Nov 12 10:02 /proc/2290/exe -> /dev/shm/.k (deleted)
$ sudo crontab -l -u deploy
@reboot /home/deploy/.cache/.k
$ sudo ls -l /home/deploy/.ssh/authorized_keys
-rw------- 1 deploy deploy 189 Nov 12 09:44 /home/deploy/.ssh/authorized_keys
```

1. **1,873 failed passwords:** someone is guessing. On its own, that's background noise.
2. **One `Accepted password` for deploy**, from the same address: a guess worked.
3. **A `[kworker/0:2]` owned by deploy, with parent 1:** real kernel threads belong to root and come from kthreadd.
   This is a program wearing their name (ATT&CK T1036.004).
4. **Its file is `/dev/shm/.k (deleted)`:** it's still in `/proc/2290/exe`. Copy it now.
5. **`@reboot` in deploy's crontab:** a second copy starts at every boot (ATT&CK T1053.003).
6. **`authorized_keys` changed at 09:44:** very likely the attacker's key (ATT&CK T1098.004), so a new password alone
   wouldn't lock them out.

Where it comes up:

- **SOC:** decide in minutes whether a login was a guess that worked.
- **Incident response:** collect processes, `/proc` files, logs and crontabs before anything reboots.
- **Penetration testing:** with permission, start with `id`, `sudo -l` and setuid files.
- **Detection engineering:** alert on new setuid files, units and crontab lines, and on programs in `/tmp` or
  `/dev/shm`.

## Try it yourself

Every command here only reads, except `ssh-keygen`, which makes two files you then delete.

### Get a Linux terminal

<!-- for: windows -->

Use WSL 2: it runs a real Ubuntu inside Windows, systemd included. Then open **Ubuntu** from the Start menu.
<!-- guide: set-up-wsl2-ubuntu -->

<!-- for: macos -->

macOS isn't Linux: it has no systemd, no apt and no `/proc`. Use a Linux virtual machine, such as Kali in UTM.
<!-- guide: set-up-kali-utm -->

<!-- for: linux -->

Open your Terminal app, or a Kali virtual machine to practice where nothing can break
([the lab's Get started](/en/lab/start/)).
<!-- guide: set-up-kali-virtualbox, set-up-kali-vmware -->

<!-- /for -->

### Who you are and what you can touch

```sh
pwd
ls -la ~
id
ls -l /etc/passwd /etc/shadow
ls -ld /tmp
sudo -l
find /usr/bin -perm -4000 -type f
```

Is sudo among your groups? Who may read `/etc/shadow`? Find the `t` in `/tmp`'s mode. How many setuid programs are
there?

### What's running and what starts by itself

```sh
ps -ef --forest | less
ls -l /proc/$$/exe
systemctl list-units --type=service --state=running
systemctl list-timers
crontab -l
```

Find your shell in the tree and walk up its parents. `/proc/$$/exe` is your own shell's program file.

### Packages and logs

```sh
dpkg -S /usr/bin/ls
sudo dpkg --verify coreutils
ls /var/log
sudo journalctl -b -p err
```

Which package does `ls` come from? Do you have `auth.log`, or only the journal? (On Fedora: `rpm -qf`.)

### Make an SSH key

```sh
ssh-keygen -t ed25519 -f ~/practice_key -C practice
ls -l ~/practice_key ~/practice_key.pub
rm ~/practice_key ~/practice_key.pub
```

Press Enter twice at the passphrase. Why is the private key `-rw-------` and the public one `-rw-r--r--`?

## Check yourself

Try to answer before you open each one.

<!-- pic: quiz -->

## Learn more

- **[OverTheWire: Bandit](https://overthewire.org/wargames/bandit/)**: a free game for beginners, played over SSH
  with `ls`, `cat`, `find` and `grep`.
- **[Linux Foundation: Introduction to Linux (LFS101)](https://training.linuxfoundation.org/training/introduction-to-linux/)**:
  a free, self-paced course.
- **[TryHackMe's free learning path](https://tryhackme.com/resources/blog/free_path)**: includes the free room Linux
  Fundamentals Part 1.
- **[The Linux man-pages project](https://man7.org/linux/man-pages/)**: the manual pages online.
