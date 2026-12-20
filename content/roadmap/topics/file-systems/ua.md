---
# Roadmap topic. Its title and summary show on every job page that lists "file-systems" in learn.yml.
# The text under the dashes is the topic's own page: lvlulcuma.com/ua/roadmap/topics/file-systems/
# How these pages are written: docs/claude/roadmap-topic.md
title: "Файлові системи для криміналістики"
summary: "Як диски зберігають файли і які сліди це залишає: NTFS ($MFT, журнал змін $UsnJrnl, альтернативні потоки даних, чотири позначки часу MACB), FAT32 і exFAT на флешках, ext4 і APFS, а також залишковий (slack) і нерозподілений простір і що насправді відбувається, коли файл видаляють."
date: 2026-12-07
revisions:
  - date: 2026-12-19
    note: "Легше читати: коротші речення, менші частини й більше таблиць. Нічого не прибрано."
sources:
  - name: "Microsoft Learn: Master File Table (Local File Systems)"
    url: "https://learn.microsoft.com/windows/win32/fileio/master-file-table"
  - name: "Microsoft Learn: FILE_RECORD_SEGMENT_HEADER structure"
    url: "https://learn.microsoft.com/en-us/windows/win32/devnotes/file-record-segment-header"
  - name: "Microsoft Learn: ATTRIBUTE_RECORD_HEADER structure"
    url: "https://learn.microsoft.com/is-is/windows/win32/devnotes/attribute-record-header"
  - name: "Microsoft Learn: ATTRIBUTE_LIST_ENTRY structure"
    url: "https://learn.microsoft.com/en-us/windows/win32/devnotes/attribute-list-entry"
  - name: "Microsoft Learn: File System Functionality Comparison"
    url: "https://learn.microsoft.com/en-us/windows/win32/fileio/filesystem-functionality-comparison"
  - name: "Microsoft Open Specifications: [MS-FSA] Appendix A, Product Behavior"
    url: "https://learn.microsoft.com/en-us/openspecs/windows_protocols/MS-FSA/4e3695bd-7574-4f24-a223-b4679c065b63"
  - name: "Microsoft Learn: File Times"
    url: "https://learn.microsoft.com/en-us/windows/win32/sysinfo/file-times"
  - name: "Microsoft Learn: FILE_BASIC_INFORMATION structure"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/ddi/wdm/ns-wdm-_file_basic_information"
  - name: "Microsoft Ask the Core Team: NTFS File Attributes, 2010"
    url: "https://learn.microsoft.com/en-us/archive/blogs/askcore/ntfs-file-attributes"
  - name: "Microsoft NTDebugging: NTFS and 4K disks, 2011"
    url: "https://learn.microsoft.com/de-de/archive/blogs/ntdebugging/ntfs-and-4k-disks"
  - name: "Keramics: New Technologies File System (NTFS) format"
    url: "https://keramics.github.io/ntfs.html"
  - name: "MITRE ATT&CK T1070.006: Indicator Removal: Timestomp"
    url: "https://attack.mitre.org/techniques/T1070/006"
  - name: "Microsoft Learn: fsutil"
    url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/fsutil"
  - name: "Microsoft Learn: fsutil fsinfo"
    url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/fsutil-fsinfo"
  - name: "Microsoft Learn: fsutil behavior"
    url: "https://learn.microsoft.com/windows-server/administration/windows-commands/fsutil-behavior"
  - name: "Microsoft Learn: fsutil usn"
    url: "https://learn.microsoft.com/en-in/WINDOWS-SERVER/administration/windows-commands/fsutil-usn"
  - name: "Microsoft Learn: Change Journal Records"
    url: "https://learn.microsoft.com/en-gb/windows/win32/fileio/change-journal-records"
  - name: "Microsoft Learn: USN_RECORD_V2 structure"
    url: "https://learn.microsoft.com/en-us/windows/win32/api/winioctl/ns-winioctl-usn_record_v2"
  - name: "Microsoft Tip of the Day: Reading the USN Journal, 2015"
    url: "https://learn.microsoft.com/en-us/archive/blogs/tip_of_the_day/tip-of-the-day-reading-the-usn-journal"
  - name: "EricZimmerman/MFTECmd on GitHub"
    url: "https://github.com/EricZimmerman/MFTECmd"
  - name: "Microsoft Open Specifications: [MS-FSCC] File Streams"
    url: "https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-fscc/c54dec26-1551-4d3a-a0ea-4fa40f848eb3"
  - name: "Microsoft Learn: File Streams (Local File Systems)"
    url: "https://learn.microsoft.com/en-us/windows/win32/fileio/file-streams"
  - name: "Microsoft Learn: Using Streams"
    url: "https://learn.microsoft.com/en-us/windows/win32/FileIO/using-streams"
  - name: "Microsoft Sysinternals: Streams"
    url: "https://learn.microsoft.com/sysinternals/downloads/streams"
  - name: "Microsoft Open Specifications: [MS-FSCC] 5.6.1 Zone.Identifier Stream Name"
    url: "https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-fscc/6e3f7352-d11c-4d76-8c39-2516a9df36e8"
  - name: "SANS Internet Storm Center: Mark of the Web: Some Technical Details, 2025"
    url: "https://isc.sans.edu/diary/31732"
  - name: "Microsoft Tech Community: Hunting tip of the month: Browser downloads, 2018"
    url: "https://techcommunity.microsoft.com/t5/Threat-Intelligence/Hunting-tip-of-the-month-Browser-downloads/m-p/220454"
  - name: "Microsoft TechNet: File Systems (Windows 2000 Resource Kit)"
    url: "https://technet.microsoft.com/en-us/library/cc961812.aspx"
  - name: "MITRE ATT&CK T1564.004: Hide Artifacts: NTFS File Attributes"
    url: "https://attack.mitre.org/techniques/T1564/004/"
  - name: "SANS Internet Storm Center: Alternate Data Streams, Adversary Defense Evasion and Detection, 2025"
    url: "https://isc.sans.edu/diary/Alternate+Data+Streams+Adversary+Defense+Evasion+and+Detection+Guest+Diary/31990/"
  - name: "Microsoft Learn: Get-Content"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.management/get-content"
  - name: "Microsoft Learn: Get-Item (the Stream parameter)"
    url: "https://learn.microsoft.com/en-us/previous-versions/powershell/module/microsoft.powershell.management/get-item?view=powershell-4.0"
  - name: "Microsoft Learn: exFAT file system specification"
    url: "https://learn.microsoft.com/windows/win32/fileio/exfat-specification"
  - name: "Microsoft: FAT: General Overview of On-Disk Format, version 1.02, 1999"
    url: "https://www.cs.miami.edu/home/burt/learning/Csc521.071/docs/FatFormat.pdf"
  - name: "Raymond Chen, The Old New Thing: Why do timestamps change when I copy files to a floppy?, 2004"
    url: "https://devblogs.microsoft.com/oldnewthing/20040226-00/?p=40473"
  - name: "Raymond Chen, The Old New Thing: Why does the timestamp of a file increase by up to 2 seconds when I copy it to a USB thumb drive?, 2014"
    url: "https://devblogs.microsoft.com/oldnewthing/20140903-00/?p=83"
  - name: "SANS: exFAT File System Time Zone Concerns"
    url: "https://sans.org/blog/exfat-file-system-time-zone-concerns"
  - name: "SD Association: SDXC announcement, January 2009"
    url: "https://www.sdcard.org/cms/wp-content/uploads/2020/11/SD_Association_Announces_SDXC_Revised_1-7-09.pdf"
  - name: "SanDisk: SDHC vs SDXC"
    url: "https://www.sandisk.com/topics/memory-cards/sdhc-vs-sdxc-comparison"
  - name: "Apple Support: File system formats available in Disk Utility on Mac"
    url: "https://support.apple.com/guide/disk-utility/file-system-formats-dsku19ed921c/14.0/mac/14"
  - name: "Linux kernel documentation: ext4 Index Nodes"
    url: "https://docs.kernel.org/filesystems/ext4/inodes.html"
  - name: "Linux kernel documentation: ext4 Journal (jbd2)"
    url: "https://docs.kernel.org/filesystems/ext4/journal.html"
  - name: "Linux manual page: statx(2)"
    url: "https://man7.org/linux/man-pages/man2/statx.2.html"
  - name: "Linux manual page: unlink(2)"
    url: "https://man7.org/linux/man-pages/man2/unlink.2.html"
  - name: "Linux manual page: debugfs(8)"
    url: "https://www.man7.org/linux/man-pages/man8/debugfs.8.html"
  - name: "Linux manual page: fstrim(8)"
    url: "https://man7.org/linux/man-pages/man8/fstrim.8.html"
  - name: "Andreas Dewald and Sabine Seufert: What is new in Ext4 from an incident analysis perspective, ERNW Whitepaper 61, 2017"
    url: "https://static.ernw.de/whitepaper/ERNW_Whitepaper_61_What-is-new-in-ext4-for-incident-analysis-and-digital-forensics_signed.pdf"
  - name: "Apple Developer: About Apple File System"
    url: "https://developer.apple.com/documentation/foundation/about-apple-file-system"
  - name: "Apple: Apple File System Reference, 2020"
    url: "https://developer.apple.com/support/apple-file-system/Apple-File-System-Reference.pdf"
  - name: "Apple Support: About Time Machine local snapshots on Mac"
    url: "https://support.apple.com/guide/mac-help/about-time-machine-local-snapshots-mh35933/15.0/mac/15.0"
  - name: "Apple Platform Security: Volume encryption with FileVault in macOS"
    url: "https://support.apple.com/guide/security/sec4c6dc1b6e"
  - name: "Apple Platform Security: Data Protection in Apple devices"
    url: "https://support.apple.com/guide/security/sece8608431d/web"
  - name: "Apple: Apple T2 Security Chip Overview, October 2018"
    url: "https://www.apple.com/jp/mac/docs/Apple_T2_Security_Chip_Overview.pdf"
  - name: "Apple Platform Deployment: FileVault"
    url: "https://support.apple.com/guide/deployment/dep82064ec40"
  - name: "MITRE ATT&CK T1553.001: Subvert Trust Controls: Gatekeeper Bypass"
    url: "https://attack.mitre.org/techniques/T1553/001"
  - name: "Apple Developer Forums: quarantine handling (Apple Developer Technical Support)"
    url: "https://developer.apple.com/forums/thread/851710?answerId=910391022"
  - name: "macOS manual page: stat(1)"
    url: "https://keith.github.io/xcode-man-pages/stat.1.html"
  - name: "macOS manual page: xattr(1)"
    url: "https://keith.github.io/xcode-man-pages/xattr.1.html"
  - name: "macOS manual page: ls(1)"
    url: "https://keith.github.io/xcode-man-pages/ls.1.html"
  - name: "macOS manual page: diskutil(8)"
    url: "https://keith.github.io/xcode-man-pages/diskutil.8.html"
  - name: "NIST IR 8354: Digital Investigation Techniques: A NIST Scientific Foundation Review, November 2022"
    url: "https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8354.pdf"
  - name: "NIST CFTT: Deleted File Recovery Tool Testing Results (James Lyle), 2013"
    url: "https://nist.gov/document/cftt-pres-deleted-file-recover-tool-testing-results-feb-2013"
  - name: "NIST CSRC Glossary: slack space"
    url: "https://csrc.nist.gov/glossary/term/slack_space"
  - name: "NIST CSRC Glossary: file slack"
    url: "https://csrc.nist.gov/glossary/term/file_slack"
  - name: "NIST CSRC Glossary: disk imaging"
    url: "https://csrc.nist.gov/glossary/term/disk_imaging"
  - name: "Velociraptor: Windows.Forensics.RecycleBin"
    url: "https://docs.velociraptor.app/artifact_references/pages/windows.forensics.recyclebin"
  - name: "Binalyze AIR: Recycle Bin collection"
    url: "https://kb.binalyze.com/air/features/acquisition/acquisition-profiles/windows-collections/recycle-bin"
  - name: "Forensics Wiki: Windows"
    url: "https://forensics.wiki/windows"
  - name: "The Sleuth Kit: TSK Tool Overview"
    url: "https://wiki.sleuthkit.org/TSK-Tool-Overview/"
  - name: "NIST CFReDS: Deleted File Recovery (DFR) test images"
    url: "https://cfreds-archive.nist.gov/dfr-test-images.html"
visuals:
  # Saving a file: the content goes into clusters, then the index records it.
  save:
    kind: route
    stages:
      - where: "Ви зберігаєте файл"
        steps: ["Файлова система знаходить вільні кластери", "Записує в них вміст"]
      - where: "Потім індекс"
        steps: ["Записує ім'я, розмір і час", "Записує, в яких кластерах лежить вміст", "Позначає ці кластери як зайняті"]
    caption: "Кожна файлова система тримає ці дві частини: вміст і індекс, який його знаходить. Видалення файлу зазвичай змінює індекс, а не вміст."
  # A made-up MFT record for a downloaded spreadsheet.
  mftrecord:
    kind: window
    title: "Запис MFT 81437 (вигаданий)"
    lead: ["price-list.xlsx", "у теці Downloads, запис 81437, порядковий номер 6"]
    head: ["Частина", "Що в ній"]
    rows:
      - ["Заголовок", "Сигнатура <code>FILE</code>, прапорець <strong>in use</strong> (чи запис використовується), порядковий номер 6"]
      - ["$STANDARD_<wbr>INFORMATION", "Чотири мітки часу (MACB) і атрибути на кшталт «лише читання» та «прихований»"]
      - ["$FILE_NAME", "Ім'я, тека, де лежить файл (запис 81102), і ще чотири мітки часу"]
      - ["$DATA", "Нерезидентний: список кластерів, у яких лежить таблиця"]
      - ["$DATA з назвою Zone.<wbr>Identifier", "Резидентний: <code>[ZoneTransfer]</code>, <code>ZoneId=3</code>, …"]
    mark: 4
    caption: "Малі значення лежать просто в записі (резидентні). Великі — у кластерах деінде на диску, а запис тримає список, де саме (нерезидентні)."
  # One made-up change journal record, with the fields fsutil prints.
  usn:
    kind: window
    title: "Один запис журналу змін (вигаданий)"
    head: ["Поле", "Значення"]
    rows:
      - ["Usn", "…"]
      - ["File name", "price-list.xlsx"]
      - ["Reason", "<code>0x80000200</code>: File delete | Close"]
      - ["Time stamp", "2026-11-12 08:31:17 (зберігається в UTC)"]
      - ["File ID", "запис MFT файлу і його порядковий номер"]
      - ["Parent file ID", "тека, в якій лежав файл"]
    mark: 3
    caption: "Журнал може назвати видалений файл і сказати, що з ним сталося, навіть коли його запис MFT уже зайняв інший файл, — доки найстаріші записи журналу не обріжуть."
  # A made-up file with an extra stream.
  streams:
    kind: window
    title: "price-list.xlsx і його потоки"
    head: ["Потік", "Що в ньому"]
    rows:
      - ["(без назви)", "Сама таблиця: єдиний розмір, який показує Провідник"]
      - ["Zone.<wbr>Identifier", "<code>[ZoneTransfer]</code> <code>ZoneId=3</code> <code>HostUrl=https://<wbr>files.example.com/…</code>"]
      - ["notes (додано пізніше)", "Будь-що: текст, зображення, програма. Провідник не показує ні його назви, ні розміру"]
    mark: 2
    caption: "Повна назва потоку — файл:потік, наприклад price-list.xlsx:Zone.Identifier. Потік без назви — це price-list.xlsx::$DATA."
  # A 5,000-byte file in 4 KB clusters: where the slack is.
  slack:
    kind: window
    title: "5 000 байтів у кластерах по 4 КБ"
    lead: ["2 кластери", "8 192 байти відведено під файл на 5 000 байтів"]
    head: ["Де", "Що там"]
    rows:
      - ["Кластер 1, байти 1–4 096", "Початок файлу"]
      - ["Кластер 2, байти 1–904", "Решта файлу"]
      - ["Кластер 2, байти 905–4 096", "Залишковий простір (file slack): 3 192 байти, яких файл не використовує"]
    mark: 3
    caption: "Жоден інший файл не може зайняти цей залишок, тож у ньому можуть зберігатися байти того, що лежало в кластері раніше."
  # Deleting a file on Windows (NTFS), from the Recycle Bin to reuse.
  delete:
    kind: route
    stages:
      - where: "Видалення в Провіднику"
        steps: ["Файл переходить у Кошик, ще цілий", "Невеликий файл $I там записує його старий шлях і час"]
      - where: "Очищення Кошика"
        steps: ["Запис MFT позначається як невикористовуваний", "Його кластери позначаються як вільні", "Журнал змін записує File delete", "На SSD Windows повідомляє накопичувачеві, що ці кластери вільні (TRIM)"]
      - where: "Пізніше"
        steps: ["Нові файли займають запис і кластери", "SSD стирає звільнені блоки, коли йому зручно"]
    caption: "На перших двох етапах вміст ніхто не стирає. Він зникає, лише коли його перезапишуть або коли SSD очистить блоки, про які йому сказали, що вони вільні. Shift+Delete обминає Кошик зовсім."
  # What rm did to an inode on a test ext4 file system (real output, summarized).
  ext4del:
    kind: window
    title: "Inode 12 до і після rm"
    head: ["Поле", "Після rm"]
    rows:
      - ["Links", "1 → 0"]
      - ["Size", "23 байти → 0"]
      - ["Екстенти (де дані)", "один блок → жодного"]
      - ["Власник і права доступу", "без змін"]
      - ["crtime (створення)", "без змін"]
      - ["ctime і mtime", "→ момент видалення"]
      - ["dtime (видалення)", "немає → момент видалення"]
      - ["23 байти в блоці", "досі на місці"]
    mark: 3
    caption: "З тестової файлової системи ext4 на Linux 6.18, прочитано debugfs (e2fsprogs 1.47.0). Вказівники на вміст стерто. Сам вміст — ні, доки його блок не займуть знову або не звільнять через TRIM."
  # Questions to check yourself.
  quiz:
    kind: questions
    items:
      - q: "<code>ctime</code> файлу в Linux — 2026-11-03 09:12. Чи можна написати у звіті, що файл тоді створили?"
        a: "Ні. У Linux ctime — це час зміни inode: він рухається, коли змінюються вміст, власник, права доступу чи посилання на ім'я. Час створення — окреме поле (crtime в ext4), яке <code>stat</code> показує як <strong>Birth</strong>. Пишіть як час створення crtime, а ctime — лише як останню зміну inode."
      - q: "Провідник каже, що файл створено в січні 2023 року, а атрибут $FILE_NAME у його записі MFT — що в листопаді 2026-го. Що може це пояснити і що ви перевірите далі?"
        a: "Хтось відсунув назад мітки часу в $STANDARD_INFORMATION. Timestomping (ATT&CK T1070.006) — одне з пояснень, але це може зробити будь-яка програма з правом змінювати мітки часу, зокрема й з чесних причин. Шукайте в журналі змін запис Basic info change на той момент, програму, яка тоді працювала, та інші сліди файлу. Пишіть, що показують мітки часу, і не відкидайте інших пояснень, доки не спростуєте їх."
      - q: "На флешці з FAT32 файл востаннє записано о 14:00:06. Що вам потрібно, щоб поставити це на хронологію в UTC?"
        a: "Часовий пояс комп'ютера, який записав файл, бо FAT зберігає місцевий час без жодного поясу. І пам'ятайте про точність до 2 секунд: 14:00:06 означає будь-який момент від 14:00:06 до трохи раніше 14:00:08."
      - q: "Чому $UsnJrnl важливий навіть тоді, коли запис MFT видаленого файлу вже зайняв інший файл?"
        a: "Журнал — окремий лог. У ньому досі можуть бути ім'я файлу, номер його запису MFT і записи на кшталт File create, Rename та File delete з часом. Але розмір журналу обмежений: NTFS обрізає найстаріші записи, тож те, наскільки далеко в минуле він сягає, залежить від того, наскільки активно використовують том."
      - q: "Файл на 1 500 байтів лежить на томі з кластерами по 4 КБ. Скільки в нього залишкового простору і що там може бути?"
        a: "4 096 − 1 500 = 2 596 байтів. Жоден інший файл не може їх використати, тож у них досі можуть бути байти того, що раніше займало цей кластер: шматки старішого, видаленого файлу."
      - q: "Таблицю, завантажену через Edge, скопіювали на флешку з exFAT і назад на диск з NTFS. Що сталося з її потоком Zone.Identifier?"
        a: "Його немає. В exFAT (як і у FAT32) немає альтернативних потоків даних, тож під час копіювання на флешку він загубився, і в копії, повернутій назад, немає ні Mark of the Web, ні адреси завантаження."
      - q: "В ext4 <code>debugfs</code> показує видалений inode з dtime, але без екстентів. Що з нього ще можна дізнатися і як усе-таки знайти вміст?"
        a: "Власника, права доступу, час створення й час видалення. Вказівники на дані зникли, але самі блоки даних лишаються, доки їх не займуть знову або не звільнять через TRIM, тож вміст іноді можна знайти пошуком у нерозподілених блоках (вирізання файлів, carving) або в старіших копіях inode, які ще може тримати журнал."
      - q: "Файл видалили десять хвилин тому на ноутбуці з NTFS. Чому шанси його повернути залежать від того, жорсткий це диск чи SSD?"
        a: "На жорсткому диску запис MFT і кластери зазвичай лишаються як були, доки щось не займе їх знову. На SSD Windows типово надсилає TRIM для звільнених кластерів, і накопичувач може стерти ці блоки будь-коли. Перевірте <code>fsutil behavior query DisableDeleteNotify</code> і тип накопичувача та зробіть образ якомога швидше."
      - q: "Чому криміналістичний інструмент не прочитає видалені файли з копії «сирих» флеш-чипів сучасного iPhone чи Mac з Apple silicon?"
        a: "Дані на них зашифровано ключами, прив'язаними до апаратного забезпечення пристрою (а на iPhone — ще й окремим ключем для кожного файлу). Без цих ключів сира копія нечитабельна, тож експерти отримують дані через сам пристрій. Це вже криміналістика macOS і мобільних пристроїв, далі на шляху."
---

## Коротко

Уявіть бібліотеку.

- Полиці — це диск. Кожну полицю поділено на однакові комірки: це **кластери**.
- Каталог — це **індекс** файлової системи: картка на кожну книжку з назвою, датою надходження і переліком комірок,
  які вона займає.
- Бібліотекар веде журнал кожного надходження, перейменування й вилучення: це **журнал змін**.
- У деяких книжках під обкладинкою є записка, якої більшість читачів не помічає: **альтернативний потік даних**.
- Щоб вилучити книжку, бібліотекар позначає її картку «списано», а комірки — «вільні». Книжка стоїть на полиці, доки
  місце не знадобиться новій: це **видалений файл**.
- Тонка книжка в широкій комірці лишає проміжок, де ще можуть лежати сторінки попередньої: це **залишковий простір**
  (slack).

<mark>Файлова система зберігає дві речі: вміст і індекс, який каже, де лежить вміст і як він називається. Видалення
файлу зазвичай змінює лише індекс. А майже кожна зміна лишає слід, який можна прочитати: мітку часу, запис у журналі,
звільнений запис.</mark> Ці сліди дають змогу експертові сказати, коли файл з'явився, звідки він узявся, що його
змінювало і що з ним сталося після того, як він «зник».

Після цієї сторінки ви зможете:

- пояснити, як диск зберігає файл: сектори, кластери, індекс і вміст;
- прочитати запис MFT в NTFS: його атрибути, резидентні й нерезидентні дані та прапорець «використовується»;
- назвати чотири мітки часу MACB, сказати, де кожна файлова система їх зберігає, і помітити, коли їм не можна вірити;
- за журналом змін $UsnJrnl побачити, що сталося з файлом, навіть коли його вже немає;
- знайти альтернативні потоки даних і прочитати, звідки завантажено файл;
- відрізнити FAT32, exFAT, ext4 і APFS і сказати, що кожна з них записує, а що забуває;
- пояснити, що таке залишковий і нерозподілений простір і що насправді відбувається, коли файл видаляють, на
  жорсткому диску й на SSD.

## Слова, які знадобляться

- **Сектор:** найменший шматок, який накопичувач читає чи записує: 512 байтів на старих дисках, 4 096 байтів на
  багатьох новіших.
- **Кластер:** найменший шматок, який файлова система видає файлу, група секторів. У Linux це **блок**. Звичайний
  розмір — 4 КБ.
- **Том:** частина диска з власною файловою системою, наприклад `C:` у Windows чи `/` у Linux. Ще кажуть «розділ».
- **Метадані:** дані про файл, а не в ньому: ім'я, розмір, мітки часу, власник і де лежить вміст.
- **Зайнятий** і **нерозподілений:** використовується файлом або вільний для наступного файлу.
- **Резидентний:** збережений просто у власному записі файлової системи про файл, а не в окремих кластерах.
- **Журнал:** лог, у якому файлова система записує власні зміни.
- **TRIM:** повідомлення від операційної системи, яке каже SSD, у яких блоках більше немає нічого потрібного.

> [!NOTE]
> Усе на цій сторінці — про читання файлової системи такою, як вона є. Робите це ви з криміналістичним образом, ніколи
> з оригінальним диском: див.
> [Як працює цифрова криміналістика](/ua/roadmap/topics/forensic-fundamentals/#ніколи-не-працюйте-з-оригіналом). Як
> зробити такий образ — у темі про створення криміналістичних образів, далі на шляху.

## Як диск зберігає файл

### Сектори, кластери й томи

Накопичувач — це довгий ряд пронумерованих секторів. Але файлова система не видає сектори поодинці. Вона об'єднує їх
у кластери й дає кожному файлу цілі кластери. Якщо кластер має 4 КБ, а файл — 100 байтів, файл однаково займає один
повний кластер.

Розмір кластера вибирають під час форматування тому:

- **NTFS** типово використовує 4 КБ. З Windows 10 версії 1709 вона дозволяє кластери від 512 байтів до 2 МБ.
- **ext4**, як її форматує Ubuntu 24.04, використовує блоки по 4 096 байтів (`blocksize` у `/etc/mke2fs.conf`).
- **exFAT** дозволяє кластери аж до 32 МБ, що допомагає на дуже великих накопичувачах.

### Дві частини: вміст і індекс

Кожна файлова система на цій сторінці ділить роботу однаково. **Вміст** іде в кластери. **Індекс** записує все інше:
ім'я, розмір, мітки часу, власника файлу і, найголовніше, які кластери тримають його вміст. Без індексу вміст — це
просто байти десь на диску.

<!-- pic: save -->

Цей поділ пояснює більшу частину криміналістики файлових систем. Видалення файлу змінює індекс, тож вміст часто
вціліє. Індекс розповідає про файли, які ви навіть не відкриваєте: коли кожен з'явився, коли змінювався, звідки
взявся.

### Файлові системи, які трапляються

| Файлова система | Де трапляється | Її індекс | Як зберігається час |
|---|---|---|---|
| NTFS | Системні диски й диски з даними у Windows | Головна таблиця файлів ($MFT) | UTC, з точністю до 100 наносекунд |
| FAT32 | Флешки й SD-картки до 32 ГБ | Таблиця FAT і 32-байтові записи каталогу | Місцевий час, час запису з точністю до 2 секунд |
| exFAT | Флешки й SD-картки понад 32 ГБ | Бітова карта розподілу й набори записів каталогу | Місцевий час плюс зсув від UTC |
| ext4 | Багато систем Linux | Inode | Секунди від 1970 року (UTC) з наносекундами |
| APFS | Mac (macOS 10.13 і новіші), iPhone (iOS 10.3 і новіші) | B-дерева записів | Наносекунди від 1970 року (UTC) |

SD-картки мають власний стандарт: картки SDHC (понад 2 ГБ, до 32 ГБ) використовують FAT32, а SDXC (понад 32 ГБ) —
exFAT. Дискова утиліта Apple радить той самий поділ: MS-DOS (FAT) для томів Windows до 32 ГБ, exFAT — для більших.

## NTFS: головна таблиця файлів

### Один запис на файл

Серце NTFS — файл під назвою **Master File Table**, або **$MFT**, головна таблиця файлів. У ній є щонайменше один запис
на кожен файл тому, включно з самою MFT. Усе про файл зберігається або в його записі, або в місці, яке цей запис
описує: розмір, мітки часу, права доступу й вміст.

Кожен такий запис, **запис файлу** або **запис MFT**, має номер — своє місце в таблиці. На більшості томів запис має
**1 024 байти**. На дисках із «рідними» секторами по 4 КБ записи натомість мають 4 КБ.

Таблиця лише росте. Коли файл видаляють, його запис позначається як вільний і може знову знадобитися, пише
Microsoft. Але місце не повертається і MFT не зменшується. Тому в MFT можуть лишатися записи файлів, видалених
давно.

У заголовку кожного запису є два поля, які варто знати:

- прапорець **«використовується»** (in use), який каже, чи запис зайнятий;
- **порядковий номер** (sequence number), що зростає щоразу, коли запис звільняють.

Посилання на файл містять і номер запису, і порядковий номер. Тож посилання на старіший файл, який колись займав той
самий запис, можна розпізнати як застаріле.

### Що в записі: атрибути

Запис — це список **атрибутів**. Усе про файл — атрибут, і його вміст теж. Ось ті, які ви побачите в кожній справі:

| Атрибут | Код типу | Що в ньому |
|---|---|---|
| $STANDARD_INFORMATION | 0x10 | Мітки часу, атрибути файлу («лише читання», «прихований», «архівний»…), кількість жорстких посилань |
| $FILE_NAME | 0x30 | Ім'я, запис батьківської теки і чотири власні мітки часу |
| $DATA | 0x80 | Вміст. У файлу їх може бути кілька: див. альтернативні потоки даних нижче |
| $INDEX_ROOT, $INDEX_ALLOCATION | 0x90, 0xA0 | У теки: індекс імен, які в ній лежать |

Індекс імен у теці — це потік під назвою `$I30`. Тому в криміналістичних інструментах, коли йдеться про вміст тек, ви
побачите «$I30».

<!-- pic: mftrecord -->

### Малі файли живуть просто в записі

Кожен атрибут зберігається одним із двох способів:

- **Резидентний:** у самому записі, одразу після свого заголовка.
- **Нерезидентний:** у кластерах деінде, а запис містить список, де саме.

NTFS робить малі файли резидентними. Тож файл на кілька сотень байтів (коротка нотатка, ярлик, невеликий скрипт) може
повністю поміститися у свій запис на 1 024 байти.

Для експерта це має приємний наслідок. Коли такий файл видаляють, увесь його вміст лишається у звільненому записі,
доки той не займе інший файл.

### Системні файли

Власні службові дані NTFS теж тримає у файлах, у перших записах MFT:

| Запис | Файл | Що це |
|---|---|---|
| 0 | $MFT | Сама головна таблиця файлів |
| 1 | $MFTMirr | Резервна копія перших чотирьох записів MFT |
| 2 | $LogFile | Журнал транзакцій, за яким NTFS відновлюється після збою |
| 3 | $Volume | Назва й версія тому |
| 5 | `.` | Коренева тека |
| 6 | $Bitmap | Які кластери зайняті, а які вільні |
| 7 | $Boot | Завантажувальний запис: розмір кластера, де починається MFT |
| 11 | $Extend | Тека з іншими системними файлами, зокрема журналом змін $UsnJrnl |

Криміналістичні інструменти читають усі ці файли просто з образу.

## Мітки часу: чотири мітки MACB

### Що означають літери

Криміналістичні інструменти описують мітки часу файлу чотирма літерами:

- **M, modified (змінено):** коли востаннє записано вміст.
- **A, accessed (доступ):** коли файл востаннє читали чи відкривали.
- **C, changed (змінено метадані):** коли змінилися метадані файлу. В NTFS це запис MFT; у Linux — inode (права
  доступу, власник, посилання). Є не в кожній файловій системі.
- **B, born (створено):** коли файл створили.

> [!WARNING]
> У Linux **ctime — це не час створення**, хоч літера «c» на це й наштовхує. Це час, коли востаннє змінився inode.
> Плутати їх — одна з найпоширеніших помилок початківців у криміналістиці Linux.

### NTFS тримає два набори

Файл в NTFS має свої чотири мітки часу двічі: в **$STANDARD_INFORMATION** ($SI) і в **$FILE_NAME** ($FN). Windows
показує мітки з $SI — у Провіднику й у більшості інструментів. Мітки $FN, пишуть інженери підтримки Microsoft,
оновлюються не так часто, як їхні відповідники в $SI.

Ця різниця важлива, бо мітки $SI програми можуть виставити будь-які. Windows дозволяє будь-якій програмі з потрібним
доступом змінити час створення, доступу й запису файлу. Зловмисники цим користуються, щоб новий файл виглядав старим:
MITRE ATT&CK називає цей прийом **timestomping** (T1070.006), тобто підробкою міток часу.

| Мітки в | Що потрібно, щоб їх змінити |
|---|---|
| $SI | Простий виклик API |
| $FN | Зазвичай доступ до ядра або переміщення чи перейменування файлу |

Тож час створення в $SI на роки раніший за час створення в $FN — класичне питання, яке варто поставити. Саме по собі
це не доказ. Деякі зловмисники змінюють обидва набори, а будь-яка програма з правом змінювати мітки часу може зробити
це й з чесних причин. Як надійно таке помічати — у темі про антикриміналістику, далі на шляху.

### Мітки, яким не можна вірити повністю

- **Час доступу часто вимкнений або запізнюється.** NTFS відкладає запис часу останнього доступу до години. З Windows
  Vista оновлення часу доступу типово вимкнено. З Windows 10 версії 1803 NTFS вирішує під час запуску («system
  managed», керує система). Клієнтські системи вмикають оновлення лише за певних умов щодо розміру завантажувального
  тому; серверні тримають їх вимкненими. Перш ніж спиратися на час доступу, перевірте налаштування
  (`NtfsDisableLastAccessUpdate` у `HKLM\SYSTEM\CurrentControlSet\Control\FileSystem`).
- **APFS** під час читання оновлює час доступу файлу, лише якщо він раніший за час зміни. Виняток — том, налаштований
  оновлювати його під час кожного читання.
- **FAT зберігає місцевий час.** Файл із міткою 9:00 на флешці показує 9:00 і тоді, коли флешка опиняється в часовому
  поясі на годину попереду. Тож він ніби повертається на годину назад. До того ж FAT зберігає час запису з точністю
  лише до 2 секунд, тож копія на флешці може «постаршати» на 2 секунди.
- **Точність різна.** NTFS рахує час в одиницях по 100 наносекунд; FAT зберігає лише дату останнього доступу, без
  часу.

| Файлова система | Які мітки зберігає | Точність |
|---|---|---|
| NTFS | Створення, зміна, доступ, зміна запису MFT (двічі: $SI і $FN) | 100 нс; доступ оновлюється не частіше разу на годину |
| FAT32 | Створення, зміна, доступ (лише дата) | Створення 10 мс, зміна 2 с, доступ 1 день |
| exFAT | Створення, зміна, доступ, кожна зі зсувом від UTC | Створення і зміна 10 мс, доступ 2 с |
| ext4 | Доступ, зміна inode, зміна вмісту, створення (crtime), видалення (dtime) | Наносекунди (час видалення — секунди) |
| APFS | Створення, зміна, зміна атрибутів, доступ | Наносекунди |

> [!ASIDE] Чому ext4 вистачить до 2446 року
> Старі файлові системи ext зберігали час як 32-бітну кількість секунд, якої вистачає лише до січня 2038 року. Більші
> inode в ext4 додають біти: два розширюють секунди, а тридцять дають наносекунди, тож мітки часу не переповняться до
> травня 2446 року.

## Журнал змін $UsnJrnl

NTFS веде журнал змін для кожного тому: **журнал змін USN** (update sequence number). Коли файли й теки додають,
видаляють і змінюють, NTFS дописує до нього запис із назвою файлу і видом зміни. Він живе в системній теці $Extend, у
файлі $UsnJrnl. Криміналістичні інструменти зазвичай просять його потік під назвою `$J`.

<!-- pic: usn -->

У кожного запису є **Reason** (причина) з прапорців. Ось ті, які трапляються найчастіше:

| Reason | Прапорець | Що означає |
|---|---|---|
| File create | `0x00000100` | Файл чи теку створено |
| Data extend | `0x00000002` | До нього додано дані |
| Data overwrite | `0x00000001` | Його дані перезаписано |
| Rename: old name / new name | `0x00001000` / `0x00002000` | Перейменовано; в одному записі старе ім'я, в іншому нове |
| Basic info change | `0x00008000` | Змінено атрибути чи мітки часу |
| Stream change | `0x00200000` | Іменований потік додано, видалено чи перейменовано |
| File delete | `0x00000200` | Файл чи теку видалено |
| Close | `0x80000000` | Файл закрито |

NTFS не пише новий запис на кожен запис у файл. Поки файл відкритий, зміни збираються в одному записі, а коли його
закривають, з'являється останній запис із **Close**. Тож «Data extend | Close» означає: поки файл був відкритий, до
нього додали дані, і тут його закрили.

### Чим він корисний

Журнал існує окремо від файлів, які описує. Навіть коли запис MFT видаленого файлу зайняв інший, журнал досі може
містити ім'я файлу й номер його запису. А ще — його історію: створено, перейменовано, записано, видалено. Він фіксує й
перейменування, тож це один із найкращих способів простежити файл, який змінив ім'я, щоб
сховатися.

### Його межі

Журнал має максимальний розмір. Коли він перевищує цей розмір плюс додатковий запас, NTFS обрізає найстаріші записи.
Наскільки далеко в минуле він сягає, залежить від того, наскільки активно використовують том, тож збирайте його рано.

> [!NOTE]
> В NTFS є другий журнал, **$LogFile**. Це не історія для людей: NTFS пише його, щоб після збою довести зміни до кінця
> або скасувати. Криміналістичні інструменти все одно можуть розбирати його, щоб знайти недавні зміни, але це вже
> далі на шляху.

## Альтернативні потоки даних

В NTFS вміст файлу — це **потік**, і в файлу їх може бути кілька. Кожен файл має основний потік без назви. Поруч із ним
можна додати інші потоки, кожен зі своєю назвою: **альтернативні потоки даних** (alternate data streams, ADS). Повна
назва потоку — `файл:потік`, тож `price-list.xlsx:Zone.Identifier` — це потік Zone.Identifier файлу
`price-list.xlsx`.

Розмір файлу в Провіднику — це розмір лише основного потоку. Файл, який виглядає порожнім, може нести мегабайти в
потоці поруч.

<!-- pic: streams -->

### Mark of the Web: Zone.Identifier

Коли браузер зберігає завантаження в NTFS, він додає потік під назвою **Zone.Identifier**: «позначку інтернету» (Mark
of the Web). Це кілька рядків тексту:

| Рядок | Що каже |
|---|---|
| `ZoneId=3` | Файл прийшов із зони «Інтернет» |
| **HostUrl** | Звідки файл завантажено |
| **ReferrerUrl** | Сторінка, яка туди привела |

Ці поля пишуть Edge і Chrome, а також програми Office й архіватори на кшталт WinRAR.

Для розслідування це золото: воно може сказати, звідки взявся підозрілий файл. Власні поради Microsoft для пошуку
загроз додають застереження. Ці поля може записати будь-яка програма, тож вважайте їх твердженням, яке треба
перевірити, а не доказом.

### Схованка

Провідник їх не показує, тож альтернативні потоки даних — відома схованка. MITRE ATT&CK описує цей прийом як
T1564.004, із прикладами справжнього шкідливого ПЗ, яке тримає в потоках корисне навантаження й налаштування. Щоб
побачити потоки, скористайтеся `dir /r` у командному рядку, `Get-Item -Stream *` у PowerShell або інструментом
**Streams** із Sysinternals від Microsoft.

> [!WARNING]
> У FAT32 і exFAT потоків немає. Скопіюйте файл на флешку з FAT32 чи exFAT — і його потоки загубляться, разом із Mark of
> the Web. Відсутність Zone.Identifier не доводить, що файл не завантажували.

### На Mac: розширені атрибути

У macOS схожа ідея: **розширені атрибути**, додаткові іменовані значення, що зберігаються з файлом. Перший, на який
дивляться експерти, — **com.apple.quarantine**. Його може поставити програма, яка завантажила файл, а Gatekeeper
перевіряє його перед запуском застосунку. Побачити його можна командою `xattr -l`. Apple не документує формат значення,
тож читайте його як зачіпку, а не як доказ сам по собі.

## FAT32 і exFAT: файлові системи флешок

### FAT32

FAT стара й проста. Том FAT32 складається з трьох основних частин:

- **завантажувального сектора**, який описує том;
- **таблиці розміщення файлів** (FAT), з одним елементом на кожен кластер. Елемент містить номер наступного кластера
  файлу, позначку кінця ланцюжка або 0 для вільного кластера. Кластери файлу утворюють ланцюжок, яким ідуть по
  таблиці;
- **записів каталогу** по 32 байти: коротке ім'я, атрибути, дата й час створення, запису й доступу, перший кластер і
  розмір.

Поле розміру має 32 біти, тож окремий файл не може досягти 4 ГіБ. Тому великим відеофайлам потрібні exFAT або NTFS.

### exFAT

exFAT зберігає простоту FAT, але дозволяє дуже великі файли й накопичувачі: розміри мають 64 біти, а кластери можуть
бути до 32 МБ. Кілька речей працюють інакше, ніж у FAT32:

- **Бітова карта розподілу** каже, які кластери зайняті: 1 — зайнятий, 0 — вільний.
- Файл описує **набір записів каталогу**:
  - запис File (тип `85h`) із мітками часу;
  - запис Stream Extension з розміром і першим кластером;
  - записи File Name по 15 символів, загалом до 255 символів.
- Коли файл лежить одним суцільним шматком кластерів, exFAT так його й позначає і зовсім не використовує для нього
  FAT. Тоді першого кластера й розміру досить, щоб знайти весь файл.
- Кожна мітка часу зберігається в місцевому часі **зі зсувом від UTC** з кроком 15 хвилин. Прапорець каже, чи цей
  зсув дійсний. Це виправляє проблему FAT із часовими поясами, якщо пристрій, що записав файл, цей зсув
  заповнив.
- Серійний номер тому за задумом утворюється з дати й часу форматування.

### Чого вони не зберігають

Ні FAT32, ні exFAT не мають журналу, власників файлів, жорстких посилань чи альтернативних потоків даних. З прав
доступу в них лише кілька прапорців на кшталт «лише читання» й «прихований».

> [!NOTE]
> Флешка не скаже, який користувач скопіював файл. Для цього дивляться на комп'ютер, до якого її підключали, — це тема
> про сліди дій користувача у Windows, далі на шляху.

## ext4 у Linux

### Inode

ext4 — стандартна файлова система в багатьох системах Linux. Як і інші файлові системи UNIX, вона тримає метадані
файлу в **індексному дескрипторі** (inode): власник, права доступу, розмір, мітки часу і де лежать блоки даних. Запис
каталогу містить ім'я й номер inode. Inode пронумеровано, і `ls -i` показує номер файлу.

- Типовий розмір inode — **256 байтів**.
- Розташування даних зберігається як **екстенти**: «наступні 300 блоків, починаючи з блоку 52 000» замість переліку
  кожного блоку.
- Блоки зазвичай мають **4 096 байтів**.

### Мітки часу в ext4

У inode в ext4 є `atime` (доступ), `mtime` (зміна вмісту), `ctime` (зміна inode), `crtime` (створення) і `dtime`
(видалення). Документація ядра зазначає, що старий виклик `stat()` не повертає crtime і dtime. Новіший `statx()`
повертає час створення. Тому `stat` у сучасному Linux показує рядок **Birth**, а старіші інструменти можуть його не
бачити.

### Журнал

ext4 записує зміни через **журнал**, щоб збій не лишив файлову систему напівоновленою. Типово через журнал ідуть лише
метадані, а не вміст файлів. Для криміналістики важливо, що журнал може містити копії inode. Це одне з місць, де
шукають інструменти відновлення.

## APFS на пристроях Apple

Apple File System замінила HFS Plus як типову файлову систему в iOS 10.3 і macOS High Sierra (10.13). Розділ містить
один **контейнер**, а контейнер — кілька **томів**, які ділять його вільне місце.

### Копіювання під час запису, знімки й клони

APFS ніколи не змінює дані на диску на місці. Змінений об'єкт завжди записується в нове місце, і так APFS захищається
від наслідків збою (copy-on-write, копіювання під час запису). З цього випливають дві можливості, і обидві важливі для
експерта:

- **Знімки** (snapshots) — це подання всього тому на певний момент лише для читання. Time Machine щогодини робить
  локальні знімки на дисках з APFS, коли ввімкнено **Back Up Automatically**. Зберігає їх до 24 годин або доки не
  знадобиться місце. Файл, видалений після знімка, може ще бути в цьому знімку.
- **Клони** — це копії, які ділять ті самі блоки, доки одна з них не зміниться. Дві «копії» файлу на диску можуть
  бути одним набором блоків.

### Мітки часу

APFS зберігає для кожного файлу час створення, зміни, зміни атрибутів і доступу, усі — у наносекундах від 1 січня
1970 року UTC.

### Шифрування

На Mac з Apple silicon або чипом T2 внутрішній накопичувач зашифрований навіть тоді, коли FileVault вимкнено. Ключ
тоді захищено лише апаратним ідентифікатором чипа. iPhone іде далі — окремий ключ для кожного файлу. Сира копія
флеш-чипів без цих ключів марна, тож експерти працюють через сам пристрій. Це вже справа криміналістики macOS і
мобільних пристроїв, далі на шляху.

> [!NOTE]
> Apple називає один виняток — для старіших Mac без чипа T2, накопичувачів, які не постачалися разом із Mac, і
> зовнішніх носіїв. Там дані, записані й видалені *до* ввімкнення FileVault, не зашифровані, і їх можна відновити
> криміналістичними інструментами.

## Залишковий і нерозподілений простір

Файл майже ніколи не заповнює свій останній кластер точно. Невикористана частина цього кластера — **залишковий
простір файлу** (file slack). NIST визначає його як простір між логічним кінцем файлу і кінцем останньої одиниці
розміщення цього файлу.

<!-- pic: slack -->

**Нерозподілений простір** — це всі кластери, які зараз не належать жодному файлу. Саме там і живуть далі видалені
файли: цілі, шматками або частково перезаписані новішими. Пошук у ньому файлів за їхнім вмістом, без допомоги
індексу, називають **вирізанням файлів** (carving). Як робити це добре — у темі про відновлення видалених даних, далі
на шляху.

Обидва — причина, з якої експерти знімають образ усього диска, а не копіюють видимі файли. NIST визначає образ диска
як побітову копію носія разом із вільним і залишковим простором.

## Що насправді відбувається, коли видаляють файл

Огляд цифрової криміналістики від NIST (2022) каже прямо. Коли файл видаляють, файлова система зазвичай не стирає
його вміст із жорсткого диска. Вона позначає файл як видалений і додає його місце до списку того, що можна
використати знову. Саме на цьому й будуються криміналістичні інструменти.

### Кошик

Видалення файлу в Провіднику зазвичай його зовсім не видаляє. Його переміщують у приховану теку `$Recycle.Bin` на тому
самому диску, у підтеку з назвою за
[SID](/ua/roadmap/topics/windows-basics/#sid-номер-за-іменем) користувача. Там він стає двома файлами:

- файлом `$R` із вмістом;
- файлом `$I` з початковим шляхом і часом видалення.

Тож Кошик (Recycle Bin) може сказати, хто що видалив і коли.

<!-- pic: delete -->

### Файлова система за файловою системою

| Файлова система | Що змінює видалення | Що зазвичай лишається, доки місце не займуть |
|---|---|---|
| NTFS | Запис MFT позначається як невикористовуваний; кластери звільняються; журнал записує File delete | Запис: ім'я, мітки часу, розмір, список кластерів, а для малого файлу — весь вміст |
| FAT32 | Перший байт запису каталогу стає `E5h`; кластери позначаються в FAT як вільні, і ланцюжок рветься | Решта запису: більша частина короткого імені, розмір, перший кластер |
| exFAT | Біт «використовується» в записах скидається (`85h` стає `05h`); кластери звільняються в бітовій карті | Ім'я, розмір і перший кластер; для суцільного файлу — усе, що потрібно, щоб його знайти |
| ext4 | Кількість посилань і розмір стають 0, екстенти стерто, ставиться час видалення | Власник, права доступу, час створення й видалення; вміст у блоках |

Чому ці відмінності важливі, видно з власних тестів інструментів від NIST:

- На NTFS інструменти відновили всі видалені тестові файли.
- На FAT з того, що лишилося, вдавалося визначити лише перший кластер видаленого файлу.
- Підтримка exFAT, ext3 і ext4 подекуди кульгала.

Посібник e2fsprogs каже те саме про ext3 і ext4 з іншого боку. Після видалення блоки даних inode більше не доступні
через сам inode.

> [!NOTE]
> В exFAT скинутий біт «використовується» означає, що запис вільний для повторного використання. Зазвичай це тому, що
> файл видалили, але не завжди, тож перевірте, перш ніж писати у звіті «видалено».

Ось як це виглядає в ext4 на справжній тестовій файловій системі: файл на 23 байти записали, а потім прибрали командою
`rm`.

<!-- pic: ext4del -->

### Linux: видалений файл, який досі відкритий

У Linux `rm` прибирає ім'я. Якщо це було останнє ім'я файлу і жодна програма не тримає його відкритим, файл видаляється, а
його місце можна використати знову. Але якщо програма досі тримає файл відкритим, він існує, доки програма його не
закриє. Так запущена програма може видалити власний файл і працювати далі. І так експерт усе ще може скопіювати його з
[`/proc`](/ua/roadmap/topics/linux-basics/#зазираємо-в-proc).

### SSD і TRIM

На SSD видалені дані живуть набагато коротше. Коли файлова система звільняє місце, операційна система може повідомити
про це накопичувач командою **TRIM** (UNMAP на накопичувачах SCSI). Накопичувач згодом стирає ці блоки, коли йому
зручно.

- **Windows** типово надсилає такі «сповіщення про видалення» на NTFS. Команда
  `fsutil behavior query DisableDeleteNotify` це показує: 0 означає, що вони ввімкнені.
- **Linux** може робити TRIM під час кожного видалення з параметром монтування `discard` або пакетами командою
  `fstrim`. В Ubuntu 24.04 `fstrim.timer` запускається раз на тиждень.

Огляд NIST додає наслідок для створення образів. Два хеші того самого SSD можуть не збігтися, якщо першого разу
звільнені через TRIM дані ще не було стерто.

> [!TIP]
> На SSD видалений файл — це перегони з часом, тож знімайте образ якомога раніше.

## Як це виглядає на роботі

Компанія підозрює, що працівник, який звільняється, забрав прайс-лист і замів сліди. Ось вигадані нотатки експерта з
образу ноутбука, де поєднано журнал змін (`$J`) і MFT:

```
Made-up notes · laptop EX-4471, drive C: (NTFS) · all times UTC

$J    2026-11-12 08:14:05  price-list.xlsx  File create
$J    2026-11-12 08:14:05  price-list.xlsx  Stream change
$J    2026-11-12 08:20:41  price-list.xlsx  Basic info change
$J    2026-11-12 08:31:17  price-list.xlsx  File delete | Close
$MFT  record 81437  in use: no · sequence 7
$MFT  record 81437  $SI born 2023-01-09 10:00:00
$MFT  record 81437  $FN born 2026-11-12 08:14:05
$MFT  record 81437  $DATA: 3 runs
$MFT  record 81437  Zone.Identifier: HostUrl=https://files.example.com/…
```

Читаємо згори:

1. **08:14:05, File create і Stream change:** файл з'явився, і в ту саму мить до нього додали іменований потік. Запис
   досі містить цей потік — Zone.Identifier з адресою завантаження: схоже на завантаження через браузер. Ці поля може
   записати будь-яка програма, тож перевірте й історію браузера.
2. **08:20:41, Basic info change:** щось змінило атрибути чи мітки часу файлу.
3. **Дві мітки «born»:** $SI каже — січень 2023 року, $FN — 12 листопада 2026 року, момент File create. Час, який
   показав би Провідник, відсунули назад більш ніж на три роки. Це узгоджується з timestomping. Але ще не каже, хто і
   навіщо це зробив: знайдіть програму, яка працювала о 08:20:41.
4. **08:31:17, File delete | Close:** файл видалили. Якщо в Кошику немає відповідного файлу `$I`, це натякає, що файл
   туди не потрапляв: Shift+Delete, командний рядок або скрипт.
5. **«in use: no», sequence 7, кластери досі перелічено:** запис звільнили (його порядковий номер щоразу зростає), але
   ще не зайняли. Тож він досі каже, які кластери тримали вміст. На жорсткому диску вони, можливо, досі його тримають.
   На SSD з увімкненим TRIM вони вже можуть бути порожні: перевірте, перш ніж щось обіцяти.

Де це знадобиться:

- **Аналітики з цифрової криміналістики** будують такі хронології з MFT і журналу майже в кожній справі з Windows. А
  ще відновлюють видалені файли з того, що лишила файлова система.
- **Фахівці з реагування на інциденти** за журналом бачать, що зловмисник створив, перейменував і видалив, часто за
  кілька годин до того, як це хтось помітив.
- **Мисливці на загрози** шукають альтернативні потоки даних, у яких більше, ніж Mark of the Web.
- **Аналітики SOC** читають Zone.Identifier, щоб побачити, звідки завантажено підозрілий файл.
- **Слідчі з кіберзлочинів** працюють із флешками й SD-картками і мають знати, що FAT32 і exFAT записують, а що — ні.

## Спробуйте самі

Приблизно п'ятнадцять хвилин на кожну систему. Ви подивитеся на налаштування власної файлової системи, створите
маленький тестовий файл і побачите, що файлова система зберігає і що насправді робить видалення. Нічого не зміниться,
крім тестових файлів, які ви видалите наприкінці.

> [!NOTE]
> Команди й те, що вони виводять, наведено англійською. Якщо ваша система українською, деякі повідомлення й назви
> полів можуть бути перекладені. Назви кнопок і меню наведено так, як вони виглядають англійською.

<!-- for: windows -->

Відкрийте PowerShell **від імені адміністратора** (клацніть правою кнопкою **Windows PowerShell** або **Terminal** у
меню «Пуск» і виберіть **Run as administrator**): без цього `fsutil` не працює. Потім виконуйте по одній:

```powershell
Set-Location $env:TEMP
Set-Content evidence.txt "Meeting moved to 15:00"
Add-Content evidence.txt -Stream notes -Value "Hidden note"
Get-Item evidence.txt -Stream *
Get-Content evidence.txt -Stream notes
$dl = "$env:USERPROFILE\Downloads\*"
Get-Item $dl -Stream Zone.Identifier -ErrorAction SilentlyContinue
fsutil fsinfo ntfsinfo C:
fsutil behavior query disablelastaccess
fsutil behavior query DisableDeleteNotify
Remove-Item evidence.txt
fsutil usn readjournal C: | Select-String "evidence.txt" -Context 0,6
```

На що дивитися:

1. **Два потоки в одному файлі:** `Get-Item -Stream *` показує `:$DATA` (основний потік) і `notes`, кожен зі своєю
   довжиною. Провідник показав би лише перший.
2. **Ваші завантаження:** виберіть файл зі списку й прочитайте його позначку командою
   `Get-Content "$env:USERPROFILE\Downloads\<ім'я файлу>" -Stream Zone.Identifier`. Шукайте `ZoneId=3` і `HostUrl`.
3. **`ntfsinfo`:** знайдіть **Bytes Per Cluster** (найпевніше, 4096) і **Bytes Per FileRecord Segment** (1024 або
   4096 на диску з «рідними» секторами по 4 КБ).
4. **`disablelastaccess`:** значення — це пара прапорців: 1 означає, що оновлення часу доступу вимкнено, 2 — що
   Windows вирішує під час запуску («system managed»). Тож 0 чи 2 — увімкнено, 1 чи 3 — вимкнено.
5. **`DisableDeleteNotify`:** 0 означає, що Windows надсилає TRIM на SSD.
6. **Журнал:** прочитати весь журнал може зайняти хвилину. Кожен збіг — це запис із **File name**, а далі **Reason**
   і **Time stamp**. Ви маєте знайти створення свого файлу, додавання потоку і **File delete | Close**, хоча файлу вже
   немає.

<!-- for: macos -->

Відкрийте «Термінал» (Terminal) і виконуйте по одній:

```sh
diskutil info / | grep "File System Personality"
diskutil apfs list
tmutil listlocalsnapshots /
echo "Meeting moved to 15:00" > evidence.txt
stat -f "Born: %SB  Modified: %Sm  Changed: %Sc  Accessed: %Sa" evidence.txt
ls -l@ ~/Downloads | head -20
rm evidence.txt
```

На що дивитися:

1. **File System Personality:** найпевніше, **APFS**.
2. **`diskutil apfs list`:** один контейнер із кількома томами, які ділять його вільне місце. Подивіться на їхні ролі,
   наприклад System і Data.
3. **Знімки:** якщо Time Machine робить резервні копії автоматично, ви побачите назви на кшталт
   `com.apple.TimeMachine.…local`. Кожен такий знімок — це цілий том, «заморожений» на той момент.
4. **Чотири мітки часу:** час створення, зміни, зміни метаданих і доступу нового файлу, усі — та сама секунда.
5. **Розширені атрибути:** у файлів із символом `@` після прав доступу є розширені атрибути, їх перелічено під кожним
   файлом. Виберіть завантажений файл і виконайте `xattr -l ~/Downloads/<ім'я файлу>`, щоб побачити
   `com.apple.quarantine`.

<!-- for: linux -->

Тут ви побачите видалення на власні очі — у тестовій файловій системі на 64 МБ, яка живе в одному файлі. Для
монтування потрібен `sudo`. Повні шляхи до `mkfs.ext4` і `debugfs` працюють навіть там, де `/usr/sbin` немає у PATH,
як у Debian. Виконуйте по одній:

```sh
cd /tmp
truncate -s 64M lab.img
/usr/sbin/mkfs.ext4 -q lab.img
mkdir lab
sudo mount -o loop lab.img lab
sudo chown "$USER" lab
echo "Meeting moved to 15:00" > lab/evidence.txt
sync
stat lab/evidence.txt
rm lab/evidence.txt
sync
sudo umount lab
/usr/sbin/debugfs -R "stat <12>" lab.img
grep -a -c "Meeting moved" lab.img
```

Потім зробіть TRIM, подивіться ще раз і приберіть за собою:

```sh
sudo mount -o loop lab.img lab
sudo fstrim -v lab
sudo umount lab
grep -a -c "Meeting moved" lab.img
rm -r lab lab.img
```

На що дивитися:

1. **`stat`:** **Inode** файлу (найпевніше, 12 — перший вільний для файлів) і чотири мітки часу, разом із **Birth**.
   Якщо ваш inode не 12, підставте свій номер у команду `debugfs`.
2. **`debugfs`:** видалений inode досі на місці, з **Links: 0**, **Size: 0**, без екстентів, із **crtime** і
   **dtime**. `debugfs` відкриває образ лише для читання, якщо не додати `-w`.
3. **Перший `grep`:** виводить `1`. Файлу немає в жодному індексі, але його текст досі в образі.
4. **Другий `grep`:** після `fstrim` виводить `0`. TRIM сказав сховищу під файловою системою, що ці блоки вільні, і
   їх очистили. Ось що SSD може зробити з видаленим файлом.

<!-- /for -->

А тепер дайте відповідь: що ви змогли б довести про файл після першого `grep`, а чого — ні? І чому на SSD з TRIM
відповідь зовсім інша?

## Перевірте себе

<!-- pic: quiz -->

## Дізнатися більше

- [The Sleuth Kit](https://wiki.sleuthkit.org/TSK-Tool-Overview/): безкоштовні консольні інструменти, які читають NTFS,
  FAT, exFAT і ext з образу, шар за шаром. `fls` перелічує імена (і видалені теж), а `istat` показує запис чи inode
  (англійською).
- [MFTECmd](https://github.com/EricZimmerman/MFTECmd): безкоштовний розбирач `$MFT`, `$J`, `$LogFile` і `$Boot` від
  Еріка Ціммермана, який перетворює їх на таблиці, які можна сортувати й шукати (англійською).
- [Образи NIST CFReDS для відновлення видалених файлів](https://cfreds-archive.nist.gov/dfr-test-images.html): малі
  тестові образи FAT, exFAT, NTFS і ext із видаленими файлами. До них додано опис того, що має бути відновлено
  (англійською).
- [Специфікація exFAT від Microsoft](https://learn.microsoft.com/windows/win32/fileio/exfat-specification): уся
  файлова система, від завантажувального сектора до записів каталогу, в одному зрозумілому документі (англійською).
- [Документація ядра Linux про ext4](https://docs.kernel.org/filesystems/ext4/inodes.html) і
  [Apple File System Reference](https://developer.apple.com/support/apple-file-system/Apple-File-System-Reference.pdf):
  структури на диску просто від їхніх творців (англійською).
