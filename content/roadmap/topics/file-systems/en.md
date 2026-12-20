---
# Roadmap topic. Its title and summary show on every job page that lists "file-systems" in learn.yml.
# The text under the dashes is the topic's own page: lvlulcuma.com/en/roadmap/topics/file-systems/
# How these pages are written: docs/claude/roadmap-topic.md
title: "File systems for forensics"
summary: "How disks store files and what that leaves behind: NTFS (the $MFT, the $UsnJrnl change journal, alternate data streams, the four MACB timestamps), FAT32 and exFAT on USB sticks, ext4 and APFS, plus slack and unallocated space, and what really happens when a file is deleted."
date: 2026-12-07
revisions:
  - date: 2026-12-19
    note: "Shorter and easier to read: 15 minutes instead of 29."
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
      - where: "You save a file"
        steps: ["The file system finds free clusters", "It writes the content into them"]
      - where: "Then the index"
        steps: ["It records the name, size and times", "It records which clusters hold the content", "It marks those clusters as in use"]
    caption: "Every file system keeps these two parts: the content, and an index that finds it. Deleting a file usually changes the index, not the content."
  # A made-up MFT record for a downloaded spreadsheet.
  mftrecord:
    kind: window
    title: "MFT record 81437 (made up)"
    lead: ["price-list.xlsx", "in Downloads, record 81437, sequence number 6"]
    head: ["Part", "What it holds"]
    rows:
      - ["Header", "The signature <code>FILE</code>, the flag <strong>in use</strong>, sequence number 6"]
      - ["$STANDARD_<wbr>INFORMATION", "Four times (MACB) and attributes such as read-only and hidden"]
      - ["$FILE_NAME", "The name, the folder it's in (record 81102) and four more times"]
      - ["$DATA", "Not resident: a list of the clusters that hold the spreadsheet"]
      - ["$DATA named Zone.<wbr>Identifier", "Resident: <code>[ZoneTransfer]</code>, <code>ZoneId=3</code>, …"]
    mark: 4
    caption: "Small values sit inside the record itself (resident). Big ones live in clusters elsewhere on the disk, and the record keeps the list of where (non-resident)."
  # One made-up change journal record, with the fields fsutil prints.
  usn:
    kind: window
    title: "One change journal record (made up)"
    head: ["Field", "Value"]
    rows:
      - ["Usn", "…"]
      - ["File name", "price-list.xlsx"]
      - ["Reason", "<code>0x80000200</code>: File delete | Close"]
      - ["Time stamp", "2026-11-12 08:31:17 (stored in UTC)"]
      - ["File ID", "the file's MFT record and sequence number"]
      - ["Parent file ID", "the folder it was in"]
    mark: 3
    caption: "The journal can still name a deleted file and say what happened to it, even after its MFT record has been reused, until its oldest records are trimmed away."
  # A made-up file with an extra stream.
  streams:
    kind: window
    title: "price-list.xlsx and its streams"
    head: ["Stream", "What's in it"]
    rows:
      - ["(no name)", "The spreadsheet itself: the only size Explorer shows"]
      - ["Zone.<wbr>Identifier", "<code>[ZoneTransfer]</code> <code>ZoneId=3</code> <code>HostUrl=https://<wbr>files.example.com/…</code>"]
      - ["notes (added later)", "Anything at all: text, a picture, a program. Explorer shows neither its name nor its size"]
    mark: 2
    caption: "A stream's full name is file:stream, such as price-list.xlsx:Zone.Identifier. The unnamed one is price-list.xlsx::$DATA."
  # A 5,000-byte file in 4 KB clusters: where the slack is.
  slack:
    kind: window
    title: "5,000 bytes in 4 KB clusters"
    lead: ["2 clusters", "8,192 bytes set aside for a 5,000-byte file"]
    head: ["Where", "What's there"]
    rows:
      - ["Cluster 1, bytes 1–4,096", "The start of the file"]
      - ["Cluster 2, bytes 1–904", "The rest of the file"]
      - ["Cluster 2, bytes 905–4,096", "File slack: 3,192 bytes the file doesn't use"]
    mark: 3
    caption: "No other file can use that slack, so it can keep bytes from whatever used the cluster before."
  # Deleting a file on Windows (NTFS), from the Recycle Bin to reuse.
  delete:
    kind: route
    stages:
      - where: "Delete in Explorer"
        steps: ["The file moves to the Recycle Bin, still whole", "A small $I file there records its old path and the time"]
      - where: "Empty the Recycle Bin"
        steps: ["The MFT record is marked not in use", "Its clusters are marked free", "The change journal records File delete", "On an SSD, Windows tells the drive those clusters are free (TRIM)"]
      - where: "Later"
        steps: ["New files reuse the record and the clusters", "An SSD erases trimmed blocks when it suits it"]
    caption: "Nothing in the first two stages wipes the content. It goes only when it's overwritten, or when an SSD clears blocks it was told are free. Shift+Delete skips the Recycle Bin altogether."
  # What rm did to an inode on a test ext4 file system (real output, summarized).
  ext4del:
    kind: window
    title: "Inode 12 before and after rm"
    head: ["Field", "After rm"]
    rows:
      - ["Links", "1 → 0"]
      - ["Size", "23 bytes → 0"]
      - ["Extents (where the data is)", "one block → none"]
      - ["Owner and permissions", "unchanged"]
      - ["crtime (born)", "unchanged"]
      - ["ctime and mtime", "→ the moment of deletion"]
      - ["dtime (deleted)", "none → the moment of deletion"]
      - ["The 23 bytes in the block", "still there"]
    mark: 3
    caption: "From a test ext4 file system on Linux 6.18, read with debugfs (e2fsprogs 1.47.0). The pointers to the content are wiped. The content isn't, until its block is reused or trimmed."
  # Questions to check yourself.
  quiz:
    kind: questions
    items:
      - q: "A Linux file's <code>ctime</code> is 2026-11-03 09:12. Can you write in your report that the file was created then?"
        a: "No. On Linux, ctime is the inode change time: it moves when the content, the owner, the permissions or the name links change. The creation time is a separate field (crtime on ext4), shown as <strong>Birth</strong> by <code>stat</code>. Report crtime as the creation time, and ctime only as the last change to the inode."
      - q: "Explorer says a file was created in January 2023, but the $FILE_NAME attribute in its MFT record says November 2026. What could explain it, and what would you check next?"
        a: "Something set the $STANDARD_INFORMATION times back. Timestomping (ATT&CK T1070.006) is one explanation, but any program allowed to set file times can do it, for good reasons too. Look for a Basic info change record in the change journal at that moment, for the program that ran then, and for other traces of the file. Write what the times show, and keep the other explanations open until you can rule them out."
      - q: "A USB stick formatted FAT32 shows a file last written at 14:00:06. What do you need before you put it on a UTC timeline?"
        a: "The time zone of the computer that wrote it, because FAT stores local time with no zone at all. Also remember the 2-second resolution: 14:00:06 means some time between 14:00:06 and just before 14:00:08."
      - q: "Why does the $UsnJrnl matter even when a deleted file's MFT record has been reused?"
        a: "The journal is a separate log. It can still hold the file's name, its MFT record number and records such as File create, Rename and File delete with their times. It's limited in size, though: NTFS trims the oldest records, so how far back it reaches depends on how busy the volume is."
      - q: "A 1,500-byte file sits on a volume with 4 KB clusters. How much file slack does it have, and what might be in it?"
        a: "4,096 − 1,500 = 2,596 bytes. No other file can use them, so they can still hold bytes from whatever used that cluster before: pieces of an older, deleted file."
      - q: "A spreadsheet downloaded with Edge is copied to an exFAT USB stick and back to an NTFS drive. What happened to its Zone.Identifier stream?"
        a: "It's gone. exFAT (like FAT32) has no alternate data streams, so the copy to the stick dropped it, and the copy back has no Mark of the Web and no download address."
      - q: "On ext4, <code>debugfs</code> shows a deleted inode with a dtime but no extents. What can you still learn from it, and how could you still find the content?"
        a: "Its owner, permissions, creation time and deletion time. The pointers to the data are gone, but the data blocks themselves stay until they're reused or trimmed, so the content can sometimes be found by searching unallocated blocks for it (carving), or in older copies of the inode that the journal may still hold."
      - q: "A file was deleted ten minutes ago on an NTFS laptop. Why do the chances of getting it back depend on whether the drive is a hard disk or an SSD?"
        a: "On a hard disk, the MFT record and the clusters usually stay as they were until something reuses them. On an SSD, Windows sends TRIM for the freed clusters by default, and the drive can erase those blocks whenever it likes. Check <code>fsutil behavior query DisableDeleteNotify</code> and the drive type, and image the drive as soon as you can."
      - q: "Why can't a forensic tool read deleted files by copying the raw flash chips of a recent iPhone or a Mac with Apple silicon?"
        a: "The data on them is encrypted with keys tied to the device's hardware (and on iPhone, a key per file). Without those keys, the raw copy is unreadable, so examiners get data through the device itself. That belongs to mobile and macOS forensics, further down the path."
---

## The short version

Think of a library.

- The shelves are the disk, divided into equal slots: **clusters**.
- The card catalog is the file system's **index**: a card for every book, with its title, dates and slots.
- The librarian's logbook of every arrival, rename and removal is a **change journal**.
- A sticky note hidden inside a book's cover is an **alternate data stream**.
- To remove a book, the librarian only marks its card "withdrawn". The book stays on the shelf until its space is
  needed: a **deleted file**.
- A thin book in a wide slot leaves a gap where pages of an older book may still lie: **slack**.

<mark>A file system keeps two things: the content, and an index that says where the content is and what it's called.
Deleting a file usually changes only the index. And almost every change leaves a trace you can read: a timestamp, a
journal entry, a freed record.</mark> Those traces tell an examiner when a file arrived, where it came from, what
changed it and what happened after it was "gone".

By the end of this page you'll be able to:

- read an NTFS MFT record and its four MACB timestamps, and spot when they can't be trusted;
- use the $UsnJrnl change journal and alternate data streams in an investigation;
- tell FAT32, exFAT, ext4 and APFS apart;
- explain what really happens when a file is deleted, on a hard disk and on an SSD.

## Words you'll need

- **Cluster:** the smallest piece a file system hands out to a file, usually 4 KB. Linux calls it a **block**.
- **Volume:** a part of a disk with its own file system, such as `C:`. Also called a partition.
- **Metadata:** data about a file: its name, size, times, owner and where its content sits.

> [!NOTE]
> All of this is read from a forensic image, never from the original drive: see
> [How digital forensics works](/en/roadmap/topics/forensic-fundamentals/#never-work-on-the-original).

## How a disk stores a file

A drive is a long row of numbered sectors. A file system groups them into clusters and gives each file whole
clusters: with 4 KB clusters, a 100-byte file still takes 4 KB. NTFS and ext4 use 4 KB by default.

Every file system on this page splits its work the same way. The **content** goes into clusters. The **index**
records everything else: name, size, times, owner and, above all, which clusters hold the content.

<!-- pic: save -->

That split explains most of file system forensics: deleting a file changes the index, so the content often survives.

| File system | Where you'll meet it | Its index | Times stored as |
|---|---|---|---|
| NTFS | Windows system and data drives | The Master File Table ($MFT) | UTC, to 100 nanoseconds |
| FAT32 | USB sticks and SD cards up to 32 GB | The FAT and 32-byte directory entries | Local time, write time to 2 seconds |
| exFAT | USB drives and SD cards over 32 GB | An allocation bitmap and directory entry sets | Local time plus an offset from UTC |
| ext4 | Many Linux systems | Inodes | Seconds since 1970 (UTC), with nanoseconds |
| APFS | Macs (macOS 10.13 or later), iPhones (iOS 10.3 or later) | B-trees of records | Nanoseconds since 1970 (UTC) |

## NTFS: the Master File Table

### One record per file

The heart of NTFS is the **Master File Table**, or **$MFT**: at least one entry for every file, the MFT itself
included. Each entry, a **file record**, is numbered and usually **1,024 bytes** (4 KB on disks with native 4 KB
sectors).

The table only grows. A deleted file's record is marked free and may be reused. But the MFT doesn't shrink, so it can
hold records of files deleted long ago. Each record has an **in use** flag and a **sequence number** that goes up
each time the record is freed.

### What's in a record: attributes

A record is a list of **attributes**. Everything about the file is one, its content included:

| Attribute | Type code | What it holds |
|---|---|---|
| $STANDARD_INFORMATION | 0x10 | Times, file attributes (read-only, hidden…), the hard link count |
| $FILE_NAME | 0x30 | The name, the parent folder's record, and four times of its own |
| $DATA | 0x80 | The content. A file can have more than one: see alternate data streams |
| $INDEX_ROOT, $INDEX_ALLOCATION | 0x90, 0xA0 | On a folder: the index of the names inside it (`$I30`) |

<!-- pic: mftrecord -->

An attribute is either **resident**, stored inside the record, or **non-resident**, in clusters elsewhere. A small file
of a few hundred bytes can live entirely inside its record. When it's deleted, its whole content stays in the freed
record until the record is reused.

## Timestamps: the four MACB times

Forensic tools describe file times with four letters:

- **M, modified:** the content was last written.
- **A, accessed:** the file was last read.
- **C, changed:** the metadata changed (on NTFS, the MFT record; on Linux, the inode).
- **B, born:** the file was created.

> [!WARNING]
> On Linux, **ctime is not the creation time**. It's the time the inode last changed. Mixing them up is a classic
> beginner mistake.

### NTFS keeps two sets

An NTFS file has its four times twice: in **$STANDARD_INFORMATION** ($SI) and in **$FILE_NAME** ($FN). Windows shows
the $SI times. Any program with the right access can set them, and attackers use that to make a new file look old:
**timestomping** (ATT&CK T1070.006). Changing $FN is much harder.

So a $SI creation time years before the $FN one is a classic question to ask. It isn't proof: programs set file times
for good reasons too.

### Times you can't fully trust

Windows often doesn't update last access times, so check the setting first. FAT stores local time, and write times
only to 2 seconds: a copy to a USB stick can gain up to 2 seconds.

| File system | Times it keeps | Precision |
|---|---|---|
| NTFS | Created, modified, accessed, MFT changed (twice: $SI and $FN) | 100 ns; access updated at most hourly |
| FAT32 | Created, modified, accessed (date only) | Created 10 ms, modified 2 s, accessed 1 day |
| exFAT | Created, modified, accessed, each with an offset from UTC | Created and modified 10 ms, accessed 2 s |
| ext4 | Accessed, changed, modified, created (crtime), deleted (dtime) | Nanoseconds (the deletion time: seconds) |
| APFS | Created, modified, changed, accessed | Nanoseconds |

> [!ASIDE] Why ext4 is good until 2446
> Old ext file systems kept times as 32-bit counts of seconds, which run out in January 2038. ext4's larger inodes add
> extra bits: two extend the seconds and thirty give nanoseconds, so the times don't overflow until May 2446.

## The $UsnJrnl change journal

NTFS keeps a log of changes for each volume: the **USN change journal**. It lives in the system folder $Extend, in a
file called $UsnJrnl, and forensic tools read its stream called `$J`. Each record names a file and the **Reason** for
the change:

<!-- pic: usn -->

| Reason | Flag | Meaning |
|---|---|---|
| File create | `0x00000100` | Created |
| Data extend | `0x00000002` | Data was added |
| Rename: old name / new name | `0x00001000` / `0x00002000` | Renamed; one record has each name |
| Basic info change | `0x00008000` | Attributes or timestamps changed |
| Stream change | `0x00200000` | A named stream was added, removed or renamed |
| File delete | `0x00000200` | Deleted |
| Close | `0x80000000` | The file was closed |

Changes collect in one record while a file is open, and a final record with **Close** is written when it closes.

The journal outlives the files it describes: after a file's MFT record is reused, it can still hold the file's name
and story. NTFS trims the oldest records, so collect it early.

> [!NOTE]
> NTFS also keeps **$LogFile**, a log for recovering from crashes. Tools can parse it for recent changes too.

## Alternate data streams

On NTFS, a file can have more than one content **stream**. The main one has no name; extra named ones are
**alternate data streams**, written `file:stream`. Explorer shows only the main stream's size, so a file that looks
like 0 bytes can carry megabytes beside it.

<!-- pic: streams -->

When a browser saves a download, it adds a stream called **Zone.Identifier**, the "Mark of the Web". `ZoneId=3` means
the internet, **HostUrl** is where the file came from and **ReferrerUrl** the page that led there. That can tell you
where a suspicious file came from. But any program can write these fields, so treat them as a claim to check.

Because Explorer hides them, streams are also a known hiding place (ATT&CK T1564.004). See them with `dir /r`,
`Get-Item -Stream *` or Sysinternals **Streams**.

> [!WARNING]
> FAT32 and exFAT have no streams. Copy a file to such a USB stick and its streams are lost, the Mark of the Web
> included.

On a Mac, files carry **extended attributes** instead. The one to check first is **com.apple.quarantine**, set by the
app that downloaded a file and checked by Gatekeeper (`xattr -l`). Apple doesn't document its format, so treat it as a lead.

## FAT32 and exFAT: the USB stick file systems

**FAT32** is old and simple. The file allocation table has one entry per cluster, each pointing to the file's next
cluster, so a file's clusters form a chain. A 32-byte **directory entry** holds the short name, the times, the first
cluster and the size. Its size field is 32 bits, so no file reaches 4 GiB.

**exFAT** allows very large files and drives. An **allocation bitmap** says which clusters are in use. A file is a
**set of directory entries**, starting with a File entry (type `85h`). Each time comes with an **offset from UTC**,
which fixes FAT's time zone problem if the writing device filled it in.

> [!NOTE]
> Neither has a journal, file owners or alternate data streams. A USB stick won't tell you who copied a file: for
> that, you look at the computer it was plugged into.

## ext4 on Linux

ext4 keeps a file's metadata in an **inode** (256 bytes by default): owner, permissions, size, times and where the
data blocks are. The directory entry holds only the name and the inode's number (`ls -i` shows it).

An inode has `atime`, `mtime`, `ctime`, `crtime` (created) and `dtime` (deleted). `stat` on a current Linux shows the
creation time as **Birth**; older tools may miss it. ext4's **journal** of metadata changes can hold older copies
of inodes.

## APFS on Apple devices

Apple File System has been the default since iOS 10.3 and macOS High Sierra (10.13). It never changes data in place:
a modified object is written somewhere new. Two features follow:

- **Snapshots** are read-only views of a whole volume. Time Machine makes hourly local snapshots when it backs up
  automatically, and keeps them up to 24 hours. A deleted file may still be in one.
- **Clones** are copies that share the same blocks until one changes.

On a Mac with Apple silicon or a T2 chip, the internal storage is always encrypted, even with FileVault off. iPhones
give every file its own key. A raw copy of the flash chips is useless without those keys, so examiners work through
the device itself.

> [!NOTE]
> On older Macs without a T2 chip, and on external drives, data written and deleted *before* FileVault was turned on
> isn't encrypted. It may be recoverable.

## Slack and unallocated space

A file almost never fills its last cluster. The unused rest is **file slack**: the space between the file's end and
the end of its last cluster.

<!-- pic: slack -->

**Unallocated space** is every cluster no file owns. Deleted files live on there, whole or in pieces. Finding files
there by their content, without the index, is called **carving**. Both are why examiners image the whole disk: a
disk image is a bit-for-bit copy, free space and slack included.

## What really happens when you delete a file

On a hard disk, deleting a file usually doesn't erase its content. The file system marks the file deleted and its space
free for reuse.

**The Recycle Bin** doesn't even do that. Explorer moves the file to the hidden `$Recycle.Bin` folder, into a subfolder
named after the user's [SID](/en/roadmap/topics/windows-basics/#sids-the-number-behind-the-name). An `$R` file keeps
the content and an `$I` file the original path and the time of deletion.

<!-- pic: delete -->

| File system | What deleting changes | What usually survives until reused |
|---|---|---|
| NTFS | The MFT record is marked not in use; its clusters are freed; the journal records File delete | The record: name, times, size, the list of clusters, and a small file's whole content |
| FAT32 | The first byte of the directory entry becomes `E5h`; the clusters are marked free in the FAT, which breaks the chain | The rest of the entry: most of the short name, the size, the first cluster |
| exFAT | The entries' "in use" bit is cleared (`85h` becomes `05h`); the clusters are freed in the bitmap | The name, size and first cluster; for an unbroken file, everything needed to find it |
| ext4 | Links and size go to 0, the extents are wiped, the deletion time is set | The owner, permissions, creation and deletion times; the content in its blocks |

In NIST's tool tests, tools recovered every deleted test file on NTFS, but on FAT only a file's first cluster could be
found. Here's the ext4 case on a real test file system, a 23-byte file removed with `rm`:

<!-- pic: ext4del -->

On Linux, a file that a program still has open stays until the program closes it. That's how an examiner can still
copy a running program's deleted file out of [`/proc`](/en/roadmap/topics/linux-basics/#looking-inside-proc).

**On an SSD, deleted data has a short life.** With **TRIM**, the system tells the drive which blocks are free, and the
drive erases them later. Windows does it by default. On an SSD, image the drive as early as you can.

## How it shows up on the job

A company suspects that a departing employee took a price list and covered their tracks. Here are an examiner's
made-up notes from the laptop's image, combining the change journal (`$J`) and the MFT:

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

1. **08:14:05, File create and Stream change:** the file appeared with a Zone.Identifier and a download address. It
   looks like a browser download; check the browser's history too.
2. **08:20:41, Basic info change:** something changed the file's attributes or times.
3. **The two "born" times:** $SI says January 2023, $FN the moment of File create. That's consistent with
   timestomping. Find the program that ran at 08:20:41.
4. **08:31:17, File delete | Close:** deleted. No matching `$I` file would suggest it skipped the Recycle Bin.
5. **"in use: no", runs still listed:** the record was freed but not reused, so it still says which clusters held the
   content. On an SSD with TRIM, they may already be empty.

Where it comes up:

- **Forensics analysts** build timelines like this on almost every Windows case.
- **Incident responders** use the journal to see what an attacker created, renamed and deleted.
- **Cybercrime investigators** need to know what USB sticks record, and what they don't.

## Try it yourself

About fifteen minutes per system. Nothing changes except a test file you delete at the end.

<!-- for: windows -->

Open PowerShell **as administrator** (`fsutil` needs it) and run these one at a time:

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

1. `Get-Item -Stream *` lists two streams on one file: `:$DATA` and `notes`.
2. Read a download's mark with `Get-Content "$env:USERPROFILE\Downloads\<file name>" -Stream Zone.Identifier`.
3. `ntfsinfo` shows **Bytes Per Cluster** and **Bytes Per FileRecord Segment**.
4. `disablelastaccess`: 0 or 2 means last access updates are on; 1 or 3, off. `DisableDeleteNotify`: 0 means TRIM
   is on.
5. The journal shows your file's creation, its new stream and **File delete | Close**, though the file is gone.

<!-- for: macos -->

Open Terminal and run these one at a time:

```sh
diskutil info / | grep "File System Personality"
diskutil apfs list
tmutil listlocalsnapshots /
echo "Meeting moved to 15:00" > evidence.txt
stat -f "Born: %SB  Modified: %Sm  Changed: %Sc  Accessed: %Sa" evidence.txt
ls -l@ ~/Downloads | head -20
rm evidence.txt
```

1. **File System Personality:** most likely **APFS**, and `diskutil apfs list` shows one container with several volumes.
2. With automatic Time Machine backups, you'll see snapshots named `com.apple.TimeMachine.…local`.
3. Your new file's four times are all the same second.
4. Files with an `@` have extended attributes. `xattr -l ~/Downloads/<file name>` shows `com.apple.quarantine`.

<!-- for: linux -->

A 64 MB test file system inside a single file shows deletion with your own eyes. Mounting needs `sudo`. Run these one
at a time:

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

Then trim and look again, and clean up:

```sh
sudo mount -o loop lab.img lab
sudo fstrim -v lab
sudo umount lab
grep -a -c "Meeting moved" lab.img
rm -r lab lab.img
```

1. `stat` shows the file's **Inode** (most likely 12; if not, use your number) and its **Birth** time.
2. `debugfs` shows the deleted inode: **Links: 0**, **Size: 0**, no extents, a **crtime** and a **dtime**.
3. The first `grep` prints `1`: the file is gone from every index, but its text is still in the image.
4. After `fstrim`, it prints `0`. That's what an SSD can do to a deleted file.

<!-- /for -->

Then answer: after the first `grep`, what could you prove about the file, and what couldn't you?

## Check yourself

<!-- pic: quiz -->

## Learn more

- [The Sleuth Kit](https://wiki.sleuthkit.org/TSK-Tool-Overview/): free tools that read file systems from an image.
  `fls` lists names, deleted ones too.
- [MFTECmd](https://github.com/EricZimmerman/MFTECmd): Eric Zimmerman's free parser that turns `$MFT`, `$J` and
  `$LogFile` into tables you can search.
- [NIST CFReDS deleted file recovery images](https://cfreds-archive.nist.gov/dfr-test-images.html): small test images
  with deleted files, and what should be recovered.
- [Microsoft's exFAT specification](https://learn.microsoft.com/windows/win32/fileio/exfat-specification), the
  [Linux kernel's ext4 documentation](https://docs.kernel.org/filesystems/ext4/inodes.html) and
  [Apple File System Reference](https://developer.apple.com/support/apple-file-system/Apple-File-System-Reference.pdf):
  the on-disk structures from their makers.
