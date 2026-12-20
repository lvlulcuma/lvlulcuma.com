---
# Roadmap topic. Its title and summary show on every job page that lists "linux-basics" in learn.yml.
# The text under the dashes is the topic's own page: lvlulcuma.com/ua/roadmap/topics/linux-basics/
# How these pages are written: docs/claude/roadmap-topic.md
title: "Основи Linux"
summary: "Файлова система, користувачі й права доступу, процеси та служби, менеджери пакетів, де зберігаються журнали (/var/log), і щоденні команди оболонки: ls, cd, grep, cat, tail, ps, ssh."
date: 2026-11-15
revisions:
  - date: 2026-12-19
    note: "Коротше й простіше: 15 хвилин замість 32."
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
    title: "ls -l /usr/bin/passwd, частина за частиною"
    lead: ["-rwsr-xr-x 1 root root 64152 May 30 2024 /usr/bin/passwd", "з одного комп'ютера з Ubuntu; розмір і дата у вас будуть інші"]
    head: ["Частина", "Що означає"]
    rows:
      - ["<code>-</code>", "Тип файлу: звичайний файл. <code>d</code> означав би каталог (теку), <code>l</code> — посилання"]
      - ["<code>rws</code>", "Власник може читати, змінювати й запускати. <code>s</code> замість <code>x</code> — це setuid: програма працює від імені власника"]
      - ["<code>r-x</code>", "Група може читати й запускати"]
      - ["<code>r-x</code>", "Усі інші можуть читати й запускати"]
      - ["<code>1</code>", "Скільки імен (жорстких посилань) має файл"]
      - ["<code>root root</code>", "Власник, потім група"]
      - ["<code>64152</code>", "Розмір у байтах"]
      - ["<code>May 30 2024</code>", "Коли востаннє змінювався вміст"]
    mark: 2
    caption: "Запустити <code>passwd</code> може будь-хто, і завдяки <code>s</code> він працює від імені root. Саме так він може записати ваш новий пароль у <code>/etc/shadow</code> — файл, який ви навіть прочитати не можете."
  # What happens when a normal user types sudo.
  sudo:
    kind: route
    stages:
      - where: "Ви вводите sudo apt update"
        steps: ["sudo питає ваш власний пароль, а не пароль root"]
      - where: "sudo перевіряє правила"
        steps: ["У /etc/sudoers: чи може ваш обліковий запис або одна з ваших груп виконати це?"]
      - where: "apt працює"
        steps: ["Від імені root, користувача 0", "Ваша оболонка лишається вашою: сили root мала лише ця одна команда"]
    caption: "Якщо правила цього не дозволяють, sudo відмовляє, і від імені root нічого не запускається. Хто може позичати сили root, вказано в <code>/etc/sudoers</code>, зазвичай через групу: <code>sudo</code> у Debian і Ubuntu, <code>wheel</code> у Red Hat."
  # Parent and child pairs on Linux: what's normal, what needs an explanation.
  ptree:
    kind: cards
    cards:
      - title: "Нормально"
        text: "Пари, які ви побачите на будь-якому здоровому сервері."
        tags: ["sshd → sshd-session → bash", "kthreadd (PID 2) → [kworker/0:1]", "systemd (PID 1) → cron → sh"]
      - title: "Потребує пояснення"
        text: "Не завжди атака, але й не те, що можна пропустити повз увагу."
        tags: ["nginx → sh → curl", "[kworker/0:2], чий батько — не PID 2", "програма, що працює з /tmp або /dev/shm", "/proc/PID/exe із (deleted) у кінці"]
    caption: "Ім'я у квадратних дужках нічого не доводить: будь-яка програма може назватися <code>[kworker]</code>. Її батьківський процес, її користувач і її файл у <code>/proc</code> скажуть набагато більше."
  # A made-up unit file, line by line.
  unit:
    kind: window
    title: "/etc/systemd/system/backup-agent.service (вигаданий)"
    head: ["Рядок", "Що робить"]
    rows:
      - ["<code>[Unit]</code>", "Починає розділ, що описує юніт"]
      - ["<code>Description=Nightly backup agent</code>", "Назва, яку показує <code>systemctl status</code>"]
      - ["<code>[Service]</code>", "Починає розділ про те, як його запускати"]
      - ["<code>ExecStart=/opt/backup-agent/bin/agent</code>", "Програма, яку запускає systemd"]
      - ["<code>User=backup</code>", "Обліковий запис, від імені якого вона працює. Без цього рядка системна служба працює від імені root"]
      - ["<code>Restart=on-failure</code>", "Запустити знову, якщо вона впала або завершилася з помилкою"]
      - ["<code>[Install]</code>", "Починає розділ, який читає <code>systemctl enable</code>"]
      - ["<code>WantedBy=multi-user.target</code>", "enable прив'язує юніт сюди, тож він запускається при кожному завантаженні"]
    mark: 4
    caption: "Щоб оцінити службу, прочитайте три рядки: що вона запускає (<code>ExecStart</code>), від чийого імені (<code>User</code>) і чи стартує під час завантаження (<code>WantedBy</code>, якщо її ввімкнено)."
  # The first places to check for anything that starts by itself, with their ATT&CK technique.
  persist:
    kind: cards
    layout: rows
    cards:
      - title: "Служби systemd"
        text: "Файл юніта, ввімкнений для запуску при кожному завантаженні, зазвичай від імені root. Щоб створити загальносистемний, потрібен root."
        tags: ["/etc/systemd/system", "~/.config/systemd/user", "ATT&CK T1543.002"]
      - title: "Таймери systemd"
        text: "Юніт .timer, що запускає службу за розкладом, як заплановане завдання у Windows."
        tags: ["systemctl list-timers", "ATT&CK T1053.006"]
      - title: "cron"
        text: "Рядок у crontab запускає команду в певний час або при кожному завантаженні з @reboot. Свій crontab може мати кожен користувач."
        tags: ["crontab -l", "/etc/crontab", "/etc/cron.d", "ATT&CK T1053.003"]
      - title: "Файли запуску оболонки"
        text: "Команди в .bashrc або .profile виконуються щоразу, коли цей користувач відкриває оболонку. Для зміни власних root не потрібен."
        tags: ["~/.bashrc", "/etc/profile", "ATT&CK T1546.004"]
      - title: "SSH authorized_keys"
        text: "Ще один рядок тут — і хтось може входити зі своїм ключем, без жодного пароля."
        tags: ["~/.ssh/authorized_keys", "ATT&CK T1098.004"]
    caption: "Перші п'ять місць, які варто перевірити, коли шукаєте те, що запускається само або впускає когось назад."
  # One made-up journal line from the SSH server, piece by piece.
  logline:
    kind: window
    title: "Один вхід через SSH у журналі (вигаданий)"
    lead: ["Nov 12 09:41:09 web-01 sshd-session[2211]: Accepted password for deploy from 203.0.113.50 port 51562 ssh2", "так його показує journalctl"]
    head: ["Частина", "Що означає"]
    rows:
      - ["<code>Nov 12 09:41:09</code>", "Коли це сталося, за місцевим часом комп'ютера. Без року"]
      - ["<code>web-01</code>", "Ім'я комп'ютера"]
      - ["<code>sshd-session[2211]</code>", "Програма та її PID: SSH-сервер (до OpenSSH 9.8 — <code>sshd</code>)"]
      - ["<code>Accepted password</code>", "Вхід вдався, за паролем. Вхід за ключем пише <code>Accepted publickey</code>"]
      - ["<code>for deploy</code>", "Обліковий запис"]
      - ["<code>from 203.0.113.50 port 51562</code>", "Звідки: адреса та її порт"]
    mark: 4
    caption: "Після сотень невдалих спроб із тієї самої адреси саме цей рядок важить: тепер хтось має оболонку від імені <code>deploy</code>."
  # SSH keys: what lives where, and what proves what.
  ssh:
    kind: route
    stages:
      - where: "На вашому комп'ютері"
        steps: ["ssh-keygen створює два файли: id_ed25519 (закритий ключ) та id_ed25519.pub (відкритий)", "Закритий ключ ніколи не залишає ваш комп'ютер"]
      - where: "На сервері"
        steps: ["Ваш відкритий ключ додають у ~/.ssh/authorized_keys вашого облікового запису там", "Власний ключ хоста сервера доводить, що це та машина, яку ви мали на увазі"]
      - where: "Під час підключення"
        steps: ["ssh порівнює ключ хоста з known_hosts і попереджає, якщо він змінився", "Ваш ssh підписує закритим ключем, а сервер перевіряє підпис відкритим", "Жоден пароль не йде мережею"]
    caption: "Хто може додати рядок в <code>authorized_keys</code>, той може входити від імені цього облікового запису. Тому його люблять зловмисники (ATT&amp;CK T1098.004) і тому його перевіряють захисники."
  quiz:
    kind: questions
    items:
      - q: "<code>ls -ld /tmp</code> показує <code>drwxrwxrwt</code>. Що робить <code>t</code> і навіщо він <code>/tmp</code>?"
        a: "Це sticky-біт. Створювати файли в <code>/tmp</code> може кожен, але видаляти чи перейменовувати файл може лише його власник (або власник теки, або root). Без нього будь-який користувач міг би видаляти тимчасові файли всіх інших."
      - q: "<code>/etc/shadow</code> має <code>-rw-r----- root shadow</code>. Чи може alex, який не входить до групи shadow, його прочитати? Який це режим числом?"
        a: "Ні. Власник (root) може читати й змінювати, група (shadow) — читати, усі інші не мають нічого. Це 640: 4+2, 4, 0."
      - q: "crontab root щоночі запускає <code>/opt/scripts/cleanup.sh</code>, а <code>ls -l</code> показує його як <code>-rwxrwxrwx</code>. Чому це серйозно?"
        a: "Будь-хто на комп'ютері може змінити скрипт, і все, що туди допишуть, виконається від імені root під час наступного запуску. Файл, який запускає root, має бути доступний для запису лише root."
      - q: "Процес <code>[kworker/0:2]</code> працює від імені deploy з батьківським PID 1, а <code>/proc/2290/exe</code> вказує на <code>/dev/shm/.k (deleted)</code>. Це потік ядра чи ні?"
        a: "Ні. Справжні потоки ядра належать root, їх запускає kthreadd (PID 2), і вони не мають файлу програми. Це програма, яка позичила довірене ім'я (ATT&amp;CK T1036.004) і видалила власний файл. Поки вона працює, її ще можна скопіювати з <code>/proc/2290/exe</code>, тож зробіть це, перш ніж її зупиняти."
      - q: "<code>kill 2290</code> не зупиняє процес: він перехоплює сигнал і працює далі. Що можна надіслати натомість і в чому підступ?"
        a: "<code>kill -9 2290</code> надсилає SIGKILL, який не можна перехопити, заблокувати чи проігнорувати. Підступ: програма не встигне прибрати за собою, а під час розслідування зникне все, що було лише в її пам'яті, тож спершу зберіть докази."
      - q: "SSH попереджає, що ключ хоста сервера змінився. Що могло статися і що робити?"
        a: "Сервер могли перевстановити або видати йому нові ключі — або хтось став між вами й ним. Саме тому ssh вимикає вхід за паролем для цього підключення. Перш ніж видаляти старий ключ із <code>known_hosts</code>, уточніть у того, хто обслуговує сервер."
      - q: "На сервері з Debian 13 немає <code>/var/log/auth.log</code>. Куди поділися повідомлення про входи?"
        a: "У журнал systemd. Починаючи з Debian 12, rsyslog — програма, що пише ці текстові файли, — не встановлюється за замовчуванням. Читайте їх через <code>journalctl</code>, наприклад <code>journalctl -u ssh</code>."
      - q: "<code>sudo dpkg --verify coreutils</code> виводить <code>??5??????   /usr/bin/ls</code>. Що це вам каже і чого не доводить?"
        a: "Вміст файлу більше не збігається з контрольною сумою, яку записав пакет: хтось або щось змінив <code>ls</code>. Варто придивитися. Але dpkg називає це перевіркою цілісності, а не перевіркою безпеки: зловмисник із правами root може змінити й саму базу, тож чистий результат не доводить, що файл безпечний."
      - q: "alex виконує <code>sudo -l</code> і бачить <code>(ALL : ALL) ALL</code>. Що це означає, якщо зловмисник викраде пароль alex?"
        a: "alex може виконати будь-яку команду від імені будь-якого користувача, зокрема root. З паролем зловмисник стає root однією командою <code>sudo</code>. Тому <code>sudo -l</code> — серед перших команд, які виконують зловмисники, і тому захисники тримають групу sudo маленькою."
---

## Коротко

Уявіть комп'ютер із Linux як велику бібліотеку.

- Кожна полиця й книжка входить до однієї мапи, що починається від вхідних дверей, `/`, — це **файлова система**.
- Кожен має **читацький квиток** із номером — це **користувач** і його **UID**.
- На кожній книжці є етикетка: що з нею може робити її **власник**, її **група** і **всі інші** — читати, змінювати
  чи запускати. Це **права доступу**.
- Один квиток відчиняє всі двері — **root**, номер 0. Працівники позичають його сили на одну справу за раз через
  **sudo**.

<mark>У Linux майже все — файл в одному дереві, що починається з `/`, і кожен файл і кожен процес належить якомусь
користувачеві. Три набори прав на читання, запис і виконання вирішують, хто що може, а root, користувач 0, може майже
все.</mark> Майже все, що захисники перевіряють на сервері з Linux, зводиться до трьох запитань: хто я, до чого маю
доступ і що запускається само?

Дочитавши, ви зможете:

- орієнтуватися у файловій системі та її головних теках;
- прочитати `/etc/passwd`, пояснити, що таке UID, і сказати, хто може користуватися `sudo`;
- прочитати `ls -l` і режими на зразок 755 і помітити ризикований файл із setuid;
- переглянути процеси й служби та місця, звідки програми запускаються самі;
- з'ясувати, звідки взялася програма, і знайти журнали та шукати в них;
- поєднувати щоденні команди через конвеєри й входити через SSH за ключем.

## Слова, які знадобляться

- **Ядро** (kernel) — серцевина системи, яка запускає програми й спілкується з обладнанням.
- **Дистрибутив** — ядро разом із програмами, готове до встановлення: Ubuntu, Debian, Red Hat Enterprise Linux (RHEL),
  Fedora, Kali.
- **Оболонка** (shell) — програма у вікні термінала, яка читає ваші команди, зазвичай **bash**.
- **Демон** (daemon) — програма, що працює у фоні, часто з назвою на «d»: `sshd`.

> [!NOTE]
> Приклади — з Ubuntu 26.04 LTS (квітень 2026 року) і Debian 13 (серпень 2025 року). Ubuntu і Kali побудовані на
> Debian, тож те, що працює в одній системі, здебільшого працює й в інших.

## Файлова система

### Одне дерево від `/`

У Windows є літери дисків, а в Linux — одне дерево. Усе звисає з його верхівки, `/`, і з неї ж починається адреса
файлу, його **шлях**: `/home/alex/notes.txt`. `~` — ваша домашня тека, а `..` — тека рівнем вище.

- Імена **чутливі до регістру**: `Report.txt` і `report.txt` — два файли.
- Ім'я, що починається з крапки, — **приховане**: `.ssh`. `ls -a` його показує. Прихований не означає секретний, але
  файл там легко сховати.

### Теки, які варто знати

**Стандарт ієрархії файлової системи** (Filesystem Hierarchy Standard, FHS 3.0) дає ті самі теки майже на кожному
комп'ютері з Linux:

| Тека | Що в ній | Чому це важливо для безпеки |
|---|---|---|
| `/etc` | Налаштування, текстовими файлами | Змінили файл тут — змінили систему |
| `/home`, `/root` | Тека для кожної людини; `/root` — тека root | Файли, ключі SSH та історія оболонки |
| `/var/log` | Журнали | Перше місце, куди дивляться після того, як щось сталося |
| `/tmp`, `/var/tmp`, `/dev/shm` | Тимчасові файли | Писати туди може кожен: улюблене місце, щоб щось підкинути |
| `/usr/bin` | Програми | «Системна» програма деінде — це дивно |
| `/proc` | Кожен запущений процес як тека | Живі докази про кожен процес |

Звичайний користувач може писати лише в кілька місць: тимчасові теки, свою домашню теку й невелику теку в `/run`.
Саме туди кладе свої файли зловмисник, який потрапив усередину як звичайний користувач, тому захисники першими
дивляться туди.

> [!NOTE]
> У Debian 13 `/tmp` очищається при кожному перезавантаженні, а файли, якими ніхто не користувався, видаляються через
> 10 днів (у `/var/tmp` — через 30). Докази там живуть недовго.

Налаштування — це текстові файли, а пристрої — файли в `/dev`: у Linux майже все — файл. Тому ті самі кілька
інструментів, `cat`, `grep` і `ls`, працюють майже з усім.

## Користувачі, групи та root

### Облікові записи — це рядки в текстовому файлі

Кожен обліковий запис — це один рядок у `/etc/passwd`, файлі, який **може прочитати кожен**, із сімома полями:

```
alex:x:1000:1000:Alex Example:/home/alex:/bin/bash
```

| Поле | Тут | Що означає |
|---|---|---|
| Ім'я | `alex` | Ім'я для входу |
| Пароль | `x` | Хеш лежить у `/etc/shadow` |
| UID | `1000` | Номер користувача: Linux перевіряє саме його, а не ім'я |
| GID | `1000` | Основна група користувача |
| Коментар | `Alex Example` | Зазвичай повне ім'я |
| Домашня тека | `/home/alex` | Тека користувача |
| Оболонка | `/bin/bash` | Запускається під час входу; `/usr/sbin/nologin` — входу немає |

Хеші паролів лежать у **`/etc/shadow`**, який звичайні користувачі прочитати не можуть. `$y$` позначає **yescrypt**,
типовий метод Debian починаючи з Debian 11; `$6$` — старіший **SHA-512 crypt**.

### UID: номер за іменем

| UID | Хто |
|---|---|
| `0` | root. Будь-який обліковий запис із UID 0 має сили root, хоч би як він називався |
| `1`–`999` | Системні та службові облікові записи, як-от `www-data` |
| `1000` і більше | Люди |

Другий обліковий запис з UID 0 — класична схованка. `id` показує, хто ви:

```sh
id
```

```
uid=1000(alex) gid=1000(alex) groups=1000(alex),4(adm),27(sudo)
```

### Групи, root і sudo

Користувачі входять до **груп**, перелічених у `/etc/group`. Члени **sudo** (Debian, Ubuntu) або **wheel** (Red Hat,
Fedora) можуть виконувати команди від імені root, а **adm** — читати весь системний журнал.

root може прочитати й змінити будь-який файл, тому щоденну роботу роблять від імені звичайного користувача:

- В **Ubuntu** пароль root заблоковано. Перший обліковий запис, створений під час встановлення, входить до групи
  **sudo**.
- **`sudo`** виконує одну команду від імені root, попросивши **ваш власний** пароль. Хто може ним користуватися,
  вказано в `/etc/sudoers`; редагуйте його лише через `visudo`, який перевіряє помилки.
- **`sudo -l`** показує, що вам дозволено запускати через sudo. Зловмисники виконують її одразу, як потрапили в
  систему.

<!-- pic: sudo -->

> [!ASIDE] Новий sudo в Ubuntu
> Починаючи з Ubuntu 25.10, команду `sudo` надає **sudo-rs** — безпечна щодо пам'яті переробка мовою програмування
> Rust від Trifecta Tech Foundation. Ви все одно вводите `sudo`, тож на цій сторінці нічого не змінюється, але саме
> тому в Ubuntu 26.04 можна побачити «sudo-rs» у назвах пакетів і повідомленнях. Оригінальний sudo нікуди не дівся,
> лише його програми перейменовано із закінченням `.ws`.

## Права доступу

### Як читати `ls -l`

Кожен файл має **власника**, **групу** і **режим** — три набори бітів: для власника, для групи й для всіх інших.
Кожен набір каже, хто може **r**ead — читати, **w**rite — змінювати або e**x**ecute — виконувати файл.

<!-- pic: lsl -->

Для **теки** **r** дозволяє переглянути імена всередині. **w** дозволяє створювати й видаляти в ній файли, навіть ті,
які ви самі змінювати не можете. **x** дозволяє в неї зайти.

### Режими числами

Кожна літера має значення: **r = 4, w = 2, x = 1**. Додайте їх для кожного набору — і отримаєте три цифри:

| Режим | Літери | Типове застосування |
|---|---|---|
| `755` | `rwxr-xr-x` | Програми: запускають усі, змінює лише власник |
| `644` | `rw-r--r--` | Звичайні файли: власник редагує, усі читають |
| `600` | `rw-------` | Приватні файли, як-от ключі SSH |
| `700` | `rwx------` | Приватні теки, як-от `~/.ssh` |
| `1777` | `rwxrwxrwt` | `/tmp`: пишуть усі, sticky-біт захищає кожен файл |
| `777` | `rwxrwxrwx` | Змінити може будь-хто: майже завжди помилка |

`chmod` змінює режим, а `chown` — власника:

```sh
chmod 600 ~/.ssh/id_ed25519
chmod u+x backup.sh
sudo chown alex:alex report.txt
```

### Три особливі біти

- **setuid** (`4000`, `s`): програма працює **від імені власника файлу**, а не від вашого. Саме це потрібно `passwd`,
  щоб змінити `/etc/shadow`.
- **setgid** (`2000`): те саме для групи.
- **sticky-біт** (`1000`, `t`): у спільній теці видалити файл може лише його власник (або власник теки, або root).

Програма з setuid від root, яка має помилку або може запускати інші команди, роздає права root. Зловмисники шукають
такі першими (ATT&CK T1548.001) — і вам варто:

```sh
find / -perm -4000 -type f 2>/dev/null
```

У `/usr/bin` невеликої інсталяції Ubuntu 24.04 їх десять, як-от `passwd` і `sudo`. Новий такий файл, особливо в `/tmp`
чи домашній теці, потребує пояснення.

> [!WARNING]
> `chmod 777` «лікує» помилку прав, дозволяючи всім змінювати файл. Якщо root колись його запустить, будь-хто зможе
> запустити свій код від імені root.

## Процеси

### Що має процес

**Процес** — це запущена програма. Кожен має **PID** (ідентифікатор процесу), батька (**PPID**), **користувача**, від
імені якого працює, і командний рядок. PID 1 — **systemd**, який запускає все інше. PID 2, **kthreadd**, запускає
власних помічників ядра — **потоки ядра**, які `ps` показує у квадратних дужках: `[kworker/0:1]`.

### Як їх побачити

```sh
ps -ef
ps -ef --forest
top
```

`ps -ef` показує всі процеси; `--forest` малює їх деревом: хто кого запустив. `top` показує найзавантаженіші наживо.

<!-- pic: ptree -->

### Зазираємо в `/proc`

Кожен процес має теку `/proc/<PID>`. Її **`exe`** — посилання на файл програми. Якщо файл видалили (поширений прийом
шкідливих програм), посилання закінчується на ` (deleted)`, і поки процес працює, файл ще можна звідти скопіювати.
Програма може підробити ім'я, яке показує `ps`; а посилання `exe`, яке веде ядро, однаково вказує на справжній файл.

### Як зупинити процес: сигнали

`kill` надсилає процесу **сигнал**:

| Сигнал | Номер | Про що просить |
|---|---|---|
| SIGTERM | 15 | «Будь ласка, зупинись»: за замовчуванням; програма може його проігнорувати |
| SIGINT | 2 | Те, що надсилає Ctrl+C |
| SIGKILL | 9 | Зупинись негайно. Його не можна проігнорувати |

```sh
kill 2290
kill -9 2290
```

> [!TIP]
> Під час розслідування не поспішайте з `kill -9`: пам'ять процесу й видалений файл зникнуть разом із ним. Спершу
> зберіть докази.

## Служби та systemd

### Юніти

**Служба** — це програма, що працює у фоні, зазвичай від самого завантаження. **systemd** описує кожну в невеликому
текстовому файлі — **юніті** (unit), як-от `ssh.service`. Юніт у `/etc/systemd/system` перемагає однойменний юніт
пакета в `/usr/lib/systemd/system`.

<!-- pic: unit -->

```sh
systemctl status ssh
systemctl list-units --type=service --state=running
systemctl list-unit-files --state=enabled
sudo systemctl enable ssh
systemctl list-timers
```

`status` показує, чи працює служба, `enable` робить так, щоб вона запускалася при кожному завантаженні, а **таймер**
запускає службу за розкладом. Юніт SSH-сервера називається `ssh` у Debian і Ubuntu та `sshd` у Red Hat і Fedora.

### cron

Старший **cron** досі поширений. Кожен рядок **crontab** має п'ять полів часу й команду:

```
# minute  hour  day of month  month  day of week   command
  30      2     *             *      *             /usr/local/bin/backup.sh
  @reboot                                          /home/alex/start.sh
```

Перший рядок спрацьовує щодня о 02:30 (`*` означає «кожен»), другий — при кожному завантаженні. `crontab -l` показує
ваш crontab; root може прочитати будь-чий: `sudo crontab -l -u alex`.

### Де програми запускаються самі

Служби, таймери, cron і файли запуску оболонки повертають програму після кожного перезавантаження. Зловмисники
використовують їх для **закріплення** (persistence) — так само, як служби й ключі Run у Windows.

<!-- pic: persist -->

## Менеджери пакетів

Програми надходять як **пакети** з підписаних **репозиторіїв** дистрибутива, а встановлює їх **менеджер пакетів**.

| Сімейство | Файли пакетів | Інструменти | Хто користується |
|---|---|---|---|
| Debian | `.deb` | `apt`, `dpkg` | Debian, Ubuntu, Kali |
| Red Hat | `.rpm` | `dnf`, `rpm` | RHEL, Fedora |
| Alpine | `.apk` | `apk` | Alpine Linux |

```sh
sudo apt update
sudo apt upgrade
sudo apt install nmap
```

`update` завантажує найсвіжіший список, `upgrade` встановлює новіші версії, `install` додає пакет. Пакет
встановлюється із силами root, тож додати чужий репозиторій означає довірити його авторові root. Менеджер пакетів
також пам'ятає, який пакет поклав кожен файл і куди:

```sh
dpkg -S /usr/bin/ls
sudo dpkg --verify coreutils
```

`dpkg -S` називає пакет, з якого походить файл: `coreutils: /usr/bin/ls`. Програма в `/usr/bin`, яка не належить
жодному пакету, заслуговує на пильніший погляд. `dpkg --verify` нічого не виводить, якщо файли збігаються з
контрольними сумами зі встановлення; `??5??????` означає, що вміст змінився. У Red Hat і Fedora — `rpm -qf` і `rpm -V`.

> [!WARNING]
> Зловмисник із правами root змінить і базу пакетів, тож чистий `--verify` означає «нічого очевидного», а не
> «безпечно».

## Журнали: де вони лежать

### Два види журналів

- **Журнал systemd** (journal) збирає повідомлення ядра й кожної служби. Читають його командою **`journalctl`**.
- **Текстові файли в `/var/log`** пише **rsyslog**. Їх читають за допомогою `less`, `tail` і `grep`.

Починаючи з Debian 12, rsyslog **не встановлюється за замовчуванням**, тож у Debian є лише журнал systemd. Red Hat має
обидва.

| Що | Debian і Ubuntu з rsyslog | Red Hat (RHEL) |
|---|---|---|
| Входи, SSH та інші повідомлення безпеки | `/var/log/auth.log` | `/var/log/secure` |
| Майже все інше | `/var/log/syslog` | `/var/log/messages` |
| Встановлені пакети | `/var/log/dpkg.log`, `/var/log/apt/history.log` | |

### Як читати журнал systemd

```sh
journalctl -u ssh --since today
journalctl -f
journalctl -b -p err
```

`-u` обирає один юніт, `--since` — час, `-f` стежить за новими повідомленнями, а `-b -p err` показує помилки цього
завантаження. Щоб читати весь журнал, потрібен root або група на зразок **adm**.

<!-- pic: logline -->

> [!NOTE]
> Починаючи з OpenSSH 9.8 (2024), багато повідомлень про вхід через SSH надходить від **`sshd-session`**, а з 10.0
> (2025) деякі — від **`sshd-auth`**. Пошук лише за `sshd` може їх пропустити.

**`~/.bash_history`** зберігає команди, які вводив користувач. Очистити власну історію може будь-хто, тож відсутня
історія — теж зачіпка.

## Щоденні команди

| Команда | Що робить | Приклад |
|---|---|---|
| `pwd` | Показує, де ви | `pwd` |
| `ls` | Вміст теки: `-l` деталі, `-a` приховані файли | `ls -la ~` |
| `cd` | Переходить в іншу теку | `cd /var/log` |
| `cat`, `less` | Виводить файл або гортає його | `less /etc/passwd` |
| `tail` | Останні рядки; `-f` стежить за файлом, що росте | `tail -f auth.log` |
| `grep` | Рядки, що містять текст: `-i` без огляду на регістр | `grep -i error syslog` |
| `find` | Файли за назвою, власником, віком або режимом | `find /tmp -type f` |
| `cp`, `mv`, `rm` | Копіювати, перемістити, видалити | `cp a.txt b.txt` |
| `man` | Посібник до команди | `man grep` |

Справжня сила — у поєднанні команд: `|` (**конвеєр**, pipe) передає вивід однієї команди наступній. Цей рядок рахує
невдалі паролі SSH для кожної адреси від опівночі:

```sh
journalctl -u ssh --since today | grep 'Failed password' | grep -o 'from [0-9.]*' | sort | uniq -c | sort -rn | head -5
```

```
   1790 from 203.0.113.50
     61 from 198.51.100.23
     22 from 198.51.100.77
```

Зліва направо: повідомлення SSH, лише невдалі паролі, лише адреса, сортування, підрахунок, найбільші спершу, перші
п'ять. (Числа вигадані.)

> [!WARNING]
> `rm` не скасувати, а `rm -r` видаляє всю теку. Перечитайте двічі будь-яку команду із `sudo` чи `rm`, перш ніж
> натиснути Enter.

## SSH: вхід з іншого місця

**SSH** (Secure Shell) дає вам зашифровану оболонку на іншому комп'ютері, на **TCP-порту 22**. Клієнт — `ssh`, сервер
— `sshd`; у Linux обидва майже завжди з **OpenSSH**.

```sh
ssh alex@203.0.113.10
```

ssh зберігає **ключ хоста** кожного сервера в `~/.ssh/known_hosts` і гучно попереджає, якщо він колись зміниться: хтось
може вдавати ваш сервер. **Пара ключів** краща за пароль: сервер тримає лише ваш відкритий ключ, яким ніхто не
увійде.

```sh
ssh-keygen -t ed25519
```

Це створює `~/.ssh/id_ed25519` (закритий, режим `600`) і `id_ed25519.pub` (відкритий), який ви додаєте в
`~/.ssh/authorized_keys` на сервері.

<!-- pic: ssh -->

Налаштування сервера — у `/etc/ssh/sshd_config`:

| Налаштування | Типове значення OpenSSH | Що означає |
|---|---|---|
| `PermitRootLogin` | `prohibit-password` | root може входити за ключем, але ніколи за паролем |
| `PasswordAuthentication` | `yes` | Паролі дозволено, тож їх можна підбирати |
| `PubkeyAuthentication` | `yes` | Вхід за ключем дозволено |

`sudo sshd -T` виводить, що сервер використовує насправді. Сервер, що приймає паролі з інтернету, отримує спроби
вгадати їх цілий день (ATT&CK T1110.001).

## Як це виглядає в роботі

Вигадана перевірка вебсервера після сповіщення про «багато невдалих входів через SSH». Кожен рядок — одна команда і її
відповідь:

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

1. **1 873 невдалі паролі:** хтось підбирає. Саме по собі це фоновий шум.
2. **Один `Accepted password` для deploy** з тієї самої адреси: одна спроба вдалася.
3. **`[kworker/0:2]`, що належить deploy і має батька 1:** справжні потоки ядра належать root і походять від kthreadd.
   Це програма, вбрана в їхнє ім'я (ATT&CK T1036.004).
4. **Її файл — `/dev/shm/.k (deleted)`:** він досі є в `/proc/2290/exe`. Скопіюйте його зараз.
5. **`@reboot` у crontab користувача deploy:** друга копія запускається при кожному завантаженні (ATT&CK T1053.003).
6. **`authorized_keys` змінено о 09:44:** дуже ймовірно, це ключ зловмисника (ATT&CK T1098.004), тож сама лише зміна
   пароля його не виставить.

Де це знадобиться:

- **SOC:** за лічені хвилини вирішити, чи вхід був вдалою спробою підбору.
- **Реагування на інциденти:** зібрати процеси, файли з `/proc`, журнали й crontab-и, перш ніж щось перезавантажать.
- **Тестування на проникнення:** з дозволу почати з `id`, `sudo -l` і пошуку файлів із setuid.
- **Інженерія виявлення:** сповіщати про нові файли з setuid, юніти й рядки crontab і про програми в `/tmp` чи
  `/dev/shm`.

## Спробуйте самі

Кожна команда тут лише читає, крім `ssh-keygen`, яка створює два файли, які ви потім видалите.

> [!NOTE]
> Команди та їхній вивід наведено так, як їх показує система англійською. Якщо ваша система українською, деякі
> повідомлення й дати у виводі можуть бути перекладені.

### Відкрийте термінал Linux

<!-- for: windows -->

Скористайтеся WSL 2: він запускає справжню Ubuntu всередині Windows, разом із systemd. Потім відкрийте **Ubuntu** з
меню «Пуск».
<!-- guide: set-up-wsl2-ubuntu -->

<!-- for: macos -->

macOS — не Linux: там немає ні systemd, ні apt, ні `/proc`. Скористайтеся віртуальною машиною з Linux, наприклад Kali
в UTM.
<!-- guide: set-up-kali-utm -->

<!-- for: linux -->

Відкрийте «Термінал» або віртуальну машину з Kali, щоб тренуватися там, де нічого не зламаєте
([Перші кроки в лабораторії](/ua/lab/start/)).
<!-- guide: set-up-kali-virtualbox, set-up-kali-vmware -->

<!-- /for -->

### Хто ви і до чого маєте доступ

```sh
pwd
ls -la ~
id
ls -l /etc/passwd /etc/shadow
ls -ld /tmp
sudo -l
find /usr/bin -perm -4000 -type f
```

Чи є sudo серед ваших груп? Хто може читати `/etc/shadow`? Знайдіть `t` у режимі `/tmp`. Скільки програм із setuid?

### Що працює і що запускається само

```sh
ps -ef --forest | less
ls -l /proc/$$/exe
systemctl list-units --type=service --state=running
systemctl list-timers
crontab -l
```

Знайдіть у дереві свою оболонку й пройдіть угору її батьками. `/proc/$$/exe` — файл програми вашої власної оболонки.

### Пакети й журнали

```sh
dpkg -S /usr/bin/ls
sudo dpkg --verify coreutils
ls /var/log
sudo journalctl -b -p err
```

З якого пакета походить `ls`? У вас є `auth.log` чи лише журнал systemd? (У Fedora: `rpm -qf`.)

### Створіть ключ SSH

```sh
ssh-keygen -t ed25519 -f ~/practice_key -C practice
ls -l ~/practice_key ~/practice_key.pub
rm ~/practice_key ~/practice_key.pub
```

Коли попросять парольну фразу, двічі натисніть Enter. Чому закритий ключ має `-rw-------`, а відкритий —
`-rw-r--r--`?

## Перевірте себе

Спробуйте відповісти, перш ніж розгорнути кожну відповідь.

<!-- pic: quiz -->

## Дізнатися більше

- **[OverTheWire: Bandit](https://overthewire.org/wargames/bandit/)**: безкоштовна гра для новачків, у яку грають через
  SSH за допомогою `ls`, `cat`, `find` і `grep`. Англійською.
- **[Linux Foundation: Introduction to Linux (LFS101)](https://training.linuxfoundation.org/training/introduction-to-linux/)**:
  безкоштовний курс у власному темпі. Англійською.
- **[Безкоштовний навчальний шлях TryHackMe](https://tryhackme.com/resources/blog/free_path)**: включає безкоштовну
  кімнату Linux Fundamentals Part 1. Англійською.
- **[Проєкт Linux man-pages](https://man7.org/linux/man-pages/)**: сторінки посібника онлайн. Англійською.
