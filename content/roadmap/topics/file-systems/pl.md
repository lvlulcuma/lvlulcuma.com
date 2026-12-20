---
# Roadmap topic. Its title and summary show on every job page that lists "file-systems" in learn.yml.
# The text under the dashes is the topic's own page: lvlulcuma.com/pl/roadmap/topics/file-systems/
# How these pages are written: docs/claude/roadmap-topic.md
title: "Systemy plików w informatyce śledczej"
summary: "Jak dyski przechowują pliki i jakie ślady to zostawia: NTFS ($MFT, dziennik zmian $UsnJrnl, alternatywne strumienie danych, cztery znaczniki czasu MACB), FAT32 i exFAT na pendrive'ach, ext4 i APFS, a także przestrzeń slack i przestrzeń nieprzydzielona oraz co naprawdę się dzieje, gdy plik zostaje usunięty."
date: 2026-12-07
revisions:
  - date: 2026-12-19
    note: "Krócej i prościej: 15 minut zamiast 29."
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
      - where: "Zapisujesz plik"
        steps: ["System plików znajduje wolne klastry", "Zapisuje w nich zawartość"]
      - where: "Potem indeks"
        steps: ["Zapisuje nazwę, rozmiar i czasy", "Zapisuje, w których klastrach leży zawartość", "Oznacza te klastry jako zajęte"]
    caption: "Każdy system plików ma te dwie części: zawartość i indeks, który ją odnajduje. Usunięcie pliku zwykle zmienia indeks, a nie zawartość."
  # A made-up MFT record for a downloaded spreadsheet.
  mftrecord:
    kind: window
    title: "Rekord MFT 81437 (zmyślony)"
    lead: ["price-list.xlsx", "w folderze Downloads, rekord 81437, numer sekwencyjny 6"]
    head: ["Część", "Co zawiera"]
    rows:
      - ["Nagłówek", "Sygnatura <code>FILE</code>, flaga <strong>in use</strong> („w użyciu”), numer sekwencyjny 6"]
      - ["$STANDARD_<wbr>INFORMATION", "Cztery znaczniki czasu (MACB) i atrybuty takie jak „tylko do odczytu” i „ukryty”"]
      - ["$FILE_NAME", "Nazwa, folder, w którym leży plik (rekord 81102), i cztery kolejne znaczniki czasu"]
      - ["$DATA", "Nierezydentny: lista klastrów, w których leży arkusz"]
      - ["$DATA o nazwie Zone.<wbr>Identifier", "Rezydentny: <code>[ZoneTransfer]</code>, <code>ZoneId=3</code>, …"]
    mark: 4
    caption: "Małe wartości leżą w samym rekordzie (rezydentne). Duże — w klastrach w innym miejscu dysku, a rekord trzyma listę, gdzie dokładnie (nierezydentne)."
  # One made-up change journal record, with the fields fsutil prints.
  usn:
    kind: window
    title: "Jeden wpis dziennika zmian (zmyślony)"
    head: ["Pole", "Wartość"]
    rows:
      - ["Usn", "…"]
      - ["File name", "price-list.xlsx"]
      - ["Reason", "<code>0x80000200</code>: File delete | Close"]
      - ["Time stamp", "2026-11-12 08:31:17 (zapisany w UTC)"]
      - ["File ID", "rekord MFT pliku i jego numer sekwencyjny"]
      - ["Parent file ID", "folder, w którym był plik"]
    mark: 3
    caption: "Dziennik potrafi podać nazwę usuniętego pliku i powiedzieć, co się z nim stało, nawet gdy jego rekord MFT zajął już inny plik — dopóki najstarsze wpisy nie zostaną przycięte."
  # A made-up file with an extra stream.
  streams:
    kind: window
    title: "price-list.xlsx i jego strumienie"
    head: ["Strumień", "Co zawiera"]
    rows:
      - ["(bez nazwy)", "Sam arkusz: jedyny rozmiar, jaki pokazuje Eksplorator plików"]
      - ["Zone.<wbr>Identifier", "<code>[ZoneTransfer]</code> <code>ZoneId=3</code> <code>HostUrl=https://<wbr>files.example.com/…</code>"]
      - ["notes (dodany później)", "Cokolwiek: tekst, obraz, program. Eksplorator plików nie pokazuje ani jego nazwy, ani rozmiaru"]
    mark: 2
    caption: "Pełna nazwa strumienia to plik:strumień, np. price-list.xlsx:Zone.Identifier. Strumień bez nazwy to price-list.xlsx::$DATA."
  # A 5,000-byte file in 4 KB clusters: where the slack is.
  slack:
    kind: window
    title: "5 000 bajtów w klastrach po 4 KB"
    lead: ["2 klastry", "8 192 bajty przydzielone na plik o rozmiarze 5 000 bajtów"]
    head: ["Gdzie", "Co tam jest"]
    rows:
      - ["Klaster 1, bajty 1–4 096", "Początek pliku"]
      - ["Klaster 2, bajty 1–904", "Reszta pliku"]
      - ["Klaster 2, bajty 905–4 096", "Przestrzeń slack pliku: 3 192 bajty, których plik nie używa"]
    mark: 3
    caption: "Żaden inny plik nie może zająć tej resztki, więc mogą w niej zostać bajty tego, co wcześniej zajmowało klaster."
  # Deleting a file on Windows (NTFS), from the Recycle Bin to reuse.
  delete:
    kind: route
    stages:
      - where: "Usunięcie w Eksploratorze"
        steps: ["Plik trafia do Kosza, wciąż cały", "Mały plik $I zapisuje tam jego dawną ścieżkę i czas"]
      - where: "Opróżnienie Kosza"
        steps: ["Rekord MFT zostaje oznaczony jako nieużywany", "Jego klastry zostają oznaczone jako wolne", "Dziennik zmian zapisuje File delete", "Na SSD Windows informuje dysk, że te klastry są wolne (TRIM)"]
      - where: "Później"
        steps: ["Nowe pliki zajmują rekord i klastry", "SSD kasuje zwolnione bloki, kiedy mu pasuje"]
    caption: "Na dwóch pierwszych etapach nikt nie kasuje zawartości. Znika dopiero wtedy, gdy zostanie nadpisana, albo gdy SSD wyczyści bloki, o których usłyszał, że są wolne. Shift+Delete całkowicie omija Kosz."
  # What rm did to an inode on a test ext4 file system (real output, summarized).
  ext4del:
    kind: window
    title: "I-węzeł 12 przed i po rm"
    head: ["Pole", "Po rm"]
    rows:
      - ["Links", "1 → 0"]
      - ["Size", "23 bajty → 0"]
      - ["Ekstenty (gdzie są dane)", "jeden blok → żaden"]
      - ["Właściciel i uprawnienia", "bez zmian"]
      - ["crtime (utworzenie)", "bez zmian"]
      - ["ctime i mtime", "→ chwila usunięcia"]
      - ["dtime (usunięcie)", "brak → chwila usunięcia"]
      - ["23 bajty w bloku", "wciąż na miejscu"]
    mark: 3
    caption: "Z testowego systemu plików ext4 na Linuksie 6.18, odczytane debugfs (e2fsprogs 1.47.0). Wskaźniki do zawartości są wymazane. Sama zawartość — nie, dopóki jej blok nie zostanie ponownie zajęty albo zwolniony przez TRIM."
  # Questions to check yourself.
  quiz:
    kind: questions
    items:
      - q: "<code>ctime</code> pliku w Linuksie to 2026-11-03 09:12. Czy możesz napisać w raporcie, że plik utworzono wtedy?"
        a: "Nie. W Linuksie ctime to czas zmiany i-węzła: przesuwa się, gdy zmienia się zawartość, właściciel, uprawnienia albo dowiązania do nazwy. Czas utworzenia to osobne pole (crtime w ext4), które <code>stat</code> pokazuje jako <strong>Birth</strong>. Jako czas utworzenia podawaj crtime, a ctime tylko jako ostatnią zmianę i-węzła."
      - q: "Eksplorator plików pokazuje, że plik utworzono w styczniu 2023 roku, a atrybut $FILE_NAME w jego rekordzie MFT mówi, że w listopadzie 2026. Co może to wyjaśniać i co sprawdzisz dalej?"
        a: "Coś cofnęło znaczniki czasu w $STANDARD_INFORMATION. Timestomping (ATT&CK T1070.006) to jedno wyjaśnienie, ale może to zrobić każdy program z prawem zmiany znaczników czasu, także z uczciwych powodów. Szukaj w dzienniku zmian wpisu Basic info change z tej chwili, programu, który wtedy działał, i innych śladów pliku. Pisz, co pokazują znaczniki czasu, i nie odrzucaj innych wyjaśnień, dopóki ich nie wykluczysz."
      - q: "Na pendrivie z FAT32 plik ostatnio zapisano o 14:00:06. Czego potrzebujesz, zanim umieścisz to na osi czasu w UTC?"
        a: "Strefy czasowej komputera, który zapisał plik, bo FAT zapisuje czas lokalny bez żadnej strefy. Pamiętaj też o rozdzielczości 2 sekund: 14:00:06 oznacza dowolną chwilę od 14:00:06 do tuż przed 14:00:08."
      - q: "Dlaczego $UsnJrnl ma znaczenie nawet wtedy, gdy rekord MFT usuniętego pliku zajął już inny plik?"
        a: "Dziennik to osobny zapis. Wciąż mogą w nim być nazwa pliku, numer jego rekordu MFT i wpisy takie jak File create, Rename i File delete z czasami. Ma jednak ograniczony rozmiar: NTFS przycina najstarsze wpisy, więc to, jak daleko wstecz sięga, zależy od tego, jak intensywnie używany jest wolumin."
      - q: "Plik o rozmiarze 1 500 bajtów leży na woluminie z klastrami po 4 KB. Ile ma przestrzeni slack i co może w niej być?"
        a: "4 096 − 1 500 = 2 596 bajtów. Żaden inny plik nie może ich użyć, więc wciąż mogą w nich być bajty tego, co wcześniej zajmowało ten klaster: kawałki starszego, usuniętego pliku."
      - q: "Arkusz pobrany przez Edge skopiowano na pendrive z exFAT i z powrotem na dysk z NTFS. Co się stało z jego strumieniem Zone.Identifier?"
        a: "Zniknął. exFAT (tak jak FAT32) nie ma alternatywnych strumieni danych, więc kopiowanie na pendrive go zgubiło, a kopia przeniesiona z powrotem nie ma ani Mark of the Web, ani adresu pobrania."
      - q: "W ext4 <code>debugfs</code> pokazuje usunięty i-węzeł z dtime, ale bez ekstentów. Czego wciąż można się z niego dowiedzieć i jak mimo to znaleźć zawartość?"
        a: "Właściciela, uprawnień, czasu utworzenia i czasu usunięcia. Wskaźniki do danych zniknęły, ale same bloki danych zostają, dopóki nie zostaną ponownie zajęte albo zwolnione przez TRIM, więc zawartość da się czasem znaleźć, przeszukując bloki nieprzydzielone (wycinanie plików, carving), albo w starszych kopiach i-węzła, które może jeszcze trzymać dziennik."
      - q: "Plik usunięto dziesięć minut temu na laptopie z NTFS. Dlaczego szanse na jego odzyskanie zależą od tego, czy to dysk twardy, czy SSD?"
        a: "Na dysku twardym rekord MFT i klastry zwykle zostają takie, jakie były, dopóki coś ich nie zajmie. Na SSD Windows domyślnie wysyła TRIM dla zwolnionych klastrów, a dysk może skasować te bloki w dowolnej chwili. Sprawdź <code>fsutil behavior query DisableDeleteNotify</code> i typ dysku, i jak najszybciej wykonaj obraz."
      - q: "Dlaczego narzędzie śledcze nie odczyta usuniętych plików z kopii „surowych” kości flash współczesnego iPhone'a albo Maca z Apple silicon?"
        a: "Dane na nich są zaszyfrowane kluczami powiązanymi ze sprzętem urządzenia (a na iPhonie także osobnym kluczem dla każdego pliku). Bez tych kluczy surowa kopia jest nieczytelna, więc biegli pozyskują dane przez samo urządzenie. To już informatyka śledcza macOS i urządzeń mobilnych, dalej na ścieżce."
---

## Krótko

Wyobraź sobie bibliotekę.

- Półki to dysk, podzielony na równe przegródki: **klastry**.
- Katalog kartkowy to **indeks** systemu plików: karta dla każdej książki z tytułem, datami i przegródkami.
- Rejestr bibliotekarza z każdym przyjęciem, zmianą nazwy i usunięciem to **dziennik zmian**.
- Karteczka schowana pod okładką książki to **alternatywny strumień danych**.
- Żeby usunąć książkę, bibliotekarz tylko oznacza jej kartę jako „wycofana”. Książka stoi na półce, dopóki jej miejsce
  nie będzie potrzebne: to **usunięty plik**.
- Cienka książka w szerokiej przegródce zostawia lukę, w której mogą jeszcze leżeć kartki starszej: to **przestrzeń
  slack**.

<mark>System plików przechowuje dwie rzeczy: zawartość i indeks, który mówi, gdzie ta zawartość leży i jak się nazywa.
Usunięcie pliku zwykle zmienia tylko indeks. A niemal każda zmiana zostawia ślad, który da się odczytać: znacznik czasu,
wpis w dzienniku, zwolniony rekord.</mark> Te ślady mówią biegłemu, kiedy plik się pojawił, skąd pochodzi, co go
zmieniało i co się z nim stało, gdy „zniknął”.

Po lekturze tej strony będziesz umieć:

- odczytać rekord MFT w NTFS i jego cztery znaczniki czasu MACB oraz zauważyć, kiedy nie można im ufać;
- wykorzystać w śledztwie dziennik zmian $UsnJrnl i alternatywne strumienie danych;
- odróżnić FAT32, exFAT, ext4 i APFS;
- wyjaśnić, co naprawdę się dzieje, gdy plik zostaje usunięty, na dysku twardym i na SSD.

## Słowa, które się przydadzą

- **Klaster:** najmniejszy kawałek, jaki system plików przydziela plikowi, zwykle 4 KB. W Linuksie to **blok**.
- **Wolumin:** część dysku z własnym systemem plików, np. `C:`. Mówi się też „partycja”.
- **Metadane:** dane o pliku: nazwa, rozmiar, znaczniki czasu, właściciel i miejsce, w którym leży zawartość.

> [!NOTE]
> Wszystko to odczytuje się z obrazu dowodowego, nigdy z oryginalnego dysku: zob.
> [Jak działa informatyka śledcza](/pl/roadmap/topics/forensic-fundamentals/#nigdy-nie-pracuj-na-oryginale).

## Jak dysk przechowuje plik

Dysk to długi rząd ponumerowanych sektorów. System plików łączy je w klastry i daje każdemu plikowi całe klastry.
Jeśli klaster ma 4 KB, plik o rozmiarze 100 bajtów i tak zajmuje 4 KB. NTFS i ext4 domyślnie używają 4 KB.

Każdy system plików na tej stronie dzieli pracę tak samo. **Zawartość** trafia do klastrów. **Indeks** zapisuje
wszystko inne: nazwę, rozmiar, znaczniki czasu, właściciela i przede wszystkim to, które klastry przechowują
zawartość.

<!-- pic: save -->

Ten podział wyjaśnia większość informatyki śledczej systemów plików: usunięcie pliku zmienia indeks, więc zawartość
często przetrwa.

| System plików | Gdzie go spotkasz | Jego indeks | Jak zapisuje czas |
|---|---|---|---|
| NTFS | Dyski systemowe i dyski z danymi w Windows | Główna tablica plików ($MFT) | UTC, z dokładnością do 100 nanosekund |
| FAT32 | Pendrive'y i karty SD do 32 GB | Tablica FAT i 32-bajtowe wpisy katalogu | Czas lokalny, czas zapisu z dokładnością do 2 sekund |
| exFAT | Pendrive'y i karty SD powyżej 32 GB | Mapa bitowa przydziału i zestawy wpisów katalogu | Czas lokalny plus przesunięcie względem UTC |
| ext4 | Wiele systemów Linux | I-węzły (inode) | Sekundy od 1970 roku (UTC) z nanosekundami |
| APFS | Maki (macOS 10.13 i nowsze), iPhone'y (iOS 10.3 i nowsze) | B-drzewa rekordów | Nanosekundy od 1970 roku (UTC) |

## NTFS: główna tablica plików

### Jeden rekord na plik

Sercem NTFS jest **Master File Table**, czyli **$MFT**, główna tablica plików: co najmniej jeden wpis dla każdego
pliku, łącznie z samą MFT. Każdy taki wpis, **rekord pliku**, ma numer i zwykle **1 024 bajty** (4 KB na dyskach
z natywnymi sektorami po 4 KB).

Tablica tylko rośnie. Rekord usuniętego pliku zostaje oznaczony jako wolny i może zostać ponownie użyty. Ale MFT się
nie zmniejsza, więc mogą w niej zostać rekordy plików usuniętych dawno temu. Każdy rekord ma flagę **w użyciu** (in
use) i **numer sekwencyjny** (sequence number), który rośnie za każdym razem, gdy rekord zostaje zwolniony.

### Co jest w rekordzie: atrybuty

Rekord to lista **atrybutów**. Wszystko o pliku jest atrybutem, także jego zawartość:

| Atrybut | Kod typu | Co zawiera |
|---|---|---|
| $STANDARD_INFORMATION | 0x10 | Znaczniki czasu, atrybuty pliku („tylko do odczytu”, „ukryty”…), liczba twardych dowiązań |
| $FILE_NAME | 0x30 | Nazwa, rekord folderu nadrzędnego i cztery własne znaczniki czasu |
| $DATA | 0x80 | Zawartość. Plik może mieć ich kilka: zob. alternatywne strumienie danych |
| $INDEX_ROOT, $INDEX_ALLOCATION | 0x90, 0xA0 | W folderze: indeks nazw, które się w nim znajdują (`$I30`) |

<!-- pic: mftrecord -->

Atrybut jest albo **rezydentny**, czyli zapisany w samym rekordzie, albo **nierezydentny**, czyli zapisany
w klastrach gdzie indziej. Mały plik o rozmiarze kilkuset bajtów może w całości zmieścić się w swoim rekordzie. Gdy
zostaje usunięty, cała jego zawartość zostaje w zwolnionym rekordzie, dopóki nie zajmie go inny plik.

## Znaczniki czasu: cztery czasy MACB

Narzędzia śledcze opisują czasy pliku czterema literami:

- **M, modified (zmodyfikowano):** kiedy ostatnio zapisano zawartość.
- **A, accessed (dostęp):** kiedy plik ostatnio odczytano.
- **C, changed (zmiana metadanych):** kiedy zmieniły się metadane (w NTFS rekord MFT, w Linuksie i-węzeł).
- **B, born (utworzono):** kiedy plik utworzono.

> [!WARNING]
> W Linuksie **ctime to nie czas utworzenia**. To czas ostatniej zmiany i-węzła. Mylenie ich to klasyczny błąd
> początkujących.

### NTFS trzyma dwa komplety

Plik w NTFS ma swoje cztery czasy dwa razy: w **$STANDARD_INFORMATION** ($SI) i w **$FILE_NAME** ($FN). Windows
pokazuje czasy z $SI. Każdy program z odpowiednim dostępem może je ustawić, a atakujący wykorzystują to, żeby nowy plik
wyglądał na stary: **timestomping** (ATT&CK T1070.006). Zmiana $FN jest dużo trudniejsza.

Czas utworzenia w $SI o lata wcześniejszy niż w $FN to więc klasyczne pytanie do zadania. To nie dowód: programy
ustawiają czasy plików także z uczciwych powodów.

### Czasy, którym nie można w pełni ufać

Windows często nie aktualizuje czasu ostatniego dostępu, więc najpierw sprawdź ustawienie. FAT zapisuje czas lokalny,
a czas zapisu tylko z dokładnością do 2 sekund: kopia na pendrivie może „zyskać” do 2 sekund.

| System plików | Jakie czasy zapisuje | Dokładność |
|---|---|---|
| NTFS | Utworzenie, modyfikacja, dostęp, zmiana rekordu MFT (dwa razy: $SI i $FN) | 100 ns; dostęp aktualizowany najwyżej raz na godzinę |
| FAT32 | Utworzenie, modyfikacja, dostęp (tylko data) | Utworzenie 10 ms, modyfikacja 2 s, dostęp 1 dzień |
| exFAT | Utworzenie, modyfikacja, dostęp, każdy z przesunięciem względem UTC | Utworzenie i modyfikacja 10 ms, dostęp 2 s |
| ext4 | Dostęp, zmiana i-węzła, modyfikacja, utworzenie (crtime), usunięcie (dtime) | Nanosekundy (czas usunięcia: sekundy) |
| APFS | Utworzenie, modyfikacja, zmiana atrybutów, dostęp | Nanosekundy |

> [!ASIDE] Dlaczego ext4 wystarczy do 2446 roku
> Stare systemy plików ext zapisywały czas jako 32-bitową liczbę sekund, która kończy się w styczniu 2038 roku.
> Większe i-węzły ext4 dodają bity: dwa rozszerzają sekundy, a trzydzieści daje nanosekundy, więc znaczniki czasu nie
> przepełnią się do maja 2446 roku.

## Dziennik zmian $UsnJrnl

NTFS prowadzi dziennik zmian dla każdego woluminu: **dziennik zmian USN**. Mieszka on w folderze systemowym $Extend,
w pliku $UsnJrnl, a narzędzia śledcze czytają jego strumień o nazwie `$J`. Każdy wpis podaje plik i **Reason**
(przyczynę) zmiany:

<!-- pic: usn -->

| Reason | Flaga | Co znaczy |
|---|---|---|
| File create | `0x00000100` | Utworzono |
| Data extend | `0x00000002` | Dopisano dane |
| Rename: old name / new name | `0x00001000` / `0x00002000` | Zmieniono nazwę; jeden wpis ma starą nazwę, drugi nową |
| Basic info change | `0x00008000` | Zmieniono atrybuty lub znaczniki czasu |
| Stream change | `0x00200000` | Dodano, usunięto lub przemianowano nazwany strumień |
| File delete | `0x00000200` | Usunięto |
| Close | `0x80000000` | Plik zamknięto |

Gdy plik jest otwarty, zmiany zbierają się w jednym wpisie, a przy zamknięciu powstaje ostatni wpis z **Close**.

Dziennik przeżywa pliki, które opisuje: gdy rekord MFT pliku zajął już inny plik, dziennik wciąż może zawierać nazwę
pliku i jego historię. NTFS przycina najstarsze wpisy, więc zabezpieczaj dziennik wcześnie.

> [!NOTE]
> NTFS prowadzi też **$LogFile**, dziennik do odtwarzania po awarii. Narzędzia też potrafią szukać w nim niedawnych
> zmian.

## Alternatywne strumienie danych

W NTFS plik może mieć kilka **strumieni** zawartości. Główny nie ma nazwy; dodatkowe nazwane to **alternatywne
strumienie danych**, zapisywane jako `plik:strumień`. Eksplorator plików pokazuje rozmiar tylko głównego strumienia,
więc plik, który wygląda na pusty, może nieść obok megabajty.

<!-- pic: streams -->

Gdy przeglądarka zapisuje pobrany plik, dodaje strumień o nazwie **Zone.Identifier**, tzw. Mark of the Web („znak
sieci”). `ZoneId=3` oznacza internet, **HostUrl** to adres, skąd pobrano plik, a **ReferrerUrl** — strona, która do
niego prowadziła. To może powiedzieć, skąd wziął się podejrzany plik. Ale te pola może zapisać każdy program, więc
traktuj je jak twierdzenie do sprawdzenia.

Eksplorator ich nie pokazuje, więc strumienie to też znana kryjówka (ATT&CK T1564.004). Zobaczysz je przez `dir /r`,
`Get-Item -Stream *` albo narzędzie **Streams** z Sysinternals.

> [!WARNING]
> FAT32 i exFAT nie mają strumieni. Skopiuj plik na taki pendrive, a jego strumienie przepadną, razem z Mark of the
> Web.

Na Macu pliki mają zamiast tego **atrybuty rozszerzone**. Pierwszy do sprawdzenia to **com.apple.quarantine**: ustawia
go aplikacja, która pobrała plik, a sprawdza Gatekeeper (`xattr -l`). Apple nie dokumentuje jego formatu, więc czytaj
go jak trop.

## FAT32 i exFAT: systemy plików pendrive'ów

**FAT32** jest stary i prosty. Tablica alokacji plików ma jeden wpis na każdy klaster, a wpis wskazuje następny klaster
pliku, więc klastry pliku tworzą łańcuch. 32-bajtowy **wpis katalogu** zawiera krótką nazwę, znaczniki czasu, pierwszy
klaster i rozmiar. Pole rozmiaru ma 32 bity, więc żaden plik nie osiąga 4 GiB.

**exFAT** pozwala na bardzo duże pliki i dyski. **Mapa bitowa przydziału** mówi, które klastry są zajęte. Plik to
**zestaw wpisów katalogu**, zaczynający się od wpisu File (typ `85h`). Każdy czas ma **przesunięcie względem UTC**, co
naprawia problem FAT ze strefami czasowymi, o ile urządzenie, które zapisało plik, wypełniło to pole.

> [!NOTE]
> Ani FAT32, ani exFAT nie mają dziennika, właścicieli plików ani alternatywnych strumieni danych. Pendrive nie
> powie, kto skopiował plik: do tego patrzy się na komputer, do którego go podłączono.

## ext4 w Linuksie

ext4 trzyma metadane pliku w **i-węźle** (inode, domyślnie 256 bajtów): właściciela, uprawnienia, rozmiar, znaczniki
czasu i miejsce, w którym leżą bloki danych. Wpis katalogu zawiera tylko nazwę i numer i-węzła (pokazuje go `ls -i`).

I-węzeł ma `atime`, `mtime`, `ctime`, `crtime` (utworzenie) i `dtime` (usunięcie). `stat` we współczesnym Linuksie
pokazuje czas utworzenia jako **Birth**; starsze narzędzia mogą go nie widzieć. **Dziennik** zmian metadanych w ext4
może zawierać starsze kopie i-węzłów.

## APFS na urządzeniach Apple

Apple File System jest domyślny od iOS 10.3 i macOS High Sierra (10.13). Nigdy nie zmienia danych w miejscu: zmieniony
obiekt trafia w nowe miejsce. Wynikają z tego dwie funkcje:

- **Migawki** (snapshots) to widoki całego woluminu tylko do odczytu. Time Machine co godzinę robi lokalne migawki,
  gdy kopie zapasowe tworzą się automatycznie, i trzyma je do 24 godzin. Usunięty plik może nadal być w migawce.
- **Klony** to kopie, które dzielą te same bloki, dopóki jedna z nich się nie zmieni.

Na Macu z Apple silicon albo z układem T2 wbudowany dysk jest zawsze zaszyfrowany, nawet przy wyłączonym FileVault.
iPhone daje każdemu plikowi osobny klucz. Surowa kopia kości flash bez tych kluczy jest bezużyteczna, więc biegli
pracują przez samo urządzenie.

> [!NOTE]
> Na starszych Makach bez układu T2 i na nośnikach zewnętrznych dane zapisane i usunięte *przed* włączeniem FileVault
> nie są zaszyfrowane. Mogą dać się odzyskać.

## Przestrzeń slack i przestrzeń nieprzydzielona

Plik prawie nigdy nie wypełnia swojego ostatniego klastra. Nieużywana reszta to **przestrzeń slack pliku** (file
slack): przestrzeń między końcem pliku a końcem jego ostatniego klastra.

<!-- pic: slack -->

**Przestrzeń nieprzydzielona** to wszystkie klastry, które nie należą do żadnego pliku. Tam żyją dalej usunięte pliki,
w całości albo w kawałkach. Szukanie tam plików po ich zawartości, bez indeksu, nazywa się **wycinaniem plików**
(carving). Z powodu obu przestrzeni biegli wykonują obraz całego dysku: obraz dysku to kopia bit po bicie, łącznie
z wolną przestrzenią i przestrzenią slack.

## Co naprawdę się dzieje, gdy usuwasz plik

Na dysku twardym usunięcie pliku zwykle nie kasuje jego zawartości. System plików oznacza plik jako usunięty, a jego
miejsce jako wolne.

**Kosz** nie robi nawet tego. Eksplorator plików przenosi plik do ukrytego folderu `$Recycle.Bin`, do podfolderu
nazwanego [SID-em](/pl/roadmap/topics/windows-basics/#sid-numer-za-nazwą) użytkownika. Plik `$R` przechowuje
zawartość, a plik `$I` pierwotną ścieżkę i czas usunięcia.

<!-- pic: delete -->

| System plików | Co zmienia usunięcie | Co zwykle zostaje, dopóki miejsce nie zostanie zajęte |
|---|---|---|
| NTFS | Rekord MFT zostaje oznaczony jako nieużywany; klastry są zwalniane; dziennik zapisuje File delete | Rekord: nazwa, znaczniki czasu, rozmiar, lista klastrów, a dla małego pliku cała zawartość |
| FAT32 | Pierwszy bajt wpisu katalogu staje się `E5h`; klastry są oznaczane w FAT jako wolne, co zrywa łańcuch | Reszta wpisu: większość krótkiej nazwy, rozmiar, pierwszy klaster |
| exFAT | Bit „w użyciu” we wpisach jest zerowany (`85h` zmienia się w `05h`); klastry są zwalniane w mapie bitowej | Nazwa, rozmiar i pierwszy klaster; dla ciągłego pliku wszystko, czego trzeba, by go znaleźć |
| ext4 | Liczba dowiązań i rozmiar spadają do 0, ekstenty są wymazywane, ustawiany jest czas usunięcia | Właściciel, uprawnienia, czasy utworzenia i usunięcia; zawartość w blokach |

W testach narzędzi prowadzonych przez NIST na NTFS udało się odzyskać wszystkie usunięte pliki testowe, a na FAT
ustalić tylko pierwszy klaster pliku. Tak wygląda przypadek ext4 na prawdziwym testowym systemie plików: plik
o rozmiarze 23 bajtów usunięty poleceniem `rm`:

<!-- pic: ext4del -->

W Linuksie plik, który jakiś program wciąż trzyma otwarty, istnieje, dopóki program go nie zamknie. Dlatego biegły
wciąż może skopiować usunięty plik działającego programu z [`/proc`](/pl/roadmap/topics/linux-basics/#zaglądamy-do-proc).

**Na SSD usunięte dane żyją krótko.** Poleceniem **TRIM** system mówi dyskowi, które bloki są wolne, a dysk później je
kasuje. Windows robi to domyślnie. Na SSD wykonuj obraz jak najwcześniej.

## Jak to wygląda w pracy

Firma podejrzewa, że odchodzący pracownik zabrał cennik i zatarł ślady. Oto zmyślone notatki biegłego z obrazu
laptopa, łączące dziennik zmian (`$J`) i MFT:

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

1. **08:14:05, File create i Stream change:** plik pojawił się z Zone.Identifier i adresem pobrania. Wygląda to na
   pobranie przez przeglądarkę; sprawdź też historię przeglądarki.
2. **08:20:41, Basic info change:** coś zmieniło atrybuty albo znaczniki czasu pliku.
3. **Dwa czasy „born”:** $SI mówi: styczeń 2023, $FN: chwila File create. To pasuje do timestompingu. Znajdź program,
   który działał o 08:20:41.
4. **08:31:17, File delete | Close:** plik usunięto. Brak pasującego pliku `$I` sugerowałby, że ominął Kosz.
5. **„in use: no”, klastry wciąż wymienione:** rekord zwolniono, ale jeszcze nie zajęto, więc nadal mówi, które
   klastry trzymały zawartość. Na SSD z TRIM mogą już być puste.

Gdzie to się przydaje:

- **Analitycy informatyki śledczej** budują takie osie czasu niemal w każdej sprawie z Windows.
- **Osoby reagujące na incydenty** widzą w dzienniku, co atakujący utworzył, przemianował i usunął.
- **Śledczy zajmujący się cyberprzestępczością** muszą wiedzieć, co pendrive'y zapisują, a czego nie.

## Spróbuj samodzielnie

Około piętnastu minut na każdy system. Nic się nie zmieni poza plikiem testowym, który usuniesz na końcu.

> [!NOTE]
> Polecenia i to, co wypisują, są podane po angielsku. Jeśli twój system jest po polsku, niektóre komunikaty i nazwy
> pól mogą być przetłumaczone. Nazwy przycisków i menu są podane tak, jak wyglądają po angielsku.

<!-- for: windows -->

Otwórz PowerShell **jako administrator** (bez tego `fsutil` nie działa) i uruchamiaj po kolei:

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

1. `Get-Item -Stream *` pokazuje dwa strumienie w jednym pliku: `:$DATA` i `notes`.
2. Znacznik pobranego pliku odczytasz poleceniem `Get-Content "$env:USERPROFILE\Downloads\<nazwa pliku>" -Stream Zone.Identifier`.
3. `ntfsinfo` pokazuje **Bytes Per Cluster** i **Bytes Per FileRecord Segment**.
4. `disablelastaccess`: 0 lub 2 — aktualizacje czasu dostępu są włączone, 1 lub 3 — wyłączone. `DisableDeleteNotify`:
   0 oznacza, że TRIM jest włączony.
5. Dziennik pokazuje utworzenie twojego pliku, jego nowy strumień i **File delete | Close**, choć pliku już nie ma.

<!-- for: macos -->

Otwórz Terminal i uruchamiaj po kolei:

```sh
diskutil info / | grep "File System Personality"
diskutil apfs list
tmutil listlocalsnapshots /
echo "Meeting moved to 15:00" > evidence.txt
stat -f "Born: %SB  Modified: %Sm  Changed: %Sc  Accessed: %Sa" evidence.txt
ls -l@ ~/Downloads | head -20
rm evidence.txt
```

1. **File System Personality:** najpewniej **APFS**, a `diskutil apfs list` pokazuje jeden kontener z kilkoma
   woluminami.
2. Jeśli Time Machine robi kopie automatycznie, zobaczysz migawki o nazwach `com.apple.TimeMachine.…local`.
3. Cztery czasy nowego pliku to ta sama sekunda.
4. Pliki z `@` mają atrybuty rozszerzone. `xattr -l ~/Downloads/<nazwa pliku>` pokazuje `com.apple.quarantine`.

<!-- for: linux -->

Testowy system plików o rozmiarze 64 MB w jednym pliku pokaże usuwanie na własne oczy. Do montowania potrzebne jest
`sudo`. Uruchamiaj po kolei:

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

Potem zrób TRIM, sprawdź jeszcze raz i posprzątaj:

```sh
sudo mount -o loop lab.img lab
sudo fstrim -v lab
sudo umount lab
grep -a -c "Meeting moved" lab.img
rm -r lab lab.img
```

1. `stat` pokazuje **Inode** pliku (najpewniej 12; jeśli nie, wpisz swój numer) i jego czas **Birth**.
2. `debugfs` pokazuje usunięty i-węzeł: **Links: 0**, **Size: 0**, bez ekstentów, z **crtime** i **dtime**.
3. Pierwszy `grep` wypisuje `1`: pliku nie ma w żadnym indeksie, ale jego tekst wciąż jest w obrazie.
4. Po `fstrim` wypisuje `0`. Tak SSD może potraktować usunięty plik.

<!-- /for -->

A teraz pytanie: co da się udowodnić o pliku po pierwszym `grep`, a czego nie?

## Sprawdź się

<!-- pic: quiz -->

## Dowiedz się więcej

- [The Sleuth Kit](https://wiki.sleuthkit.org/TSK-Tool-Overview/): darmowe narzędzia, które czytają systemy plików
  z obrazu. `fls` wypisuje nazwy, także usuniętych plików (po angielsku).
- [MFTECmd](https://github.com/EricZimmerman/MFTECmd): darmowy parser Erica Zimmermana, który zamienia `$MFT`, `$J`
  i `$LogFile` w tabele do przeszukiwania (po angielsku).
- [Obrazy NIST CFReDS do odzyskiwania usuniętych plików](https://cfreds-archive.nist.gov/dfr-test-images.html): małe
  obrazy testowe z usuniętymi plikami i tym, co powinno zostać odzyskane (po angielsku).
- [Specyfikacja exFAT od Microsoftu](https://learn.microsoft.com/windows/win32/fileio/exfat-specification),
  [dokumentacja jądra Linuksa o ext4](https://docs.kernel.org/filesystems/ext4/inodes.html) i
  [Apple File System Reference](https://developer.apple.com/support/apple-file-system/Apple-File-System-Reference.pdf):
  struktury na dysku od ich twórców (po angielsku).
