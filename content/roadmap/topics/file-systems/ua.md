---
# Roadmap topic. Its title and summary show on every job page that lists "file-systems" in learn.yml.
# The text under the dashes is the topic's own page: lvlulcuma.com/ua/roadmap/topics/file-systems/
# How these pages are written: docs/claude/roadmap-topic.md
title: "Файлові системи для криміналістики"
summary: "Як диски зберігають файли і які сліди це залишає: NTFS ($MFT, журнал змін $UsnJrnl, альтернативні потоки даних, чотири позначки часу MACB), FAT32 і exFAT на флешках, ext4 і APFS, а також залишковий (slack) і нерозподілений простір і що насправді відбувається, коли файл видаляють."
date: 2026-12-07
revisions:
  - date: 2026-12-19
    note: "Коротше й простіше: 15 хвилин замість 29."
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

- Полиці — це диск, поділений на однакові комірки: **кластери**.
- Каталог — це **індекс** файлової системи: картка на кожну книжку з назвою, датами й комірками.
- Журнал бібліотекаря, де записано кожне надходження, перейменування й вилучення, — це **журнал змін**.
- Записка, схована під обкладинкою книжки, — це **альтернативний потік даних**.
- Щоб вилучити книжку, бібліотекар лише позначає її картку «списано». Книжка стоїть на полиці, доки її місце не
  знадобиться: це **видалений файл**.
- Тонка книжка в широкій комірці лишає проміжок, де ще можуть лежати сторінки старішої: це **залишковий простір**
  (slack).

<mark>Файлова система зберігає дві речі: вміст і індекс, який каже, де лежить вміст і як він називається. Видалення
файлу зазвичай змінює лише індекс. А майже кожна зміна лишає слід, який можна прочитати: мітку часу, запис у журналі,
звільнений запис.</mark> Ці сліди кажуть експертові, коли файл з'явився, звідки взявся, що його змінювало і що з ним
сталося після того, як він «зник».

Після цієї сторінки ви зможете:

- прочитати запис MFT в NTFS і його чотири мітки часу MACB та помітити, коли їм не можна вірити;
- використати в розслідуванні журнал змін $UsnJrnl і альтернативні потоки даних;
- відрізнити FAT32, exFAT, ext4 і APFS;
- пояснити, що насправді відбувається, коли файл видаляють, на жорсткому диску й на SSD.

## Слова, які знадобляться

- **Кластер:** найменший шматок, який файлова система видає файлу, зазвичай 4 КБ. У Linux це **блок**.
- **Том:** частина диска з власною файловою системою, наприклад `C:`. Ще кажуть «розділ».
- **Метадані:** дані про файл: ім'я, розмір, мітки часу, власник і де лежить вміст.

> [!NOTE]
> Усе це читають із криміналістичного образу, ніколи з оригінального диска: див.
> [Як працює цифрова криміналістика](/ua/roadmap/topics/forensic-fundamentals/#ніколи-не-працюйте-з-оригіналом).

## Як диск зберігає файл

Накопичувач — це довгий ряд пронумерованих секторів. Файлова система об'єднує їх у кластери й дає кожному файлу цілі
кластери: якщо кластер має 4 КБ, файл на 100 байтів однаково займає 4 КБ. NTFS і ext4 типово використовують 4 КБ.

Кожна файлова система на цій сторінці ділить роботу однаково. **Вміст** іде в кластери. **Індекс** записує все інше:
ім'я, розмір, мітки часу, власника і, найголовніше, які кластери тримають вміст.

<!-- pic: save -->

Цей поділ пояснює більшу частину криміналістики файлових систем: видалення файлу змінює індекс, тож вміст часто
вціліє.

| Файлова система | Де трапляється | Її індекс | Як зберігається час |
|---|---|---|---|
| NTFS | Системні диски й диски з даними у Windows | Головна таблиця файлів ($MFT) | UTC, з точністю до 100 наносекунд |
| FAT32 | Флешки й SD-картки до 32 ГБ | Таблиця FAT і 32-байтові записи каталогу | Місцевий час, час запису з точністю до 2 секунд |
| exFAT | Флешки й SD-картки понад 32 ГБ | Бітова карта розподілу й набори записів каталогу | Місцевий час плюс зсув від UTC |
| ext4 | Багато систем Linux | Inode | Секунди від 1970 року (UTC) з наносекундами |
| APFS | Mac (macOS 10.13 і новіші), iPhone (iOS 10.3 і новіші) | B-дерева записів | Наносекунди від 1970 року (UTC) |

## NTFS: головна таблиця файлів

### Один запис на файл

Серце NTFS — **Master File Table**, або **$MFT**, головна таблиця файлів: щонайменше один запис на кожен файл,
включно з самою MFT. Кожен такий **запис файлу** має номер і зазвичай займає **1 024 байти** (4 КБ на дисках із
«рідними» секторами по 4 КБ).

Таблиця лише росте. Запис видаленого файлу позначається як вільний і може знову знадобитися. Але MFT не зменшується,
тож у ній можуть лишатися записи файлів, видалених давно. Кожен запис має прапорець **«використовується»** (in use) і
**порядковий номер** (sequence number), що зростає щоразу, коли запис звільняють.

### Що в записі: атрибути

Запис — це список **атрибутів**. Усе про файл — атрибут, і його вміст теж:

| Атрибут | Код типу | Що в ньому |
|---|---|---|
| $STANDARD_INFORMATION | 0x10 | Мітки часу, атрибути файлу («лише читання», «прихований»…), кількість жорстких посилань |
| $FILE_NAME | 0x30 | Ім'я, запис батьківської теки і чотири власні мітки часу |
| $DATA | 0x80 | Вміст. У файлу їх може бути кілька: див. альтернативні потоки даних |
| $INDEX_ROOT, $INDEX_ALLOCATION | 0x90, 0xA0 | У теки: індекс імен, які в ній лежать (`$I30`) |

<!-- pic: mftrecord -->

Атрибут або **резидентний**, тобто зберігається в самому записі, або **нерезидентний**, тобто лежить у кластерах
деінде. Малий файл на кілька сотень байтів може повністю поміститися у свій запис. Коли його видаляють, увесь його
вміст лишається у звільненому записі, доки той не займе інший файл.

## Мітки часу: чотири мітки MACB

Криміналістичні інструменти описують мітки часу файлу чотирма літерами:

- **M, modified (змінено):** коли востаннє записано вміст.
- **A, accessed (доступ):** коли файл востаннє читали.
- **C, changed (змінено метадані):** коли змінилися метадані (в NTFS — запис MFT, у Linux — inode).
- **B, born (створено):** коли файл створили.

> [!WARNING]
> У Linux **ctime — це не час створення**. Це час, коли востаннє змінився inode. Плутати їх — класична помилка
> початківців.

### NTFS тримає два набори

Файл в NTFS має свої чотири мітки часу двічі: в **$STANDARD_INFORMATION** ($SI) і в **$FILE_NAME** ($FN). Windows
показує мітки з $SI. Будь-яка програма з потрібним доступом може їх змінити, і зловмисники цим користуються, щоб новий
файл виглядав старим: **timestomping** (ATT&CK T1070.006). Змінити $FN набагато важче.

Тож час створення в $SI на роки раніший за час у $FN — класичне питання, яке варто поставити. Але це не доказ:
програми змінюють мітки часу й з чесних причин.

### Мітки, яким не можна вірити повністю

Windows часто не оновлює час останнього доступу, тож спершу перевірте налаштування. FAT зберігає місцевий час, а час
запису — лише з точністю до 2 секунд: копія на флешці може «постаршати» на 2 секунди.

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

NTFS веде журнал змін для кожного тому: **журнал змін USN**. Він живе в системній теці $Extend, у файлі $UsnJrnl, а
криміналістичні інструменти читають його потік під назвою `$J`. Кожен запис називає файл і **Reason** (причину) зміни:

<!-- pic: usn -->

| Reason | Прапорець | Що означає |
|---|---|---|
| File create | `0x00000100` | Створено |
| Data extend | `0x00000002` | Додано дані |
| Rename: old name / new name | `0x00001000` / `0x00002000` | Перейменовано; в одному записі старе ім'я, в іншому нове |
| Basic info change | `0x00008000` | Змінено атрибути чи мітки часу |
| Stream change | `0x00200000` | Іменований потік додано, видалено чи перейменовано |
| File delete | `0x00000200` | Видалено |
| Close | `0x80000000` | Файл закрито |

Поки файл відкритий, зміни збираються в одному записі, а коли його закривають, з'являється останній запис із **Close**.

Журнал переживає файли, які описує: коли запис MFT файлу вже зайняв інший, журнал досі може містити ім'я файлу і його
історію. NTFS обрізає найстаріші записи, тож збирайте журнал рано.

> [!NOTE]
> NTFS веде ще й **$LogFile**, журнал для відновлення після збою. Інструменти теж можуть шукати в ньому недавні зміни.

## Альтернативні потоки даних

В NTFS у файлу може бути кілька **потоків** вмісту. Основний не має назви; додаткові іменовані — це
**альтернативні потоки даних**, які записують як `файл:потік`. Провідник показує розмір лише основного потоку, тож
файл, який виглядає порожнім, може нести мегабайти поруч.

<!-- pic: streams -->

Коли браузер зберігає завантаження, він додає потік під назвою **Zone.Identifier** — «позначку інтернету» (Mark of the
Web). `ZoneId=3` означає інтернет, **HostUrl** — звідки файл завантажено, а **ReferrerUrl** — сторінку, яка туди
привела. Це може сказати, звідки взявся підозрілий файл. Але ці поля може записати будь-яка програма, тож вважайте їх
твердженням, яке треба перевірити.

Провідник їх не показує, тож потоки ще й відома схованка (ATT&CK T1564.004). Побачити їх можна через `dir /r`,
`Get-Item -Stream *` або **Streams** із Sysinternals.

> [!WARNING]
> У FAT32 і exFAT потоків немає. Скопіюйте файл на таку флешку — і його потоки загубляться, разом із Mark of the Web.

На Mac у файлів натомість є **розширені атрибути**. Перший, на який дивляться, — **com.apple.quarantine**: його
ставить програма, яка завантажила файл, і перевіряє Gatekeeper (`xattr -l`). Apple не документує його формат, тож
вважайте його зачіпкою.

## FAT32 і exFAT: файлові системи флешок

**FAT32** стара й проста. Таблиця розміщення файлів має один елемент на кожен кластер, і він вказує на наступний
кластер файлу, тож кластери файлу утворюють ланцюжок. 32-байтовий **запис каталогу** містить коротке ім'я, мітки
часу, перший кластер і розмір. Поле розміру має 32 біти, тож жоден файл не досягає 4 ГіБ.

**exFAT** дозволяє дуже великі файли й накопичувачі. **Бітова карта розподілу** каже, які кластери зайняті. Файл — це
**набір записів каталогу**, що починається із запису File (тип `85h`). Кожна мітка часу має **зсув від UTC**, що
виправляє проблему FAT із часовими поясами, якщо пристрій, що записав файл, цей зсув заповнив.

> [!NOTE]
> Ні FAT32, ні exFAT не мають журналу, власників файлів чи альтернативних потоків даних. Флешка не скаже, хто
> скопіював файл: для цього дивляться на комп'ютер, до якого її підключали.

## ext4 у Linux

ext4 тримає метадані файлу в **індексному дескрипторі** (inode, типово 256 байтів): власник, права доступу, розмір,
мітки часу і де лежать блоки даних. Запис каталогу містить лише ім'я й номер inode (його показує `ls -i`).

У inode є `atime`, `mtime`, `ctime`, `crtime` (створення) і `dtime` (видалення). `stat` у сучасному Linux показує час
створення як **Birth**; старіші інструменти можуть його не бачити. **Журнал** змін метаданих в ext4 може містити
старіші копії inode.

## APFS на пристроях Apple

Apple File System — типова файлова система з iOS 10.3 і macOS High Sierra (10.13). Вона ніколи не змінює дані на
місці: змінений об'єкт записується в нове місце. З цього випливають дві можливості:

- **Знімки** (snapshots) — подання всього тому лише для читання. Time Machine щогодини робить локальні знімки, коли
  резервні копії створюються автоматично, і зберігає їх до 24 годин. Видалений файл може ще бути в знімку.
- **Клони** — копії, які ділять ті самі блоки, доки одна з них не зміниться.

На Mac з Apple silicon або чипом T2 внутрішній накопичувач зашифрований завжди, навіть коли FileVault вимкнено.
iPhone дає кожному файлу власний ключ. Сира копія флеш-чипів без цих ключів марна, тож експерти працюють через сам
пристрій.

> [!NOTE]
> На старіших Mac без чипа T2 і на зовнішніх носіях дані, записані й видалені *до* ввімкнення FileVault, не
> зашифровані. Їх можна відновити.

## Залишковий і нерозподілений простір

Файл майже ніколи не заповнює свій останній кластер. Невикористана решта — це **залишковий простір файлу** (file
slack): простір між кінцем файлу і кінцем його останнього кластера.

<!-- pic: slack -->

**Нерозподілений простір** — це всі кластери, які не належать жодному файлу. Там живуть далі видалені файли, цілі або
шматками. Пошук там файлів за їхнім вмістом, без індексу, називають **вирізанням файлів** (carving). Через обидва
простори експерти знімають образ усього диска: образ диска — це побітова копія разом із вільним і залишковим
простором.

## Що насправді відбувається, коли видаляють файл

На жорсткому диску видалення файлу зазвичай не стирає його вміст. Файлова система позначає файл як видалений, а його
місце — як вільне.

**Кошик** не робить навіть цього. Провідник переміщує файл у приховану теку `$Recycle.Bin`, у підтеку з назвою за
[SID](/ua/roadmap/topics/windows-basics/#sid-номер-за-іменем) користувача. Файл `$R` зберігає вміст, а файл `$I` —
початковий шлях і час видалення.

<!-- pic: delete -->

| Файлова система | Що змінює видалення | Що зазвичай лишається, доки місце не займуть |
|---|---|---|
| NTFS | Запис MFT позначається як невикористовуваний; кластери звільняються; журнал записує File delete | Запис: ім'я, мітки часу, розмір, список кластерів, а для малого файлу — весь вміст |
| FAT32 | Перший байт запису каталогу стає `E5h`; кластери позначаються в FAT як вільні, і ланцюжок рветься | Решта запису: більша частина короткого імені, розмір, перший кластер |
| exFAT | Біт «використовується» в записах скидається (`85h` стає `05h`); кластери звільняються в бітовій карті | Ім'я, розмір і перший кластер; для суцільного файлу — усе, що потрібно, щоб його знайти |
| ext4 | Кількість посилань і розмір стають 0, екстенти стерто, ставиться час видалення | Власник, права доступу, час створення й видалення; вміст у блоках |

У тестах інструментів від NIST на NTFS вдалося відновити всі видалені тестові файли, а на FAT — визначити лише перший
кластер файлу. Ось випадок ext4 на справжній тестовій файловій системі: файл на 23 байти, прибраний командою `rm`:

<!-- pic: ext4del -->

У Linux файл, який програма досі тримає відкритим, існує, доки вона його не закриє. Тому експерт усе ще може
скопіювати видалений файл запущеної програми з [`/proc`](/ua/roadmap/topics/linux-basics/#зазираємо-в-proc).

**На SSD видалені дані живуть недовго.** Командою **TRIM** система каже накопичувачу, які блоки вільні, і той згодом
їх стирає. Windows робить це типово. На SSD знімайте образ якомога раніше.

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

1. **08:14:05, File create і Stream change:** файл з'явився із Zone.Identifier і адресою завантаження. Схоже на
   завантаження через браузер; перевірте й історію браузера.
2. **08:20:41, Basic info change:** щось змінило атрибути чи мітки часу файлу.
3. **Дві мітки «born»:** $SI каже — січень 2023 року, $FN — момент File create. Це узгоджується з timestomping.
   Знайдіть програму, яка працювала о 08:20:41.
4. **08:31:17, File delete | Close:** файл видалили. Якщо немає відповідного файлу `$I`, це натякає, що він оминув
   Кошик.
5. **«in use: no», кластери досі перелічено:** запис звільнили, але ще не зайняли, тож він досі каже, які кластери
   тримали вміст. На SSD з TRIM вони вже можуть бути порожні.

Де це знадобиться:

- **Аналітики з цифрової криміналістики** будують такі хронології майже в кожній справі з Windows.
- **Фахівці з реагування на інциденти** за журналом бачать, що зловмисник створив, перейменував і видалив.
- **Слідчі з кіберзлочинів** мають знати, що флешки записують, а що — ні.

## Спробуйте самі

Приблизно п'ятнадцять хвилин на кожну систему. Нічого не зміниться, крім тестового файлу, який ви видалите
наприкінці.

> [!NOTE]
> Команди й те, що вони виводять, наведено англійською. Якщо ваша система українською, деякі повідомлення й назви
> полів можуть бути перекладені.

<!-- for: windows -->

Відкрийте PowerShell **від імені адміністратора** (без цього `fsutil` не працює) і виконуйте по одній:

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

1. `Get-Item -Stream *` показує два потоки в одному файлі: `:$DATA` і `notes`.
2. Позначку завантаження прочитайте командою `Get-Content "$env:USERPROFILE\Downloads\<ім'я файлу>" -Stream Zone.Identifier`.
3. `ntfsinfo` показує **Bytes Per Cluster** і **Bytes Per FileRecord Segment**.
4. `disablelastaccess`: 0 чи 2 — оновлення часу доступу ввімкнено, 1 чи 3 — вимкнено. `DisableDeleteNotify`: 0
   означає, що TRIM увімкнено.
5. Журнал показує створення вашого файлу, його новий потік і **File delete | Close**, хоча файлу вже немає.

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

1. **File System Personality:** найпевніше, **APFS**, а `diskutil apfs list` показує один контейнер із кількома
   томами.
2. Якщо Time Machine робить резервні копії автоматично, ви побачите знімки з назвами `com.apple.TimeMachine.…local`.
3. Чотири мітки часу нового файлу — та сама секунда.
4. У файлів із `@` є розширені атрибути. `xattr -l ~/Downloads/<ім'я файлу>` показує `com.apple.quarantine`.

<!-- for: linux -->

Тестова файлова система на 64 МБ в одному файлі покаже видалення на власні очі. Для монтування потрібен `sudo`.
Виконуйте по одній:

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

1. `stat` показує **Inode** файлу (найпевніше, 12; якщо ні, підставте свій номер) і його час **Birth**.
2. `debugfs` показує видалений inode: **Links: 0**, **Size: 0**, без екстентів, із **crtime** і **dtime**.
3. Перший `grep` виводить `1`: файлу немає в жодному індексі, але його текст досі в образі.
4. Після `fstrim` він виводить `0`. Ось що SSD може зробити з видаленим файлом.

<!-- /for -->

А тепер дайте відповідь: що ви змогли б довести про файл після першого `grep`, а чого — ні?

## Перевірте себе

<!-- pic: quiz -->

## Дізнатися більше

- [The Sleuth Kit](https://wiki.sleuthkit.org/TSK-Tool-Overview/): безкоштовні інструменти, які читають файлові
  системи з образу. `fls` перелічує імена, і видалені теж (англійською).
- [MFTECmd](https://github.com/EricZimmerman/MFTECmd): безкоштовний розбирач від Еріка Ціммермана, який перетворює
  `$MFT`, `$J` і `$LogFile` на таблиці для пошуку (англійською).
- [Образи NIST CFReDS для відновлення видалених файлів](https://cfreds-archive.nist.gov/dfr-test-images.html): малі
  тестові образи з видаленими файлами й тим, що має бути відновлено (англійською).
- [Специфікація exFAT від Microsoft](https://learn.microsoft.com/windows/win32/fileio/exfat-specification),
  [документація ядра Linux про ext4](https://docs.kernel.org/filesystems/ext4/inodes.html) і
  [Apple File System Reference](https://developer.apple.com/support/apple-file-system/Apple-File-System-Reference.pdf):
  структури на диску від їхніх творців (англійською).
