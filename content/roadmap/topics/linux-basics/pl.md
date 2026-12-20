---
# Roadmap topic. Its title and summary show on every job page that lists "linux-basics" in learn.yml.
# The text under the dashes is the topic's own page: lvlulcuma.com/pl/roadmap/topics/linux-basics/
# How these pages are written: docs/claude/roadmap-topic.md
title: "Podstawy Linuksa"
summary: "System plików, użytkownicy i uprawnienia, procesy i usługi, menedżery pakietów, gdzie są logi (/var/log) i codzienne polecenia powłoki: ls, cd, grep, cat, tail, ps, ssh."
date: 2026-11-15
revisions:
  - date: 2026-12-19
    note: "Krócej i prościej: 15 minut zamiast 32."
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
    title: "ls -l /usr/bin/passwd, kawałek po kawałku"
    lead: ["-rwsr-xr-x 1 root root 64152 May 30 2024 /usr/bin/passwd", "z jednego komputera z Ubuntu; rozmiar i data będą u ciebie inne"]
    head: ["Kawałek", "Co oznacza"]
    rows:
      - ["<code>-</code>", "Typ pliku: zwykły plik. <code>d</code> oznaczałoby katalog (folder), <code>l</code> dowiązanie"]
      - ["<code>rws</code>", "Właściciel może czytać, zmieniać i uruchamiać. <code>s</code> zamiast <code>x</code> to setuid: program działa jako jego właściciel"]
      - ["<code>r-x</code>", "Grupa może czytać i uruchamiać"]
      - ["<code>r-x</code>", "Wszyscy pozostali mogą czytać i uruchamiać"]
      - ["<code>1</code>", "Ile nazw (dowiązań twardych) ma plik"]
      - ["<code>root root</code>", "Właściciel, potem grupa"]
      - ["<code>64152</code>", "Rozmiar w bajtach"]
      - ["<code>May 30 2024</code>", "Kiedy ostatnio zmieniła się zawartość"]
    mark: 2
    caption: "Uruchomić <code>passwd</code> może każdy, a dzięki <code>s</code> działa on jako root. Tylko tak może zapisać twoje nowe hasło w <code>/etc/shadow</code>, pliku, którego nie możesz nawet przeczytać."
  # What happens when a normal user types sudo.
  sudo:
    kind: route
    stages:
      - where: "Wpisujesz sudo apt update"
        steps: ["sudo pyta o twoje własne hasło, nie o hasło roota"]
      - where: "sudo sprawdza reguły"
        steps: ["W /etc/sudoers: czy twoje konto albo jedna z twoich grup może to uruchomić?"]
      - where: "apt działa"
        steps: ["Jako root, użytkownik 0", "Twoja powłoka zostaje twoja: moc roota miało tylko to jedno polecenie"]
    caption: "Jeśli reguły na to nie pozwalają, sudo odmawia i nic nie działa jako root. Kto może pożyczać moc roota, określa <code>/etc/sudoers</code>, zwykle przez grupę: <code>sudo</code> w Debianie i Ubuntu, <code>wheel</code> w Red Hacie."
  # Parent and child pairs on Linux: what's normal, what needs an explanation.
  ptree:
    kind: cards
    cards:
      - title: "Normalne"
        text: "Pary, które zobaczysz na każdym zdrowym serwerze."
        tags: ["sshd → sshd-session → bash", "kthreadd (PID 2) → [kworker/0:1]", "systemd (PID 1) → cron → sh"]
      - title: "Wymaga wyjaśnienia"
        text: "Nie zawsze atak, ale nigdy nic, co można przepuścić bez zastanowienia."
        tags: ["nginx → sh → curl", "[kworker/0:2], którego rodzicem nie jest PID 2", "program działający z /tmp albo /dev/shm", "/proc/PID/exe kończące się na (deleted)"]
    caption: "Nazwa w nawiasach kwadratowych niczego nie dowodzi: każdy program może nazwać się <code>[kworker]</code>. Jego rodzic, jego użytkownik i jego plik w <code>/proc</code> powiedzą znacznie więcej."
  # A made-up unit file, line by line.
  unit:
    kind: window
    title: "/etc/systemd/system/backup-agent.service (zmyślony)"
    head: ["Wiersz", "Co robi"]
    rows:
      - ["<code>[Unit]</code>", "Zaczyna sekcję opisującą jednostkę"]
      - ["<code>Description=Nightly backup agent</code>", "Nazwa, którą pokazuje <code>systemctl status</code>"]
      - ["<code>[Service]</code>", "Zaczyna sekcję o tym, jak ją uruchamiać"]
      - ["<code>ExecStart=/opt/backup-agent/bin/agent</code>", "Program, który uruchamia systemd"]
      - ["<code>User=backup</code>", "Konto, jako które działa. Bez tego wiersza usługa systemowa działa jako root"]
      - ["<code>Restart=on-failure</code>", "Uruchom ją ponownie, jeśli padnie albo zakończy się błędem"]
      - ["<code>[Install]</code>", "Zaczyna sekcję, którą czyta <code>systemctl enable</code>"]
      - ["<code>WantedBy=multi-user.target</code>", "enable podpina tu jednostkę, więc startuje przy każdym rozruchu"]
    mark: 4
    caption: "Żeby ocenić usługę, przeczytaj trzy wiersze: co uruchamia (<code>ExecStart</code>), jako kto (<code>User</code>) i czy startuje przy rozruchu (<code>WantedBy</code>, jeśli jest włączona)."
  # The first places to check for anything that starts by itself, with their ATT&CK technique.
  persist:
    kind: cards
    layout: rows
    cards:
      - title: "Usługi systemd"
        text: "Plik jednostki włączony tak, by startował przy każdym rozruchu, zwykle jako root. Utworzenie ogólnosystemowej wymaga roota."
        tags: ["/etc/systemd/system", "~/.config/systemd/user", "ATT&CK T1543.002"]
      - title: "Timery systemd"
        text: "Jednostka .timer, która uruchamia usługę według harmonogramu, jak zaplanowane zadanie w Windowsie."
        tags: ["systemctl list-timers", "ATT&CK T1053.006"]
      - title: "cron"
        text: "Wiersz w crontabie uruchamia polecenie o ustalonych porach albo przy każdym rozruchu z @reboot. Własny może mieć każdy użytkownik."
        tags: ["crontab -l", "/etc/crontab", "/etc/cron.d", "ATT&CK T1053.003"]
      - title: "Pliki startowe powłoki"
        text: "Polecenia w .bashrc albo .profile wykonują się za każdym razem, gdy ten użytkownik otwiera powłokę. Zmiana własnych nie wymaga roota."
        tags: ["~/.bashrc", "/etc/profile", "ATT&CK T1546.004"]
      - title: "SSH authorized_keys"
        text: "Jeden wiersz więcej i ktoś może logować się własnym kluczem, bez żadnego hasła."
        tags: ["~/.ssh/authorized_keys", "ATT&CK T1098.004"]
    caption: "Pierwsze pięć miejsc do sprawdzenia, gdy szukasz czegoś, co uruchamia się samo albo wpuszcza kogoś z powrotem."
  # One made-up journal line from the SSH server, piece by piece.
  logline:
    kind: window
    title: "Jedno logowanie przez SSH w dzienniku (zmyślone)"
    lead: ["Nov 12 09:41:09 web-01 sshd-session[2211]: Accepted password for deploy from 203.0.113.50 port 51562 ssh2", "tak, jak pokazuje je journalctl"]
    head: ["Kawałek", "Co oznacza"]
    rows:
      - ["<code>Nov 12 09:41:09</code>", "Kiedy to się stało, w czasie lokalnym komputera. Bez roku"]
      - ["<code>web-01</code>", "Nazwa komputera"]
      - ["<code>sshd-session[2211]</code>", "Program i jego PID: serwer SSH (przed OpenSSH 9.8 <code>sshd</code>)"]
      - ["<code>Accepted password</code>", "Logowanie się udało, hasłem. Logowanie kluczem daje <code>Accepted publickey</code>"]
      - ["<code>for deploy</code>", "Konto"]
      - ["<code>from 203.0.113.50 port 51562</code>", "Skąd: adres i jego port"]
    mark: 4
    caption: "Po setkach nieudanych prób z tego samego adresu liczy się właśnie ten wiersz: ktoś ma teraz powłokę jako <code>deploy</code>."
  # SSH keys: what lives where, and what proves what.
  ssh:
    kind: route
    stages:
      - where: "Na twoim komputerze"
        steps: ["ssh-keygen tworzy dwa pliki: id_ed25519 (klucz prywatny) i id_ed25519.pub (publiczny)", "Klucz prywatny nigdy nie opuszcza twojego komputera"]
      - where: "Na serwerze"
        steps: ["Twój klucz publiczny trafia do ~/.ssh/authorized_keys twojego konta na serwerze", "Własny klucz hosta serwera dowodzi, że to maszyna, o którą ci chodziło"]
      - where: "Przy połączeniu"
        steps: ["ssh porównuje klucz hosta z known_hosts i ostrzega, jeśli się zmienił", "Twój ssh podpisuje kluczem prywatnym, a serwer sprawdza podpis publicznym", "Żadne hasło nie idzie przez sieć"]
    caption: "Kto może dopisać wiersz do <code>authorized_keys</code>, ten może logować się jako to konto. Dlatego lubią go atakujący (ATT&amp;CK T1098.004) i dlatego sprawdzają go obrońcy."
  quiz:
    kind: questions
    items:
      - q: "<code>ls -ld /tmp</code> pokazuje <code>drwxrwxrwt</code>. Co robi <code>t</code> i po co jest w <code>/tmp</code>?"
        a: "To bit sticky. Tworzyć pliki w <code>/tmp</code> może każdy, ale usunąć albo zmienić nazwę pliku może tylko jego właściciel (albo właściciel folderu, albo root). Bez niego każdy użytkownik mógłby kasować pliki tymczasowe wszystkich innych."
      - q: "<code>/etc/shadow</code> ma <code>-rw-r----- root shadow</code>. Czy alex, który nie należy do grupy shadow, może go przeczytać? Jaki to tryb liczbowo?"
        a: "Nie. Właściciel (root) może czytać i zapisywać, grupa (shadow) czytać, wszyscy pozostali nic. To 640: 4+2, 4, 0."
      - q: "Crontab roota co noc uruchamia <code>/opt/scripts/cleanup.sh</code>, a <code>ls -l</code> pokazuje go jako <code>-rwxrwxrwx</code>. Dlaczego to poważne?"
        a: "Każdy na komputerze może zmienić skrypt, a cokolwiek do niego dopisze, wykona się jako root przy następnym uruchomieniu. Plik, który uruchamia root, może być zapisywalny tylko dla roota."
      - q: "Proces <code>[kworker/0:2]</code> działa jako deploy z rodzicem o PID 1, a <code>/proc/2290/exe</code> wskazuje na <code>/dev/shm/.k (deleted)</code>. Wątek jądra czy nie?"
        a: "Nie. Prawdziwe wątki jądra należą do roota, uruchamia je kthreadd (PID 2) i nie mają pliku programu. To program, który pożyczył zaufaną nazwę (ATT&amp;CK T1036.004) i usunął własny plik. Dopóki działa, wciąż można go skopiować z <code>/proc/2290/exe</code>, więc zrób to, zanim go zatrzymasz."
      - q: "<code>kill 2290</code> nie zatrzymuje procesu: przechwytuje sygnał i działa dalej. Co możesz wysłać zamiast tego i jaki jest haczyk?"
        a: "<code>kill -9 2290</code> wysyła SIGKILL, którego nie da się przechwycić, zablokować ani zignorować. Haczyk: program nie zdąży po sobie posprzątać, a w dochodzeniu przepadnie wszystko, co było tylko w jego pamięci, więc najpierw zbierz dowody."
      - q: "SSH ostrzega, że klucz hosta serwera się zmienił. Co mogło się stać i co robisz?"
        a: "Serwer mógł zostać przeinstalowany albo dostać nowe klucze, ale ktoś może też siedzieć między tobą a nim. Właśnie dlatego ssh wyłącza logowanie hasłem dla tego połączenia. Zanim usuniesz stary klucz z <code>known_hosts</code>, sprawdź to u osoby, która opiekuje się serwerem."
      - q: "Na serwerze z Debianem 13 nie ma <code>/var/log/auth.log</code>. Gdzie podziały się komunikaty o logowaniach?"
        a: "Trafiły do dziennika systemd. Od Debiana 12 rsyslog, program, który pisze te pliki tekstowe, nie jest instalowany domyślnie. Czytaj je przez <code>journalctl</code>, na przykład <code>journalctl -u ssh</code>."
      - q: "<code>sudo dpkg --verify coreutils</code> wypisuje <code>??5??????   /usr/bin/ls</code>. Co ci to mówi, a czego nie dowodzi?"
        a: "Zawartość pliku nie zgadza się już z sumą kontrolną zapisaną przez pakiet: ktoś albo coś zmienił <code>ls</code>. Warto się przyjrzeć. Ale dpkg nazywa to sprawdzeniem integralności, nie weryfikacją bezpieczeństwa: atakujący z prawami roota może zmienić także bazę, więc czysty wynik nie dowodzi, że plik jest bezpieczny."
      - q: "alex uruchamia <code>sudo -l</code> i widzi <code>(ALL : ALL) ALL</code>. Co to oznacza, jeśli atakujący ukradnie hasło alexa?"
        a: "alex może uruchomić dowolne polecenie jako dowolny użytkownik, także root. Z tym hasłem atakujący zostaje rootem jednym <code>sudo</code>. Dlatego <code>sudo -l</code> jest wśród pierwszych poleceń atakujących i dlatego obrońcy trzymają grupę sudo małą."
---

## Krótko

Wyobraź sobie komputer z Linuksem jako dużą bibliotekę.

- Każda półka i książka należy do jednej mapy, która zaczyna się od drzwi wejściowych, `/`: to **system plików**.
- Każdy ma **kartę biblioteczną** z numerem: to **użytkownik** i jego **UID**.
- Każda książka ma etykietę: co może z nią robić jej **właściciel**, jej **grupa** i **wszyscy pozostali**: czytać,
  zmieniać albo uruchamiać. To **uprawnienia**.
- Jedna karta otwiera wszystkie drzwi: **root**, numer 0. Pracownicy pożyczają jej moc na jedno zadanie naraz przez
  **sudo**.

<mark>W Linuksie prawie wszystko jest plikiem w jednym drzewie, które zaczyna się od `/`, a każdy plik i każdy proces
należy do jakiegoś użytkownika. Trzy zestawy uprawnień do odczytu, zapisu i wykonania decydują, kto co może, a root,
użytkownik 0, może prawie wszystko.</mark> Prawie wszystko, co obrońcy sprawdzają na serwerze z Linuksem, sprowadza się
do trzech pytań: kim jestem, do czego mam dostęp i co uruchamia się samo?

Po lekturze tej strony będziesz umieć:

- poruszać się po systemie plików i jego najważniejszych folderach;
- czytać `/etc/passwd`, wyjaśnić, czym jest UID, i powiedzieć, kto może używać `sudo`;
- czytać `ls -l` i tryby takie jak 755 oraz zauważyć ryzykowny plik z setuid;
- przeglądać procesy i usługi oraz miejsca, z których programy uruchamiają się same;
- sprawdzić, skąd pochodzi program, oraz znaleźć i przeszukać logi;
- łączyć codzienne polecenia potokami i logować się przez SSH kluczem.

## Słowa, które się przydadzą

- **Jądro** (kernel): rdzeń systemu, który uruchamia programy i rozmawia ze sprzętem.
- **Dystrybucja** (distro): jądro razem z programami, gotowe do instalacji: Ubuntu, Debian, Red Hat Enterprise Linux
  (RHEL), Fedora, Kali.
- **Powłoka** (shell): program w oknie terminala, który czyta twoje polecenia, zwykle **bash**.
- **Demon** (daemon): program działający w tle, często z nazwą zakończoną na „d”: `sshd`.

> [!NOTE]
> Przykłady pochodzą z Ubuntu 26.04 LTS (kwiecień 2026 r.) i Debiana 13 (sierpień 2025 r.). Ubuntu i Kali są
> zbudowane na Debianie, więc to, co działa w jednym, zwykle działa też w pozostałych.

## System plików

### Jedno drzewo od `/`

Windows ma litery dysków, Linux ma jedno drzewo. Wszystko zwisa z jego szczytu, `/`, i od niego zaczyna się adres
pliku, jego **ścieżka**: `/home/alex/notes.txt`. `~` to twój folder domowy, a `..` folder piętro wyżej.

- Nazwy **rozróżniają wielkość liter**: `Report.txt` i `report.txt` to dwa pliki.
- Nazwa zaczynająca się od kropki jest **ukryta**: `.ssh`. `ls -a` ją pokazuje. Ukryte nie znaczy tajne, ale łatwo
  tam schować plik.

### Foldery, które warto znać

**Filesystem Hierarchy Standard** (FHS 3.0) daje te same foldery na prawie każdym komputerze z Linuksem:

| Folder | Co w nim jest | Dlaczego to ważne dla bezpieczeństwa |
|---|---|---|
| `/etc` | Ustawienia, w plikach tekstowych | Zmieniasz plik tutaj, zmieniasz system |
| `/home`, `/root` | Folder dla każdej osoby; `/root` to folder roota | Pliki, klucze SSH i historia powłoki |
| `/var/log` | Logi | Pierwsze miejsce, do którego się zagląda, gdy coś się stało |
| `/tmp`, `/var/tmp`, `/dev/shm` | Pliki tymczasowe | Pisać może tam każdy: ulubione miejsce, żeby coś podrzucić |
| `/usr/bin` | Programy | „Systemowy” program gdzie indziej jest dziwny |
| `/proc` | Każdy działający proces jako folder | Żywe dowody o każdym procesie |

Zwykły użytkownik może pisać tylko w kilku miejscach: w folderach tymczasowych, swoim folderze domowym i małym folderze
w `/run`. Właśnie tam atakujący, który dostał się do środka jako zwykły użytkownik, zostawia swoje pliki, dlatego
obrońcy zaglądają tam najpierw.

> [!NOTE]
> W Debianie 13 `/tmp` jest czyszczony przy każdym restarcie, a pliki, których nikt nie używał, znikają po 10 dniach
> (w `/var/tmp` po 30). Dowody żyją tam krótko.

Ustawienia to pliki tekstowe, a urządzenia to pliki w `/dev`: w Linuksie prawie wszystko jest plikiem. Dlatego te same
kilka narzędzi, `cat`, `grep` i `ls`, działa z prawie wszystkim.

## Użytkownicy, grupy i root

### Konta to wiersze w pliku tekstowym

Każde konto to jeden wiersz w `/etc/passwd`, pliku, który **może przeczytać każdy**, z siedmioma polami:

```
alex:x:1000:1000:Alex Example:/home/alex:/bin/bash
```

| Pole | Tutaj | Co oznacza |
|---|---|---|
| Nazwa | `alex` | Nazwa do logowania |
| Hasło | `x` | Skrót jest w `/etc/shadow` |
| UID | `1000` | Numer użytkownika: Linux sprawdza właśnie jego, nie nazwę |
| GID | `1000` | Grupa główna użytkownika |
| Komentarz | `Alex Example` | Zwykle imię i nazwisko |
| Folder domowy | `/home/alex` | Folder użytkownika |
| Powłoka | `/bin/bash` | Startuje przy logowaniu; `/usr/sbin/nologin` oznacza brak logowania |

Skróty (hashe) haseł leżą w **`/etc/shadow`**, którego zwykli użytkownicy nie mogą przeczytać. `$y$` oznacza
**yescrypt**, domyślny w Debianie od Debiana 11; `$6$` starszy **SHA-512 crypt**.

### UID: numer za nazwą

| UID | Kto |
|---|---|
| `0` | root. Każde konto z UID 0 ma moc roota, jakkolwiek się nazywa |
| `1`–`999` | Konta systemowe i usługowe, na przykład `www-data` |
| `1000` i więcej | Ludzie |

Drugie konto z UID 0 to klasyczna kryjówka. `id` pokazuje, kim jesteś:

```sh
id
```

```
uid=1000(alex) gid=1000(alex) groups=1000(alex),4(adm),27(sudo)
```

### Grupy, root i sudo

Użytkownicy należą do **grup**, wymienionych w `/etc/group`. Członkowie **sudo** (Debian, Ubuntu) albo **wheel** (Red
Hat, Fedora) mogą uruchamiać polecenia jako root, a **adm** czytać cały dziennik systemu.

root może przeczytać i zmienić każdy plik, dlatego codzienną pracę wykonuje się jako zwykły użytkownik:

- W **Ubuntu** hasło roota jest zablokowane. Pierwsze konto utworzone podczas instalacji należy do grupy **sudo**.
- **`sudo`** uruchamia jedno polecenie jako root, prosząc o **twoje własne** hasło. Kto może go używać, określa
  `/etc/sudoers`; edytuj go tylko przez `visudo`, który sprawdza błędy.
- **`sudo -l`** pokazuje, co wolno ci uruchamiać przez sudo. Atakujący uruchamiają je zaraz po wejściu.

<!-- pic: sudo -->

> [!ASIDE] Nowe sudo w Ubuntu
> Od Ubuntu 25.10 polecenie `sudo` dostarcza **sudo-rs**, bezpieczna pamięciowo nowa wersja napisana w języku
> programowania Rust przez Trifecta Tech Foundation. Nadal wpisujesz `sudo`, więc na tej stronie nic się nie zmienia,
> ale właśnie dlatego w Ubuntu 26.04 możesz zobaczyć „sudo-rs” w nazwach pakietów i komunikatach. Oryginalne sudo nadal
> jest, tylko jego programy mają w nazwie końcówkę `.ws`.

## Uprawnienia

### Jak czytać `ls -l`

Każdy plik ma **właściciela**, **grupę** i **tryb**: trzy zestawy bitów, dla właściciela, dla grupy i dla wszystkich
pozostałych. Każdy zestaw mówi, kto może **r**ead, czyli czytać, **w**rite, czyli zmieniać, albo e**x**ecute, czyli
wykonywać plik.

<!-- pic: lsl -->

W przypadku **folderu** **r** pozwala zobaczyć nazwy w środku. **w** pozwala tworzyć i usuwać w nim pliki, nawet te,
których sam nie możesz zmieniać. **x** pozwala do niego wejść.

### Tryby jako liczby

Każda litera ma wartość: **r = 4, w = 2, x = 1**. Zsumuj je dla każdego zestawu, a dostaniesz trzy cyfry:

| Tryb | Litery | Typowe zastosowanie |
|---|---|---|
| `755` | `rwxr-xr-x` | Programy: uruchamia każdy, zmienia tylko właściciel |
| `644` | `rw-r--r--` | Zwykłe pliki: właściciel edytuje, wszyscy czytają |
| `600` | `rw-------` | Pliki prywatne, na przykład klucze SSH |
| `700` | `rwx------` | Prywatne foldery, na przykład `~/.ssh` |
| `1777` | `rwxrwxrwt` | `/tmp`: zapisują wszyscy, bit sticky chroni każdy plik |
| `777` | `rwxrwxrwx` | Zmienić może każdy: prawie zawsze błąd |

`chmod` zmienia tryb, a `chown` właściciela:

```sh
chmod 600 ~/.ssh/id_ed25519
chmod u+x backup.sh
sudo chown alex:alex report.txt
```

### Trzy specjalne bity

- **setuid** (`4000`, `s`): program działa **jako właściciel pliku**, a nie jako ty. Tego potrzebuje `passwd`, żeby
  zmienić `/etc/shadow`.
- **setgid** (`2000`): to samo dla grupy.
- **bit sticky** (`1000`, `t`): we wspólnym folderze usunąć plik może tylko jego właściciel (albo właściciel folderu,
  albo root).

Program z setuid roota, który ma błąd albo może uruchamiać inne polecenia, rozdaje roota. Atakujący szukają takich w
pierwszej kolejności (ATT&CK T1548.001), więc szukaj ich i ty:

```sh
find / -perm -4000 -type f 2>/dev/null
```

W `/usr/bin` niewielkiej instalacji Ubuntu 24.04 jest ich dziesięć, na przykład `passwd` i `sudo`. Nowy taki plik,
zwłaszcza w `/tmp` albo folderze domowym, wymaga wyjaśnienia.

> [!WARNING]
> `chmod 777` „naprawia” błąd uprawnień, pozwalając wszystkim zmieniać plik. Jeśli root kiedykolwiek go uruchomi, każdy
> może uruchomić własny kod jako root.

## Procesy

### Co ma proces

**Proces** to działający program. Każdy ma **PID** (identyfikator procesu), rodzica (**PPID**), **użytkownika**, jako
który działa, i wiersz poleceń. PID 1 to **systemd**, który uruchamia całą resztę. PID 2, **kthreadd**, uruchamia
własnych pomocników jądra, czyli **wątki jądra**, które `ps` pokazuje w nawiasach kwadratowych: `[kworker/0:1]`.

### Jak je zobaczyć

```sh
ps -ef
ps -ef --forest
top
```

`ps -ef` wypisuje wszystkie procesy; `--forest` rysuje je jako drzewo: kto uruchomił kogo. `top` pokazuje na żywo te
najbardziej zajęte.

<!-- pic: ptree -->

### Zaglądamy do `/proc`

Każdy proces ma folder `/proc/<PID>`. Jego **`exe`** to dowiązanie do pliku programu. Jeśli plik usunięto (częsta
sztuczka złośliwego oprogramowania), dowiązanie kończy się na ` (deleted)`, a dopóki proces działa, wciąż możesz
stamtąd skopiować plik. Program może podrobić nazwę, którą pokazuje `ps`; dowiązanie `exe`, prowadzone przez jądro,
nadal wskazuje prawdziwy plik.

### Jak zatrzymać proces: sygnały

`kill` wysyła procesowi **sygnał**:

| Sygnał | Numer | O co prosi |
|---|---|---|
| SIGTERM | 15 | „Proszę, zakończ się”: domyślny; program może go zignorować |
| SIGINT | 2 | To wysyła Ctrl+C |
| SIGKILL | 9 | Zakończ się natychmiast. Nie da się go zignorować |

```sh
kill 2290
kill -9 2290
```

> [!TIP]
> W dochodzeniu nie spiesz się z `kill -9`: pamięć procesu i usunięty plik znikną razem z nim. Najpierw zbierz dowody.

## Usługi i systemd

### Jednostki

**Usługa** to program działający w tle, zwykle od rozruchu. **systemd** opisuje każdą w małym pliku tekstowym, czyli
**jednostce** (unit), na przykład `ssh.service`. Jednostka w `/etc/systemd/system` wygrywa z jednostką pakietu o tej
samej nazwie w `/usr/lib/systemd/system`.

<!-- pic: unit -->

```sh
systemctl status ssh
systemctl list-units --type=service --state=running
systemctl list-unit-files --state=enabled
sudo systemctl enable ssh
systemctl list-timers
```

`status` pokazuje, czy usługa działa, `enable` sprawia, że startuje przy każdym rozruchu, a **timer** uruchamia usługę
według harmonogramu. Jednostka serwera SSH nazywa się `ssh` w Debianie i Ubuntu oraz `sshd` w Red Hacie i Fedorze.

### cron

Starszy **cron** wciąż jest popularny. Każdy wiersz **crontaba** ma pięć pól czasu i polecenie:

```
# minute  hour  day of month  month  day of week   command
  30      2     *             *      *             /usr/local/bin/backup.sh
  @reboot                                          /home/alex/start.sh
```

Pierwszy wiersz działa codziennie o 02:30 (`*` znaczy „każdy”), drugi przy każdym rozruchu. `crontab -l` pokazuje twój
crontab; root może przeczytać każdy: `sudo crontab -l -u alex`.

### Gdzie programy uruchamiają się same

Usługi, timery, cron i pliki startowe powłoki przywracają program po każdym restarcie. Atakujący używają ich jako
**mechanizmów przetrwania (persistence)**, tak jak usług i kluczy Run w Windowsie.

<!-- pic: persist -->

## Menedżery pakietów

Programy przychodzą jako **pakiety** z podpisanych **repozytoriów** dystrybucji, a instaluje je **menedżer pakietów**.

| Rodzina | Pliki pakietów | Narzędzia | Kto używa |
|---|---|---|---|
| Debian | `.deb` | `apt`, `dpkg` | Debian, Ubuntu, Kali |
| Red Hat | `.rpm` | `dnf`, `rpm` | RHEL, Fedora |
| Alpine | `.apk` | `apk` | Alpine Linux |

```sh
sudo apt update
sudo apt upgrade
sudo apt install nmap
```

`update` pobiera najnowszą listę, `upgrade` instaluje nowsze wersje, `install` dodaje pakiet. Pakiet instaluje się z
mocą roota, więc dodanie cudzego repozytorium oznacza powierzenie jego autorowi roota. Menedżer pakietów pamięta też,
który pakiet położył każdy plik i gdzie:

```sh
dpkg -S /usr/bin/ls
sudo dpkg --verify coreutils
```

`dpkg -S` podaje pakiet, z którego pochodzi plik: `coreutils: /usr/bin/ls`. Program w `/usr/bin`, który nie należy do
żadnego pakietu, zasługuje na bliższe spojrzenie. `dpkg --verify` nic nie wypisuje, gdy pliki zgadzają się z sumami
kontrolnymi z instalacji; `??5??????` oznacza, że zmieniła się zawartość. W Red Hacie i Fedorze: `rpm -qf` i `rpm -V`.

> [!WARNING]
> Atakujący z prawami roota zmieni też bazę pakietów, więc czysty `--verify` znaczy „nic oczywistego”, a nie
> „bezpiecznie”.

## Logi: gdzie leżą

### Dwa rodzaje logów

- **Dziennik systemd** (journal) zbiera komunikaty jądra i każdej usługi. Czyta się go poleceniem **`journalctl`**.
- **Pliki tekstowe w `/var/log`** pisze **rsyslog**. Czyta się je za pomocą `less`, `tail` i `grep`.

Od Debiana 12 rsyslog **nie jest instalowany domyślnie**, więc Debian ma tylko dziennik systemd. Red Hat ma oba.

| Co | Debian i Ubuntu z rsyslogiem | Red Hat (RHEL) |
|---|---|---|
| Logowania, SSH i inne komunikaty bezpieczeństwa | `/var/log/auth.log` | `/var/log/secure` |
| Prawie cała reszta | `/var/log/syslog` | `/var/log/messages` |
| Zainstalowane pakiety | `/var/log/dpkg.log`, `/var/log/apt/history.log` | |

### Jak czytać dziennik systemd

```sh
journalctl -u ssh --since today
journalctl -f
journalctl -b -p err
```

`-u` wybiera jedną jednostkę, `--since` czas, `-f` śledzi nowe komunikaty, a `-b -p err` pokazuje błędy bieżącego
rozruchu. Do czytania całego dziennika potrzebny jest root albo grupa taka jak **adm**.

<!-- pic: logline -->

> [!NOTE]
> Od OpenSSH 9.8 (2024) wiele komunikatów o logowaniu przez SSH pochodzi od **`sshd-session`**, a od 10.0 (2025)
> część od **`sshd-auth`**. Wyszukiwanie samego `sshd` może je przegapić.

**`~/.bash_history`** przechowuje polecenia wpisane przez użytkownika. Własną historię może wyczyścić każdy, więc brak
historii to też trop.

## Codzienne polecenia

| Polecenie | Co robi | Przykład |
|---|---|---|
| `pwd` | Pokazuje, gdzie jesteś | `pwd` |
| `ls` | Zawartość folderu: `-l` szczegóły, `-a` ukryte pliki | `ls -la ~` |
| `cd` | Zmienia folder | `cd /var/log` |
| `cat`, `less` | Wypisuje plik albo go przewija | `less /etc/passwd` |
| `tail` | Ostatnie wiersze; `-f` śledzi rosnący plik | `tail -f auth.log` |
| `grep` | Wiersze zawierające tekst: `-i` bez względu na wielkość liter | `grep -i error syslog` |
| `find` | Pliki według nazwy, właściciela, wieku albo trybu | `find /tmp -type f` |
| `cp`, `mv`, `rm` | Kopiuje, przenosi, usuwa | `cp a.txt b.txt` |
| `man` | Podręcznik polecenia | `man grep` |

Prawdziwa siła tkwi w łączeniu poleceń: `|` (**potok**, pipe) przekazuje wynik jednego polecenia następnemu. Ten wiersz
liczy nieudane hasła SSH dla każdego adresu od północy:

```sh
journalctl -u ssh --since today | grep 'Failed password' | grep -o 'from [0-9.]*' | sort | uniq -c | sort -rn | head -5
```

```
   1790 from 203.0.113.50
     61 from 198.51.100.23
     22 from 198.51.100.77
```

Od lewej do prawej: komunikaty SSH, tylko nieudane hasła, tylko adres, sortowanie, liczenie, największe najpierw,
pierwsza piątka. (Liczby są zmyślone.)

> [!WARNING]
> `rm` nie ma cofania, a `rm -r` usuwa cały folder. Przeczytaj dwa razy każde polecenie z `sudo` albo `rm`, zanim
> naciśniesz Enter.

## SSH: logowanie z innego miejsca

**SSH** (Secure Shell) daje ci zaszyfrowaną powłokę na innym komputerze, na **porcie TCP 22**. Klient to `ssh`, serwer
to `sshd`; w Linuksie oba prawie zawsze pochodzą z **OpenSSH**.

```sh
ssh alex@203.0.113.10
```

ssh zapisuje **klucz hosta** każdego serwera w `~/.ssh/known_hosts` i głośno ostrzega, jeśli kiedykolwiek się zmieni:
ktoś może udawać twój serwer. **Para kluczy** jest lepsza niż hasło: serwer trzyma tylko twój klucz publiczny, którym
nikt się nie zaloguje.

```sh
ssh-keygen -t ed25519
```

To tworzy `~/.ssh/id_ed25519` (prywatny, tryb `600`) i `id_ed25519.pub` (publiczny), który dodajesz do
`~/.ssh/authorized_keys` na serwerze.

<!-- pic: ssh -->

Ustawienia serwera są w `/etc/ssh/sshd_config`:

| Ustawienie | Domyślnie w OpenSSH | Co oznacza |
|---|---|---|
| `PermitRootLogin` | `prohibit-password` | root może logować się kluczem, nigdy hasłem |
| `PasswordAuthentication` | `yes` | Hasła są dozwolone, więc można je zgadywać |
| `PubkeyAuthentication` | `yes` | Logowanie kluczem jest dozwolone |

`sudo sshd -T` wypisuje, czego serwer naprawdę używa. Serwer, który przyjmuje hasła z internetu, dostaje próby ich
zgadywania przez cały dzień (ATT&CK T1110.001).

## Jak to wygląda w pracy

Zmyślone sprawdzenie serwera WWW po alercie o „wielu nieudanych logowaniach przez SSH”. Każdy wiersz to jedno polecenie
i jego odpowiedź:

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

1. **1 873 nieudane hasła:** ktoś zgaduje. Samo w sobie to szum tła.
2. **Jedno `Accepted password` dla deploy** z tego samego adresu: jedna próba się udała.
3. **`[kworker/0:2]`, który należy do deploy i ma rodzica 1:** prawdziwe wątki jądra należą do roota i pochodzą od
   kthreadd. To program przebrany za wątek jądra (ATT&CK T1036.004).
4. **Jego plik to `/dev/shm/.k (deleted)`:** wciąż jest w `/proc/2290/exe`. Skopiuj go teraz.
5. **`@reboot` w crontabie deploy:** druga kopia startuje przy każdym rozruchu (ATT&CK T1053.003).
6. **`authorized_keys` zmieniony o 09:44:** najpewniej to klucz atakującego (ATT&CK T1098.004), więc sama zmiana hasła
   go nie wyrzuci.

Gdzie to się przydaje:

- **SOC:** w kilka minut zdecydować, czy logowanie było udanym zgadnięciem.
- **Reagowanie na incydenty:** zebrać procesy, pliki z `/proc`, logi i crontaby, zanim ktoś zrestartuje maszynę.
- **Testy penetracyjne:** za zgodą zacząć od `id`, `sudo -l` i szukania plików z setuid.
- **Inżynieria wykrywania:** alarmować o nowych plikach z setuid, jednostkach i wierszach crontaba oraz o programach w
  `/tmp` albo `/dev/shm`.

## Spróbuj samodzielnie

Każde polecenie tutaj tylko czyta, oprócz `ssh-keygen`, które tworzy dwa pliki, które potem usuniesz.

> [!NOTE]
> Polecenia i ich wyniki są tu podane tak, jak pokazuje je system po angielsku. Jeśli twój system jest po polsku,
> niektóre komunikaty i daty w wynikach mogą być przetłumaczone.

### Otwórz terminal Linuksa

<!-- for: windows -->

Użyj WSL 2: uruchamia prawdziwe Ubuntu wewnątrz Windowsa, razem z systemd. Potem otwórz **Ubuntu** z menu Start.
<!-- guide: set-up-wsl2-ubuntu -->

<!-- for: macos -->

macOS to nie Linux: nie ma w nim systemd, apt ani `/proc`. Użyj maszyny wirtualnej z Linuksem, na przykład Kali w UTM.
<!-- guide: set-up-kali-utm -->

<!-- for: linux -->

Otwórz aplikację Terminal albo maszynę wirtualną z Kali, żeby ćwiczyć tam, gdzie nic nie zepsujesz
([Pierwsze kroki w laboratorium](/pl/lab/start/)).
<!-- guide: set-up-kali-virtualbox, set-up-kali-vmware -->

<!-- /for -->

### Kim jesteś i do czego masz dostęp

```sh
pwd
ls -la ~
id
ls -l /etc/passwd /etc/shadow
ls -ld /tmp
sudo -l
find /usr/bin -perm -4000 -type f
```

Czy sudo jest wśród twoich grup? Kto może czytać `/etc/shadow`? Znajdź `t` w trybie `/tmp`. Ile jest programów z
setuid?

### Co działa i co uruchamia się samo

```sh
ps -ef --forest | less
ls -l /proc/$$/exe
systemctl list-units --type=service --state=running
systemctl list-timers
crontab -l
```

W drzewie znajdź swoją powłokę i przejdź w górę po jej rodzicach. `/proc/$$/exe` to plik programu twojej własnej
powłoki.

### Pakiety i logi

```sh
dpkg -S /usr/bin/ls
sudo dpkg --verify coreutils
ls /var/log
sudo journalctl -b -p err
```

Z którego pakietu pochodzi `ls`? Masz `auth.log` czy tylko dziennik systemd? (W Fedorze: `rpm -qf`.)

### Utwórz klucz SSH

```sh
ssh-keygen -t ed25519 -f ~/practice_key -C practice
ls -l ~/practice_key ~/practice_key.pub
rm ~/practice_key ~/practice_key.pub
```

Gdy padnie pytanie o hasło do klucza, naciśnij dwa razy Enter. Dlaczego klucz prywatny ma `-rw-------`, a publiczny
`-rw-r--r--`?

## Sprawdź się

Spróbuj odpowiedzieć, zanim rozwiniesz każdą odpowiedź.

<!-- pic: quiz -->

## Dowiedz się więcej

- **[OverTheWire: Bandit](https://overthewire.org/wargames/bandit/)**: darmowa gra dla początkujących, w którą gra się
  przez SSH za pomocą `ls`, `cat`, `find` i `grep`. Po angielsku.
- **[Linux Foundation: Introduction to Linux (LFS101)](https://training.linuxfoundation.org/training/introduction-to-linux/)**:
  darmowy kurs we własnym tempie. Po angielsku.
- **[Darmowa ścieżka nauki TryHackMe](https://tryhackme.com/resources/blog/free_path)**: obejmuje darmowy pokój Linux
  Fundamentals Part 1. Po angielsku.
- **[Projekt Linux man-pages](https://man7.org/linux/man-pages/)**: strony podręcznika online. Po angielsku.
