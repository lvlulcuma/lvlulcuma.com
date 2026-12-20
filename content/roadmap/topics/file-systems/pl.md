---
# Roadmap topic. Its title and summary show on every job page that lists "file-systems" in learn.yml.
# The text under the dashes is the topic's own page: lvlulcuma.com/pl/roadmap/topics/file-systems/
# How these pages are written: docs/claude/roadmap-topic.md
title: "Systemy plików w informatyce śledczej"
summary: "Jak dyski przechowują pliki i jakie ślady to zostawia: NTFS ($MFT, dziennik zmian $UsnJrnl, alternatywne strumienie danych, cztery znaczniki czasu MACB), FAT32 i exFAT na pendrive'ach, ext4 i APFS, a także przestrzeń slack i przestrzeń nieprzydzielona oraz co naprawdę się dzieje, gdy plik zostaje usunięty."
date: 2026-12-07
revisions:
  - date: 2026-12-19
    note: "Łatwiej się czyta: krótsze zdania, mniejsze części i więcej tabel. Nic nie usunięto."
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

- Półki to dysk. Każda półka jest podzielona na równe przegródki: to **klastry**.
- Katalog kartkowy to **indeks** systemu plików: karta dla każdej książki z tytułem, datą przyjęcia i listą przegródek,
  które zajmuje.
- Bibliotekarz prowadzi rejestr każdego przyjęcia, zmiany nazwy i usunięcia: to **dziennik zmian**.
- W niektórych książkach pod okładką leży karteczka, której większość czytelników nie zauważa: **alternatywny strumień
  danych**.
- Żeby usunąć książkę, bibliotekarz oznacza jej kartę jako „wycofana”, a przegródki jako „wolne”. Książka stoi na
  półce, dopóki miejsce nie przyda się nowej: to **usunięty plik**.
- Cienka książka w szerokiej przegródce zostawia lukę, w której mogą jeszcze leżeć kartki poprzedniej: to
  **przestrzeń slack**.

<mark>System plików przechowuje dwie rzeczy: zawartość i indeks, który mówi, gdzie ta zawartość leży i jak się nazywa.
Usunięcie pliku zwykle zmienia tylko indeks. A niemal każda zmiana zostawia ślad, który da się odczytać: znacznik
czasu, wpis w dzienniku, zwolniony rekord.</mark> Te ślady pozwalają biegłemu powiedzieć, kiedy plik się pojawił, skąd
pochodzi, co go zmieniało i co się z nim stało, gdy „zniknął”.

Po lekturze tej strony będziesz umieć:

- wyjaśnić, jak dysk przechowuje plik: sektory, klastry, indeks i zawartość;
- odczytać rekord MFT w NTFS: jego atrybuty, dane rezydentne i nierezydentne oraz flagę „w użyciu”;
- wymienić cztery znaczniki czasu MACB, powiedzieć, gdzie każdy system plików je przechowuje, i zauważyć, kiedy nie
  można im ufać;
- na podstawie dziennika zmian $UsnJrnl zobaczyć, co się stało z plikiem, nawet gdy już go nie ma;
- znaleźć alternatywne strumienie danych i odczytać, skąd pobrano plik;
- odróżnić FAT32, exFAT, ext4 i APFS i powiedzieć, co każdy z nich zapisuje, a co zapomina;
- wyjaśnić, czym są przestrzeń slack i przestrzeń nieprzydzielona i co naprawdę się dzieje, gdy plik zostaje usunięty,
  na dysku twardym i na SSD.

## Słowa, które się przydadzą

- **Sektor:** najmniejszy kawałek, który dysk odczytuje lub zapisuje: 512 bajtów na starszych dyskach, 4 096 bajtów
  na wielu nowszych.
- **Klaster:** najmniejszy kawałek, jaki system plików przydziela plikowi, grupa sektorów. W Linuksie to **blok**.
  Typowy rozmiar to 4 KB.
- **Wolumin:** część dysku z własnym systemem plików, np. `C:` w Windows albo `/` w Linuksie. Mówi się też
  „partycja”.
- **Metadane:** dane o pliku, a nie w nim: nazwa, rozmiar, znaczniki czasu, właściciel i miejsce, w którym leży
  zawartość.
- **Przydzielony** i **nieprzydzielony:** używany przez plik albo wolny dla następnego pliku.
- **Rezydentny:** zapisany bezpośrednio we własnym rekordzie systemu plików o pliku, a nie w osobnych klastrach.
- **Dziennik:** zapis, w którym system plików notuje własne zmiany.
- **TRIM:** komunikat od systemu operacyjnego, który mówi dyskowi SSD, w których blokach nie ma już nic potrzebnego.

> [!NOTE]
> Cała ta strona dotyczy odczytywania systemu plików takim, jaki jest. Robi się to na obrazie dowodowym, nigdy na
> oryginalnym dysku: zob.
> [Jak działa informatyka śledcza](/pl/roadmap/topics/forensic-fundamentals/#nigdy-nie-pracuj-na-oryginale). Jak
> wykonać taki obraz — w temacie o tworzeniu obrazów dowodowych, dalej na
> ścieżce.

## Jak dysk przechowuje plik

### Sektory, klastry i woluminy

Dysk to długi rząd ponumerowanych sektorów. System plików nie przydziela jednak pojedynczych sektorów. Łączy je
w klastry i daje każdemu plikowi całe klastry. Jeśli klaster ma 4 KB, a plik 100 bajtów, plik i tak zajmuje jeden pełny
klaster.

Rozmiar klastra wybiera się przy formatowaniu woluminu:

- **NTFS** domyślnie używa 4 KB. Od Windows 10 w wersji 1709 pozwala na klastry od 512 bajtów do 2 MB.
- **ext4** w formacie, jaki tworzy Ubuntu 24.04, używa bloków po 4 096 bajtów (`blocksize` w `/etc/mke2fs.conf`).
- **exFAT** pozwala na klastry aż do 32 MB, co pomaga na bardzo dużych dyskach.

### Dwie części: zawartość i indeks

Każdy system plików na tej stronie dzieli pracę tak samo. **Zawartość** trafia do klastrów. **Indeks** zapisuje
wszystko inne: nazwę, rozmiar, znaczniki czasu, właściciela pliku i przede wszystkim to, które klastry przechowują jego
zawartość. Bez indeksu zawartość to po prostu bajty gdzieś na dysku.

<!-- pic: save -->

Ten podział wyjaśnia większość informatyki śledczej systemów plików. Usunięcie pliku zmienia indeks, więc zawartość
często przetrwa. Indeks mówi o plikach, których nawet nie otwierasz: kiedy każdy się pojawił, kiedy się zmieniał, skąd
pochodzi.

### Systemy plików, które spotkasz

| System plików | Gdzie go spotkasz | Jego indeks | Jak zapisuje czas |
|---|---|---|---|
| NTFS | Dyski systemowe i dyski z danymi w Windows | Główna tablica plików ($MFT) | UTC, z dokładnością do 100 nanosekund |
| FAT32 | Pendrive'y i karty SD do 32 GB | Tablica FAT i 32-bajtowe wpisy katalogu | Czas lokalny, czas zapisu z dokładnością do 2 sekund |
| exFAT | Pendrive'y i karty SD powyżej 32 GB | Mapa bitowa przydziału i zestawy wpisów katalogu | Czas lokalny plus przesunięcie względem UTC |
| ext4 | Wiele systemów Linux | I-węzły (inode) | Sekundy od 1970 roku (UTC) z nanosekundami |
| APFS | Maki (macOS 10.13 i nowsze), iPhone'y (iOS 10.3 i nowsze) | B-drzewa rekordów | Nanosekundy od 1970 roku (UTC) |

Karty SD mają własny standard: karty SDHC (powyżej 2 GB, do 32 GB) używają FAT32, a SDXC (powyżej 32 GB) — exFAT.
Narzędzie dyskowe Apple podpowiada ten sam podział: MS-DOS (FAT) dla woluminów Windows do 32 GB, exFAT dla większych.

## NTFS: główna tablica plików

### Jeden rekord na plik

Sercem NTFS jest plik o nazwie **Master File Table**, czyli **$MFT**, główna tablica plików. Ma co najmniej jeden wpis
dla każdego pliku na woluminie, łącznie z samą MFT. Wszystko o pliku jest zapisane albo w jego wpisie, albo
w miejscu, które ten wpis opisuje: rozmiar, znaczniki czasu, uprawnienia i zawartość.

Każdy taki wpis, **rekord pliku** albo **rekord MFT**, ma numer — swoje miejsce w tablicy. Na większości woluminów
rekord ma **1 024 bajty**. Na dyskach z natywnymi sektorami po 4 KB rekordy mają zamiast tego 4 KB.

Tablica tylko rośnie. Gdy plik zostaje usunięty, jego rekord jest oznaczany jako wolny i może zostać ponownie użyty,
pisze Microsoft. Ale miejsce nie wraca, a MFT się nie zmniejsza. Dlatego w MFT mogą zostać rekordy plików usuniętych
dawno temu.

Nagłówek każdego rekordu ma dwa pola, które warto znać:

- flagę **w użyciu** (in use), która mówi, czy rekord jest zajęty;
- **numer sekwencyjny** (sequence number), który rośnie za każdym razem, gdy rekord zostaje zwolniony.

Odwołania do pliku zawierają i numer rekordu, i numer sekwencyjny. Więc odwołanie do starszego pliku, który kiedyś
zajmował ten sam rekord, da się rozpoznać jako nieaktualne.

### Co jest w rekordzie: atrybuty

Rekord to lista **atrybutów**. Wszystko o pliku jest atrybutem, także jego zawartość. Oto te, które zobaczysz w każdej
sprawie:

| Atrybut | Kod typu | Co zawiera |
|---|---|---|
| $STANDARD_INFORMATION | 0x10 | Znaczniki czasu, atrybuty pliku („tylko do odczytu”, „ukryty”, „archiwalny”…), liczba twardych dowiązań |
| $FILE_NAME | 0x30 | Nazwa, rekord folderu nadrzędnego i cztery własne znaczniki czasu |
| $DATA | 0x80 | Zawartość. Plik może mieć ich kilka: zob. alternatywne strumienie danych niżej |
| $INDEX_ROOT, $INDEX_ALLOCATION | 0x90, 0xA0 | W folderze: indeks nazw, które się w nim znajdują |

Indeks nazw w folderze to strumień o nazwie `$I30`. Dlatego w narzędziach śledczych przy zawartości folderów zobaczysz
„$I30”.

<!-- pic: mftrecord -->

### Małe pliki mieszkają w samym rekordzie

Każdy atrybut jest zapisany na jeden z dwóch sposobów:

- **Rezydentny:** w samym rekordzie, zaraz po swoim nagłówku.
- **Nierezydentny:** w klastrach gdzie indziej, a rekord trzyma listę, gdzie dokładnie.

NTFS robi małe pliki rezydentnymi. Więc plik o rozmiarze kilkuset bajtów (krótka notatka, skrót, mały skrypt) może
w całości zmieścić się w swoim rekordzie o rozmiarze 1 024 bajtów.

Dla biegłego ma to przyjemny skutek. Gdy taki plik zostaje usunięty, cała jego zawartość zostaje w zwolnionym
rekordzie, dopóki nie zajmie go inny plik.

### Pliki systemowe

Własne dane porządkowe NTFS też trzyma w plikach, w pierwszych rekordach MFT:

| Rekord | Plik | Co to jest |
|---|---|---|
| 0 | $MFT | Sama główna tablica plików |
| 1 | $MFTMirr | Kopia zapasowa pierwszych czterech rekordów MFT |
| 2 | $LogFile | Dziennik transakcji, dzięki któremu NTFS dochodzi do siebie po awarii |
| 3 | $Volume | Nazwa i wersja woluminu |
| 5 | `.` | Folder główny |
| 6 | $Bitmap | Które klastry są zajęte, a które wolne |
| 7 | $Boot | Rekord rozruchowy: rozmiar klastra, miejsce początku MFT |
| 11 | $Extend | Folder z kolejnymi plikami systemowymi, w tym dziennikiem zmian $UsnJrnl |

Narzędzia śledcze odczytują wszystkie te pliki bezpośrednio z obrazu.

## Znaczniki czasu: cztery czasy MACB

### Co znaczą litery

Narzędzia śledcze opisują czasy pliku czterema literami:

- **M, modified (zmodyfikowano):** kiedy ostatnio zapisano zawartość.
- **A, accessed (dostęp):** kiedy plik ostatnio odczytano lub otwarto.
- **C, changed (zmiana metadanych):** kiedy zmieniły się metadane pliku. W NTFS to rekord MFT; w Linuksie i-węzeł
  (uprawnienia, właściciel, dowiązania). Nie każdy system plików go ma.
- **B, born (utworzono):** kiedy plik utworzono.

> [!WARNING]
> W Linuksie **ctime to nie czas utworzenia**, choć litera „c” to sugeruje. To czas ostatniej zmiany i-węzła. Mylenie
> ich to jeden z najczęstszych błędów początkujących w informatyce śledczej Linuksa.

### NTFS trzyma dwa komplety

Plik w NTFS ma swoje cztery czasy dwa razy: w **$STANDARD_INFORMATION** ($SI) i w **$FILE_NAME** ($FN). Windows pokazuje
czasy z $SI — w Eksploratorze plików i w większości narzędzi. Czasy w $FN, piszą inżynierowie wsparcia Microsoftu, są
aktualizowane rzadziej niż ich odpowiedniki w $SI.

Ta różnica ma znaczenie, bo czasy w $SI programy mogą ustawić na dowolne. Windows pozwala każdemu programowi
z odpowiednim dostępem zmienić czas utworzenia, dostępu i zapisu pliku. Atakujący wykorzystują to, żeby nowy plik
wyglądał na stary: MITRE ATT&CK nazywa tę sztuczkę **timestomping** (T1070.006), czyli fałszowaniem znaczników czasu.

| Czasy w | Czego wymaga ich zmiana |
|---|---|
| $SI | Prostego wywołania API |
| $FN | Zwykle dostępu do jądra albo przeniesienia lub zmiany nazwy pliku |

Czas utworzenia w $SI o lata wcześniejszy niż czas utworzenia w $FN to więc klasyczne pytanie do zadania. Samo w sobie
nie jest dowodem. Niektórzy atakujący zmieniają oba komplety, a każdy program z prawem zmiany znaczników czasu może to
zrobić, także z uczciwych powodów. Jak rzetelnie to wychwytywać — w temacie o wykrywaniu zacierania śladów, dalej na
ścieżce.

### Czasy, którym nie można w pełni ufać

- **Czas dostępu bywa wyłączony albo spóźniony.** NTFS odkłada zapis czasu ostatniego dostępu nawet o godzinę. Od
  Windows Vista aktualizacje czasu dostępu są domyślnie wyłączone. Od Windows 10 w wersji 1803 NTFS decyduje przy
  starcie („system managed”, zarządza system). Systemy klienckie włączają aktualizacje tylko po spełnieniu określonych
  warunków dotyczących rozmiaru woluminu rozruchowego; serwerowe trzymają je wyłączone. Zanim oprzesz się na czasie
  dostępu, sprawdź ustawienie (`NtfsDisableLastAccessUpdate` w `HKLM\SYSTEM\CurrentControlSet\Control\FileSystem`).
- **APFS** przy odczycie aktualizuje czas dostępu pliku tylko wtedy, gdy jest wcześniejszy niż czas modyfikacji.
  Wyjątek to wolumin ustawiony tak, by aktualizował go przy każdym odczycie.
- **FAT zapisuje czas lokalny.** Plik ze znacznikiem 9:00 na pendrivie nadal pokazuje 9:00, gdy pendrive trafi do
  strefy czasowej o godzinę do przodu. Więc plik jakby cofa się o godzinę. FAT zapisuje też czas zapisu
  z dokładnością do 2 sekund, więc kopia na pendrivie może „zyskać” do 2 sekund.
- **Dokładność bywa różna.** NTFS liczy czas w jednostkach po 100 nanosekund; FAT zapisuje tylko datę ostatniego
  dostępu, bez godziny.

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

NTFS prowadzi dziennik zmian dla każdego woluminu: **dziennik zmian USN** (update sequence number). Gdy pliki i foldery
są dodawane, usuwane i modyfikowane, NTFS dopisuje do niego wpis z nazwą pliku i rodzajem zmiany. Mieszka on
w folderze systemowym $Extend, w pliku $UsnJrnl. Narzędzia śledcze zwykle proszą o jego strumień o nazwie `$J`.

<!-- pic: usn -->

Każdy wpis ma **Reason** (przyczynę) złożoną z flag. Te spotkasz najczęściej:

| Reason | Flaga | Co znaczy |
|---|---|---|
| File create | `0x00000100` | Utworzono plik lub folder |
| Data extend | `0x00000002` | Dopisano do niego dane |
| Data overwrite | `0x00000001` | Jego dane nadpisano |
| Rename: old name / new name | `0x00001000` / `0x00002000` | Zmieniono nazwę; jeden wpis ma starą nazwę, drugi nową |
| Basic info change | `0x00008000` | Zmieniono atrybuty lub znaczniki czasu |
| Stream change | `0x00200000` | Dodano, usunięto lub przemianowano nazwany strumień |
| File delete | `0x00000200` | Usunięto plik lub folder |
| Close | `0x80000000` | Plik zamknięto |

NTFS nie pisze nowego wpisu przy każdym zapisie. Gdy plik jest otwarty, zmiany zbierają się w jednym wpisie, a przy
zamknięciu powstaje ostatni wpis z **Close**. „Data extend | Close” znaczy więc: gdy plik był otwarty, dopisano do
niego dane, a tutaj go zamknięto.

### Do czego się przydaje

Dziennik istnieje osobno od plików, które opisuje. Nawet gdy rekord MFT usuniętego pliku zajął inny plik, dziennik
wciąż może zawierać nazwę pliku i numer jego rekordu. A także jego historię: utworzony, przemianowany, zapisany,
usunięty. Odnotowuje też zmiany nazw, dlatego to jeden z najlepszych sposobów, by śledzić plik, który
zmienił nazwę, żeby się ukryć.

### Jego granice

Dziennik ma maksymalny rozmiar. Gdy przekroczy go o dodatkowy zapas, NTFS przycina najstarsze wpisy. To, jak daleko
wstecz sięga, zależy od tego, jak intensywnie używany jest wolumin, więc zabezpieczaj go wcześnie.

> [!NOTE]
> NTFS ma drugi dziennik, **$LogFile**. To nie jest historia dla ludzi: NTFS zapisuje go, żeby po awarii dokończyć
> albo wycofać zmiany. Narzędzia śledcze i tak potrafią go rozbierać w poszukiwaniu niedawnych zmian, ale to temat na
> dalej na ścieżce.

## Alternatywne strumienie danych

W NTFS zawartość pliku to **strumień**, a plik może ich mieć kilka. Każdy plik ma główny strumień bez nazwy. Obok
niego można dodać kolejne strumienie, każdy z własną nazwą: **alternatywne strumienie danych** (alternate data
streams, ADS). Pełna nazwa strumienia to `plik:strumień`, więc `price-list.xlsx:Zone.Identifier` to strumień
Zone.Identifier pliku `price-list.xlsx`.

Rozmiar pliku w Eksploratorze plików to rozmiar wyłącznie głównego strumienia. Plik, który wygląda na pusty, może nieść
megabajty w strumieniu obok.

<!-- pic: streams -->

### Mark of the Web: Zone.Identifier

Gdy przeglądarka zapisuje pobrany plik na NTFS, dodaje strumień o nazwie **Zone.Identifier**, tzw. Mark of the Web
(„znak sieci”). To kilka wierszy tekstu:

| Wiersz | Co mówi |
|---|---|
| `ZoneId=3` | Plik pochodzi ze strefy „Internet” |
| **HostUrl** | Skąd pobrano plik |
| **ReferrerUrl** | Strona, która do niego prowadziła |

Te pola zapisują Edge i Chrome, a także programy Office i archiwizatory takie jak WinRAR.

Dla śledztwa to złoto: może powiedzieć, skąd wziął się podejrzany plik. Własne wskazówki Microsoftu dla łowców
zagrożeń dodają zastrzeżenie: te pola może zapisać każdy program, więc traktuj je jak twierdzenie do sprawdzenia, a nie
jak dowód.

### Kryjówka

Eksplorator plików ich nie pokazuje, więc alternatywne strumienie danych to znana kryjówka. MITRE ATT&CK opisuje tę
technikę jako T1564.004, z przykładami prawdziwego złośliwego oprogramowania, które trzyma w strumieniach ładunki
i ustawienia. Żeby zobaczyć strumienie, użyj `dir /r` w wierszu polecenia, `Get-Item -Stream *` w PowerShell albo
narzędzia **Streams** z pakietu Sysinternals Microsoftu.

> [!WARNING]
> FAT32 i exFAT nie mają strumieni. Skopiuj plik na pendrive z FAT32 lub exFAT, a jego strumienie przepadną, razem
> z Mark of the Web. Brak Zone.Identifier nie dowodzi, że pliku nie pobrano.

### Na Macu: atrybuty rozszerzone

macOS ma podobny pomysł: **atrybuty rozszerzone**, dodatkowe nazwane wartości zapisane razem z plikiem. Pierwszy, na
który patrzą biegli, to **com.apple.quarantine**. Może go ustawić aplikacja, która pobrała plik, a Gatekeeper sprawdza
go przed uruchomieniem aplikacji. Zobaczysz go poleceniem `xattr -l`. Apple nie dokumentuje formatu tej wartości, więc
czytaj ją jak trop, a nie jak samodzielny dowód.

## FAT32 i exFAT: systemy plików pendrive'ów

### FAT32

FAT jest stary i prosty. Wolumin FAT32 ma trzy główne części:

- **sektor rozruchowy**, który opisuje wolumin;
- **tablicę alokacji plików** (FAT) z jednym wpisem na każdy klaster. Wpis zawiera numer następnego klastra pliku,
  znacznik końca łańcucha albo 0 dla wolnego klastra. Klastry pliku tworzą łańcuch, który śledzi się w tablicy;
- **wpisy katalogu** po 32 bajty: krótka nazwa, atrybuty, data i czas utworzenia, zapisu i dostępu, pierwszy klaster
  i rozmiar.

Pole rozmiaru ma 32 bity, więc pojedynczy plik nie może osiągnąć 4 GiB. Dlatego duże pliki wideo wymagają exFAT albo
NTFS.

### exFAT

exFAT zachowuje prostotę FAT, ale pozwala na bardzo duże pliki i dyski: rozmiary mają 64 bity, a klastry mogą mieć do
32 MB. Kilka rzeczy działa inaczej niż w FAT32:

- **Mapa bitowa przydziału** mówi, które klastry są zajęte: 1 — zajęty, 0 — wolny.
- Plik opisuje **zestaw wpisów katalogu**:
  - wpis File (typ `85h`) ze znacznikami czasu;
  - wpis Stream Extension z rozmiarem i pierwszym klastrem;
  - wpisy File Name po 15 znaków, łącznie do 255 znaków.
- Gdy plik leży w jednym ciągłym odcinku klastrów, exFAT tak go oznacza i w ogóle nie używa dla niego FAT. Wtedy
  pierwszy klaster i rozmiar wystarczą, żeby znaleźć cały plik.
- Każdy czas jest zapisany jako lokalny **z przesunięciem względem UTC**, w krokach co 15 minut. Flaga mówi, czy to
  przesunięcie jest ważne. To naprawia problem FAT ze strefami czasowymi, o ile urządzenie, które
  zapisało plik, wypełniło to pole.
- Numer seryjny woluminu ma z założenia powstawać z daty i godziny formatowania.

### Czego nie zapisują

Ani FAT32, ani exFAT nie mają dziennika, właścicieli plików, twardych dowiązań ani alternatywnych strumieni danych.
Z uprawnień mają tylko kilka flag, takich jak „tylko do odczytu” i „ukryty”.

> [!NOTE]
> Pendrive nie powie, który użytkownik skopiował plik. Do tego patrzy się na komputer, do którego go podłączono — to
> temat o śladach aktywności użytkownika w Windowsie, dalej na ścieżce.

## ext4 w Linuksie

### I-węzły

ext4 to standardowy system plików w wielu systemach Linux. Jak inne uniksowe systemy plików trzyma metadane pliku
w **i-węźle** (inode): właściciela, uprawnienia, rozmiar, znaczniki czasu i miejsce, w którym leżą bloki danych. Wpis
katalogu zawiera nazwę i numer i-węzła. I-węzły są ponumerowane, a `ls -i` pokazuje numer pliku.

- Domyślny rozmiar i-węzła to **256 bajtów**.
- Położenie danych zapisuje się jako **ekstenty**: „kolejne 300 bloków, zaczynając od bloku 52 000” zamiast listy
  każdego bloku.
- Bloki mają zwykle **4 096 bajtów**.

### Znaczniki czasu w ext4

I-węzeł w ext4 ma `atime` (dostęp), `mtime` (modyfikacja zawartości), `ctime` (zmiana i-węzła), `crtime`
(utworzenie) i `dtime` (usunięcie). Dokumentacja jądra zaznacza, że stare wywołanie `stat()` nie zwraca crtime ani
dtime. Nowsze `statx()` zwraca czas utworzenia. Dlatego `stat` we współczesnym Linuksie pokazuje wiersz **Birth**,
a starsze narzędzia mogą go nie widzieć.

### Dziennik

ext4 zapisuje zmiany przez **dziennik**, żeby awaria nie zostawiła systemu plików w połowie aktualizacji. Domyślnie
przez dziennik przechodzą tylko metadane, a nie zawartość plików. Dla informatyki śledczej ważne jest to, że dziennik
może zawierać kopie i-węzłów. To jedno z miejsc, w których szukają narzędzia do odzyskiwania.

## APFS na urządzeniach Apple

Apple File System zastąpił HFS Plus jako domyślny system plików w iOS 10.3 i macOS High Sierra (10.13). Partycja
zawiera jeden **kontener**, a kontener kilka **woluminów**, które dzielą jego wolne miejsce.

### Kopiowanie przy zapisie, migawki i klony

APFS nigdy nie zmienia danych na dysku w miejscu. Zmieniony obiekt zawsze trafia w nowe miejsce i tak APFS chroni się
przed skutkami awarii (copy-on-write, kopiowanie przy zapisie). Wynikają z tego dwie funkcje i obie mają znaczenie dla
biegłego:

- **Migawki** (snapshots) to widoki całego woluminu z jednej chwili, tylko do odczytu. Time Machine co godzinę robi
  lokalne migawki na dyskach z APFS, gdy włączone jest **Back Up Automatically**. Trzyma je do 24 godzin albo do
  chwili, gdy zabraknie miejsca. Plik usunięty po wykonaniu migawki może nadal w niej być.
- **Klony** to kopie, które dzielą te same bloki, dopóki jedna z nich się nie zmieni. Dwie „kopie” pliku mogą być na
  dysku jednym zestawem bloków.

### Znaczniki czasu

APFS przechowuje dla każdego pliku czas utworzenia, modyfikacji, zmiany atrybutów i dostępu, wszystkie liczone
w nanosekundach od 1 stycznia 1970 roku UTC.

### Szyfrowanie

Na Macu z Apple silicon albo z układem T2 wbudowany dysk jest zaszyfrowany nawet przy wyłączonym FileVault. Klucz jest
wtedy chroniony tylko sprzętowym identyfikatorem układu. iPhone idzie dalej — osobny klucz dla każdego pliku. Surowa
kopia kości flash bez tych kluczy jest bezużyteczna, więc biegli pracują przez samo urządzenie. To już sprawa
informatyki śledczej macOS i urządzeń mobilnych, dalej na ścieżce.

> [!NOTE]
> Apple podaje jeden wyjątek: starsze Maki bez układu T2, dyski, które nie były fabrycznie w Macu, i nośniki
> zewnętrzne. Tam dane zapisane i usunięte *przed* włączeniem FileVault nie są zaszyfrowane i mogą dać się odzyskać
> narzędziami śledczymi.

## Przestrzeń slack i przestrzeń nieprzydzielona

Plik prawie nigdy nie wypełnia swojego ostatniego klastra dokładnie. Nieużywana część tego klastra to **przestrzeń
slack pliku** (file slack). NIST definiuje ją jako przestrzeń między logicznym końcem pliku a końcem ostatniej
jednostki alokacji tego pliku.

<!-- pic: slack -->

**Przestrzeń nieprzydzielona** to wszystkie klastry, które nie należą obecnie do żadnego pliku. To tam żyją dalej
usunięte pliki: w całości, w kawałkach albo częściowo nadpisane nowszymi. Przeszukiwanie jej w poszukiwaniu plików po
ich zawartości, bez pomocy indeksu, nazywa się **wycinaniem plików** (carving). Jak robić to dobrze — w temacie
o odzyskiwaniu usuniętych danych, dalej na ścieżce.

Obie są powodem, dla którego biegli wykonują obraz całego dysku, a nie kopiują widocznych plików. NIST definiuje obraz
dysku jako kopię nośnika bit po bicie, łącznie z wolną przestrzenią i przestrzenią slack.

## Co naprawdę się dzieje, gdy usuwasz plik

Przegląd informatyki śledczej NIST z 2022 roku mówi wprost. Gdy plik zostaje usunięty, system plików zwykle nie
kasuje jego zawartości z dysku twardego. Oznacza plik jako usunięty i dopisuje jego miejsce do listy miejsca, którego
można znów użyć. Właśnie na tym opierają się narzędzia śledcze.

### Kosz

Usunięcie pliku w Eksploratorze plików zwykle wcale go nie usuwa. Plik trafia do ukrytego folderu `$Recycle.Bin` na
tym samym dysku, do podfolderu nazwanego
[SID-em](/pl/roadmap/topics/windows-basics/#sid-numer-za-nazwą) użytkownika. Tam staje się dwoma plikami:

- plikiem `$R` z zawartością;
- plikiem `$I` z pierwotną ścieżką i czasem usunięcia.

Kosz (Recycle Bin) potrafi więc powiedzieć, kto co usunął i kiedy.

<!-- pic: delete -->

### System plików po systemie plików

| System plików | Co zmienia usunięcie | Co zwykle zostaje, dopóki miejsce nie zostanie zajęte |
|---|---|---|
| NTFS | Rekord MFT zostaje oznaczony jako nieużywany; klastry są zwalniane; dziennik zapisuje File delete | Rekord: nazwa, znaczniki czasu, rozmiar, lista klastrów, a dla małego pliku cała zawartość |
| FAT32 | Pierwszy bajt wpisu katalogu staje się `E5h`; klastry są oznaczane w FAT jako wolne, co zrywa łańcuch | Reszta wpisu: większość krótkiej nazwy, rozmiar, pierwszy klaster |
| exFAT | Bit „w użyciu” we wpisach jest zerowany (`85h` zmienia się w `05h`); klastry są zwalniane w mapie bitowej | Nazwa, rozmiar i pierwszy klaster; dla ciągłego pliku wszystko, czego trzeba, by go znaleźć |
| ext4 | Liczba dowiązań i rozmiar spadają do 0, ekstenty są wymazywane, ustawiany jest czas usunięcia | Właściciel, uprawnienia, czasy utworzenia i usunięcia; zawartość w blokach |

Dlaczego te różnice mają znaczenie, widać w testach narzędzi prowadzonych przez NIST:

- Na NTFS narzędzia odzyskały wszystkie usunięte pliki testowe.
- Na FAT z tego, co zostało, dało się ustalić tylko pierwszy klaster usuniętego pliku.
- Obsługa exFAT, ext3 i ext4 bywała niepełna.

Podręcznik e2fsprogs mówi to samo o ext3 i ext4 z drugiej strony. Po usunięciu bloki danych i-węzła nie są już
dostępne przez sam i-węzeł.

> [!NOTE]
> W exFAT wyzerowany bit „w użyciu” znaczy, że wpis może zostać ponownie użyty. Zwykle dlatego, że plik usunięto, ale
> nie zawsze, więc sprawdź to, zanim napiszesz w raporcie „usunięty”.

Tak to wygląda w ext4 na prawdziwym testowym systemie plików: plik o rozmiarze 23 bajtów zapisano, a potem usunięto
poleceniem `rm`.

<!-- pic: ext4del -->

### Linux: usunięty plik, który wciąż jest otwarty

W Linuksie `rm` usuwa nazwę. Jeśli to była ostatnia nazwa pliku i żaden program nie trzyma go otwartego, plik zostaje
usunięty, a jego miejsce można znów wykorzystać. Ale jeśli jakiś program wciąż ma plik otwarty, plik istnieje, dopóki
program go nie zamknie. Tak działający program może usunąć własny plik i dalej pracować. I tak biegły wciąż może go
skopiować z [`/proc`](/pl/roadmap/topics/linux-basics/#zaglądamy-do-proc).

### SSD i TRIM

Na SSD usunięte dane żyją znacznie krócej. Gdy system plików zwalnia miejsce, system operacyjny może powiadomić o tym
dysk poleceniem **TRIM** (UNMAP na dyskach SCSI). Dysk później kasuje te bloki, kiedy mu pasuje.

- **Windows** domyślnie wysyła takie „powiadomienia o usunięciu” na NTFS. Pokazuje to
  `fsutil behavior query DisableDeleteNotify`: 0 oznacza, że są włączone.
- **Linux** może robić TRIM przy każdym usunięciu z opcją montowania `discard` albo partiami poleceniem `fstrim`.
  W Ubuntu 24.04 `fstrim.timer` uruchamia się raz w tygodniu.

Przegląd NIST dodaje skutek dla obrazowania. Dwa skróty (hashe) tego samego SSD mogą się nie zgadzać, jeśli za
pierwszym razem zwolnione przez TRIM dane nie były jeszcze skasowane.

> [!TIP]
> Na SSD usunięty plik to wyścig z czasem, więc wykonuj obraz jak najwcześniej.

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

Czytamy od góry:

1. **08:14:05, File create i Stream change:** plik się pojawił, a w tej samej chwili dodano do niego nazwany strumień.
   Rekord wciąż zawiera ten strumień — Zone.Identifier z adresem pobrania: wygląda to na pobranie przez przeglądarkę.
   Te pola może zapisać każdy program, więc sprawdź też historię przeglądarki.
2. **08:20:41, Basic info change:** coś zmieniło atrybuty albo znaczniki czasu pliku.
3. **Dwa czasy „born”:** $SI mówi: styczeń 2023, $FN: 12 listopada 2026, chwila File create. Czas, który pokazałby
   Eksplorator plików, cofnięto o ponad trzy lata. To pasuje do timestompingu. Nie mówi jednak jeszcze, kto i po co to
   zrobił: znajdź program, który działał o 08:20:41.
4. **08:31:17, File delete | Close:** plik usunięto. Jeśli w Koszu nie ma pasującego pliku `$I`, sugeruje to, że plik
   do niego nie trafił: Shift+Delete, wiersz polecenia albo skrypt.
5. **„in use: no”, sequence 7, klastry wciąż wymienione:** rekord zwolniono (jego numer sekwencyjny rośnie za każdym
   razem), ale jeszcze nie zajęto. Więc nadal mówi, które klastry trzymały zawartość. Na dysku twardym mogą ją wciąż
   trzymać. Na SSD z włączonym TRIM mogą już być puste: sprawdź, zanim cokolwiek obiecasz.

Gdzie to się przydaje:

- **Analitycy informatyki śledczej** budują takie osie czasu z MFT i dziennika niemal w każdej sprawie z Windows.
  Odzyskują też usunięte pliki z tego, co zostawił system plików.
- **Osoby reagujące na incydenty** widzą w dzienniku, co atakujący utworzył, przemianował i usunął, często na kilka
  godzin przed tym, jak ktoś to zauważył.
- **Łowcy zagrożeń** szukają alternatywnych strumieni danych, w których jest coś więcej niż Mark of the Web.
- **Analitycy SOC** czytają Zone.Identifier, żeby zobaczyć, skąd pobrano podejrzany plik.
- **Śledczy zajmujący się cyberprzestępczością** pracują z pendrive'ami i kartami SD i muszą wiedzieć, co FAT32 i exFAT zapisują,
  a czego nie.

## Spróbuj samodzielnie

Około piętnastu minut na każdy system. Zajrzysz do ustawień własnego systemu plików, utworzysz mały plik testowy
i zobaczysz, co system plików przechowuje i co naprawdę robi usunięcie. Nic się nie zmieni poza plikami testowymi,
które usuniesz na końcu.

> [!NOTE]
> Polecenia i to, co wypisują, są podane po angielsku. Jeśli twój system jest po polsku, niektóre komunikaty i nazwy
> pól mogą być przetłumaczone. Nazwy przycisków i menu są podane tak, jak wyglądają po angielsku.

<!-- for: windows -->

Otwórz PowerShell **jako administrator** (kliknij prawym przyciskiem **Windows PowerShell** albo **Terminal** w menu
Start i wybierz **Run as administrator**, po polsku **Uruchom jako administrator**). Bez tego `fsutil` nie działa. Potem uruchamiaj po kolei:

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

Na co patrzeć:

1. **Dwa strumienie w jednym pliku:** `Get-Item -Stream *` pokazuje `:$DATA` (główny strumień) i `notes`, każdy z własną
   długością. Eksplorator plików pokazałby tylko pierwszy.
2. **Twoje pobrane pliki:** wybierz plik z listy i odczytaj jego znacznik poleceniem
   `Get-Content "$env:USERPROFILE\Downloads\<nazwa pliku>" -Stream Zone.Identifier`. Szukaj `ZoneId=3` i `HostUrl`.
3. **`ntfsinfo`:** znajdź **Bytes Per Cluster** (najpewniej 4096) i **Bytes Per FileRecord Segment** (1024 albo 4096
   na dysku z natywnymi sektorami po 4 KB).
4. **`disablelastaccess`:** wartość to para flag: 1 oznacza, że aktualizacje czasu dostępu są wyłączone, 2 — że Windows
   decyduje przy starcie („system managed”). Czyli 0 lub 2: włączone; 1 lub 3: wyłączone.
5. **`DisableDeleteNotify`:** 0 oznacza, że Windows wysyła TRIM do dysków SSD.
6. **Dziennik:** odczyt całego dziennika może potrwać minutę. Każde trafienie to wpis z **File name**, a dalej
   **Reason** i **Time stamp**. Powinno się znaleźć utworzenie twojego pliku, dodanie strumienia i **File delete |
   Close**, choć pliku już nie ma.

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

Na co patrzeć:

1. **File System Personality:** najpewniej **APFS**.
2. **`diskutil apfs list`:** jeden kontener z kilkoma woluminami, które dzielą jego wolne miejsce. Spójrz na ich role,
   np. System i Data.
3. **Migawki:** jeśli Time Machine robi kopie automatycznie, zobaczysz nazwy w rodzaju
   `com.apple.TimeMachine.…local`. Każda to cały wolumin, „zamrożony” w tamtej chwili.
4. **Cztery czasy:** czas utworzenia, modyfikacji, zmiany metadanych i dostępu nowego pliku, wszystkie w tej samej
   sekundzie.
5. **Atrybuty rozszerzone:** pliki z `@` po uprawnieniach mają atrybuty rozszerzone, wypisane pod każdym plikiem.
   Wybierz pobrany plik i uruchom `xattr -l ~/Downloads/<nazwa pliku>`, żeby zobaczyć `com.apple.quarantine`.

<!-- for: linux -->

Tu zobaczysz usuwanie na własne oczy — w testowym systemie plików o rozmiarze 64 MB, który mieści się w jednym pliku.
Do montowania potrzebne jest `sudo`. Pełne ścieżki do `mkfs.ext4` i `debugfs` działają nawet tam, gdzie `/usr/sbin`
nie ma w PATH, jak w Debianie. Uruchamiaj po kolei:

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

Na co patrzeć:

1. **`stat`:** **Inode** pliku (najpewniej 12, pierwszy wolny dla plików) i jego cztery czasy, łącznie z **Birth**.
   Jeśli twój i-węzeł ma inny numer niż 12, wpisz go w poleceniu `debugfs`.
2. **`debugfs`:** usunięty i-węzeł wciąż tam jest, z **Links: 0**, **Size: 0**, bez ekstentów, z **crtime**
   i **dtime**. `debugfs` otwiera obraz tylko do odczytu, chyba że dodasz `-w`.
3. **Pierwszy `grep`:** wypisuje `1`. Pliku nie ma w żadnym indeksie, ale jego tekst wciąż jest w obrazie.
4. **Drugi `grep`:** po `fstrim` wypisuje `0`. TRIM powiedział pamięci masowej pod systemem plików, że te bloki są wolne,
   i zostały wyczyszczone. Tak SSD może potraktować usunięty plik.

<!-- /for -->

A teraz pytanie: co da się udowodnić o pliku po pierwszym `grep`, a czego nie? I dlaczego na SSD
z TRIM odpowiedź jest zupełnie inna?

## Sprawdź się

<!-- pic: quiz -->

## Dowiedz się więcej

- [The Sleuth Kit](https://wiki.sleuthkit.org/TSK-Tool-Overview/): darmowe narzędzia wiersza poleceń, które czytają
  NTFS, FAT, exFAT i ext z obrazu, warstwa po warstwie. `fls` wypisuje nazwy (także usuniętych plików), a `istat`
  pokazuje rekord lub i-węzeł (po angielsku).
- [MFTECmd](https://github.com/EricZimmerman/MFTECmd): darmowy parser `$MFT`, `$J`, `$LogFile` i `$Boot` autorstwa
  Erica Zimmermana, który zamienia je w tabele do sortowania i przeszukiwania (po angielsku).
- [Obrazy NIST CFReDS do odzyskiwania usuniętych plików](https://cfreds-archive.nist.gov/dfr-test-images.html): małe
  obrazy testowe FAT, exFAT, NTFS i ext z usuniętymi plikami. Dołączono do nich opis tego, co powinno zostać
  odzyskane (po angielsku).
- [Specyfikacja exFAT od Microsoftu](https://learn.microsoft.com/windows/win32/fileio/exfat-specification): cały system
  plików, od sektora rozruchowego po wpisy katalogu, w jednym przystępnym dokumencie (po angielsku).
- [Dokumentacja jądra Linuksa o ext4](https://docs.kernel.org/filesystems/ext4/inodes.html) i
  [Apple File System Reference](https://developer.apple.com/support/apple-file-system/Apple-File-System-Reference.pdf):
  struktury na dysku prosto od ich twórców (po angielsku).
