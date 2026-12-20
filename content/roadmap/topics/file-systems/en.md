---
# Roadmap topic. Its title and summary show on every job page that lists "file-systems" in learn.yml.
# The text under the dashes is the topic's own page: lvlulcuma.com/en/roadmap/topics/file-systems/
# How these pages are written: docs/claude/roadmap-topic.md
title: "File systems for forensics"
summary: "How disks store files and what that leaves behind: NTFS (the $MFT, the $UsnJrnl change journal, alternate data streams, the four MACB timestamps), FAT32 and exFAT on USB sticks, ext4 and APFS, plus slack and unallocated space, and what really happens when a file is deleted."
date: 2026-12-07
revisions:
  - date: 2026-12-19
    note: "Easier to read: shorter sentences, smaller parts and more tables. Nothing removed."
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

- The shelves are the disk. Every shelf is divided into equal slots: those are **clusters**.
- The card catalog is the file system's **index**: a card for every book with its title, when it arrived and which
  slots it fills.
- The librarian keeps a logbook of every arrival, rename and removal: that's a **change journal**.
- Some books carry a sticky note inside the cover that most readers never notice: an **alternate data stream**.
- To remove a book, the librarian marks its card "withdrawn" and its slots "free". The book stays on the shelf until a
  new one needs the space: that's a **deleted file**.
- A thin book in a wide slot leaves a gap where pages of the previous book may still lie: that's **slack**.

<mark>A file system keeps two things: the content, and an index that says where the content is and what it's called.
Deleting a file usually changes only the index. And almost every change leaves a trace you can read: a timestamp, a
journal entry, a freed record.</mark> Those traces let an examiner say when a file arrived, where it came from, what
changed it and what happened after it was "gone".

By the end of this page you'll be able to:

- explain how a disk stores a file: sectors, clusters, the index and the content;
- read an NTFS MFT record: its attributes, resident and non-resident data, and the in-use flag;
- name the four MACB timestamps, say where each file system keeps them, and spot when they can't be trusted;
- use the $UsnJrnl change journal to see what happened to a file, even after it's gone;
- find alternate data streams and read where a download came from;
- tell FAT32, exFAT, ext4 and APFS apart, and what each one records and forgets;
- explain slack and unallocated space, and what really happens when a file is deleted, on a hard disk and on an SSD.

## Words you'll need

- **Sector:** the smallest piece a drive reads or writes: 512 bytes on older disks, 4,096 bytes on many newer ones.
- **Cluster:** the smallest piece a file system hands out to a file, a group of sectors. Linux calls it a **block**.
  4 KB is the usual size.
- **Volume:** a part of a disk with its own file system, such as `C:` on Windows or `/` on Linux. Also called a
  partition.
- **Metadata:** data about a file rather than in it: its name, size, times, owner and where its content sits.
- **Allocated** and **unallocated:** in use by a file, or free for the next file to take.
- **Resident:** stored inside the file system's own record for the file, instead of in clusters of its own.
- **Journal:** a log a file system keeps of its own changes.
- **TRIM:** a message from the operating system telling an SSD which blocks no longer hold anything needed.

> [!NOTE]
> Everything on this page is about reading a file system as it is. You'll do it on a forensic image, never on the
> original drive: see [How digital forensics works](/en/roadmap/topics/forensic-fundamentals/#never-work-on-the-original).
> How to make that image comes with forensic imaging, further down the path.

## How a disk stores a file

### Sectors, clusters and volumes

A drive is a long row of numbered sectors. A file system doesn't hand out single sectors, though. It groups them into
clusters and gives each file whole clusters. If the cluster is 4 KB and the file is 100 bytes, the file still takes one
full cluster.

Cluster sizes are chosen when a volume is formatted:

- **NTFS** uses 4 KB by default. Since Windows 10 version 1709 it allows clusters from 512 bytes up to 2 MB.
- **ext4**, as Ubuntu 24.04 formats it, uses 4,096-byte blocks (the `blocksize` in `/etc/mke2fs.conf`).
- **exFAT** allows clusters as large as 32 MB, which helps on very large drives.

### Two parts: the content and the index

Every file system on this page splits its work the same way. The **content** goes into clusters. The **index**
records everything else: the name, the size, the times, who owns the file and, above all, which clusters hold its
content. Without the index, the content is just bytes somewhere on the disk.

<!-- pic: save -->

That split explains most of forensics on a file system. Deleting a file changes the index, so the content often
survives. Reading the index tells you about files you never open: when each arrived, when it changed, where it came
from.

### The file systems you'll meet

| File system | Where you'll meet it | Its index | Times stored as |
|---|---|---|---|
| NTFS | Windows system and data drives | The Master File Table ($MFT) | UTC, to 100 nanoseconds |
| FAT32 | USB sticks and SD cards up to 32 GB | The FAT and 32-byte directory entries | Local time, write time to 2 seconds |
| exFAT | USB drives and SD cards over 32 GB | An allocation bitmap and directory entry sets | Local time plus an offset from UTC |
| ext4 | Many Linux systems | Inodes | Seconds since 1970 (UTC), with nanoseconds |
| APFS | Macs (macOS 10.13 or later), iPhones (iOS 10.3 or later) | B-trees of records | Nanoseconds since 1970 (UTC) |

SD cards follow their own standard: SDHC cards (over 2 GB, up to 32 GB) use FAT32, and SDXC cards (over 32 GB) use
exFAT. Apple's Disk Utility suggests the same split: MS-DOS (FAT) for Windows volumes of 32 GB or less, exFAT for
larger ones.

## NTFS: the Master File Table

### One record per file

The heart of NTFS is a file called the **Master File Table**, or **$MFT**. It has at least one entry for every file on
the volume, the MFT itself included. Everything about a file is stored either in its entry or in space that the entry
describes: size, times, permissions and content.

Each entry, called a **file record** or **MFT record**, has a number: its place in the table. A record is
**1,024 bytes** on most volumes. On disks with native 4 KB sectors, records are 4 KB instead.

The table only grows. When a file is deleted, its record is marked as free and may be reused, Microsoft's
documentation says. But the space isn't given back and the MFT doesn't shrink. That's why an MFT can hold records of
files deleted long ago.

Every record header has two fields worth knowing:

- an **in use** flag, which says whether the record is in use;
- a **sequence number**, which goes up each time the record is freed.

References to a file carry both the record number and the sequence number. So a reference to an older file that once
used the same record can be recognized as out of date.

### What's in a record: attributes

A record is a list of **attributes**. Everything about the file is an attribute, its content included. The ones
you'll see in every case:

| Attribute | Type code | What it holds |
|---|---|---|
| $STANDARD_INFORMATION | 0x10 | Times, file attributes (read-only, hidden, archive…), the hard link count |
| $FILE_NAME | 0x30 | The name, the parent folder's record, and four times of its own |
| $DATA | 0x80 | The content. A file can have more than one: see alternate data streams below |
| $INDEX_ROOT, $INDEX_ALLOCATION | 0x90, 0xA0 | On a folder: the index of the names inside it |

A folder's index of names is a stream called `$I30`. That's why you'll see "$I30" in forensic tools when they talk
about folder contents.

<!-- pic: mftrecord -->

### Small files live inside the record

Each attribute is stored in one of two ways:

- **Resident:** inside the record, right after its header.
- **Non-resident:** in clusters elsewhere, with the record listing where they are.

NTFS makes small files resident. So a file of a few hundred bytes (a short note, a shortcut, a small script) can live
entirely inside its 1,024-byte record.

For an examiner, that has a nice side effect. When such a file is deleted, its whole content is still in the freed
record until that record is reused.

### The system files

NTFS keeps its own bookkeeping in files too, in the first records of the MFT:

| Record | File | What it is |
|---|---|---|
| 0 | $MFT | The Master File Table itself |
| 1 | $MFTMirr | A backup of the first four MFT records |
| 2 | $LogFile | The transaction log NTFS uses to recover from a crash |
| 3 | $Volume | The volume's name and version |
| 5 | `.` | The root folder |
| 6 | $Bitmap | Which clusters are in use and which are free |
| 7 | $Boot | The boot record: the cluster size, where the MFT starts |
| 11 | $Extend | A folder of more system files, including the change journal, $UsnJrnl |

Forensic tools read all of them straight from the image.

## Timestamps: the four MACB times

### What the letters mean

Forensic tools describe file times with four letters:

- **M, modified:** the content was last written.
- **A, accessed:** the file was last read or opened.
- **C, changed:** the file's metadata changed. On NTFS that's the MFT record; on Linux, the inode (permissions, owner,
  links). Not every file system has it.
- **B, born:** the file was created.

> [!WARNING]
> On Linux, **ctime is not the creation time**, though the "c" looks like it. It's the time the inode last changed.
> Mixing the two up is one of the most common beginner mistakes in Linux forensics.

### NTFS keeps two sets

An NTFS file has its four times twice: in **$STANDARD_INFORMATION** ($SI) and in **$FILE_NAME** ($FN). Windows shows
the $SI times, in Explorer and in most tools. The $FN times, Microsoft's support engineers write, aren't updated as
often as their counterparts in $SI.

That difference matters because programs can set the $SI times to anything. Windows lets any program with the right
access set a file's creation, access and write times. Attackers use this to make a new file look old, a trick MITRE
ATT&CK calls **timestomping** (T1070.006).

| Times in | What it takes to change them |
|---|---|
| $SI | A simple API call |
| $FN | Usually access to the kernel, or a move or rename of the file |

So a $SI creation time years before the $FN creation time is a classic question to ask. It isn't proof on its own.
Some attackers change both sets, and any program allowed to set file times can do it, for good reasons too. Spotting
this reliably comes with anti-forensics, further down the path.

### Times you can't fully trust

- **Last access is often off or late.** NTFS delays writing the last access time by up to an hour. Since Windows Vista,
  last access updates have been off by default. Since Windows 10 version 1803, NTFS decides at startup ("system
  managed"). Client systems turn updates on only when certain conditions about the boot volume's size are met; servers
  keep them off. Check the setting (`NtfsDisableLastAccessUpdate`, under
  `HKLM\SYSTEM\CurrentControlSet\Control\FileSystem`) before you lean on an access time.
- **APFS** updates a file's access time on a read only if the access time is earlier than its modification time. The
  exception is a volume set to update it on every read.
- **FAT stores local time.** A file stamped 9:00 on a stick still reads 9:00 after the stick travels to a time zone
  one hour ahead. So it seems to have gone back an hour. FAT also keeps write times to 2 seconds only, so a copy to a
  USB stick can gain up to 2 seconds.
- **Precision varies.** NTFS counts in units of 100 nanoseconds; FAT keeps the last access date only, no time at all.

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

NTFS keeps a log of changes for each volume: the **update sequence number (USN) change journal**. As files and folders
are added, deleted and modified, NTFS appends a record to it naming the file and the kind of change. It lives in the
system folder $Extend, in a file called $UsnJrnl. Forensic tools usually ask for its stream called `$J`.

<!-- pic: usn -->

Each record has a **Reason** made of flags. The ones you'll see most:

| Reason | Flag | Meaning |
|---|---|---|
| File create | `0x00000100` | The file or folder was created |
| Data extend | `0x00000002` | Data was added to it |
| Data overwrite | `0x00000001` | Its data was overwritten |
| Rename: old name / new name | `0x00001000` / `0x00002000` | Renamed; one record has each name |
| Basic info change | `0x00008000` | Attributes or timestamps changed |
| Stream change | `0x00200000` | A named stream was added, removed or renamed |
| File delete | `0x00000200` | The file or folder was deleted |
| Close | `0x80000000` | The file was closed |

NTFS doesn't write a new record for every write. Changes collect in one record while the file is open, and a final
record with **Close** is written when it closes. So "Data extend | Close" means: data was added at some point while
the file was open, and here it was closed.

### What it's good for

The journal is separate from the files it describes. Even after a deleted file's MFT record is reused, the journal can
still hold its name and record number. It can also hold its story: created, renamed, written, deleted. It also records
renames, which makes it one of the best ways to follow a file that changed its name to hide.

### Its limits

The journal has a maximum size. When it grows past that size plus an extra margin, NTFS trims the oldest records. How
far back it reaches depends on how busy the volume is, so collect it early.

> [!NOTE]
> NTFS has a second log, **$LogFile**. It isn't a history for people: NTFS writes it so it can finish or undo changes
> after a crash. Forensic tools can still parse it for recent changes, which is a job for further down the path.

## Alternate data streams

On NTFS, a file's content is a **stream**, and a file can have more than one. Every file has a main stream with no
name. More streams, each with its own name, can be added next to it: **alternate data streams**. A stream's full name
is `file:stream`, so `price-list.xlsx:Zone.Identifier` is the stream called Zone.Identifier on `price-list.xlsx`.

The file's size in Explorer is the size of the main stream only. A file that looks like 0 bytes can carry megabytes in
a stream next to it.

<!-- pic: streams -->

### The Mark of the Web: Zone.Identifier

When a browser saves a download on NTFS, it adds a stream called **Zone.Identifier**: the "Mark of the Web". It's a
few lines of text:

| Line | What it says |
|---|---|
| `ZoneId=3` | The file came from the internet zone |
| **HostUrl** | Where the file was downloaded from |
| **ReferrerUrl** | The page that led there |

Edge and Chrome write these fields, and so do Office programs and archive tools such as WinRAR.

For an investigation, that's gold: it can tell you where a suspicious file came from. Microsoft's own hunting guidance
adds the catch. Any program can write these fields, so treat them as a claim to check, not as proof.

### A place to hide things

Because Explorer doesn't show them, alternate data streams are a known hiding place. MITRE ATT&CK lists the technique
as T1564.004, with real malware that keeps payloads and settings in streams. To see them, use `dir /r` in Command
Prompt, `Get-Item -Stream *` in PowerShell, or Microsoft's Sysinternals tool **Streams**.

> [!WARNING]
> FAT32 and exFAT have no streams. Copy a file to a FAT32 or exFAT USB stick and its streams are lost, the Mark of
> the Web included. A missing Zone.Identifier doesn't prove a file wasn't downloaded.

### On a Mac: extended attributes

macOS has a similar idea: **extended attributes**, extra named values stored with a file. The one examiners look at
first is **com.apple.quarantine**. The app that downloaded a file can set it, and Gatekeeper checks it before an app
runs. You'll see it with `xattr -l`. Apple doesn't document the value's format, so read it as a lead, not as
evidence by itself.

## FAT32 and exFAT: the USB stick file systems

### FAT32

FAT is old and simple. A FAT32 volume has three main parts:

- a **boot sector** that describes the volume;
- the **file allocation table** (the FAT), with one entry per cluster. An entry holds the number of the file's next
  cluster, or an end-of-chain marker, or 0 for a free cluster. A file's clusters form a chain you follow through the
  table;
- **directory entries** of 32 bytes each: the short name, the attributes, the created, written and accessed dates and
  times, the first cluster and the size.

The size field is 32 bits, so a single file can't reach 4 GiB. That's why big video files need exFAT or NTFS.

### exFAT

exFAT keeps FAT's simplicity but allows very large files and drives: sizes are 64 bits and clusters can be up to
32 MB. A few things work differently from FAT32:

- An **allocation bitmap** says which clusters are in use: 1 for allocated, 0 for free.
- A file is described by a **set of directory entries**:
  - a File entry (type `85h`) with the times;
  - a Stream Extension entry with the size and first cluster;
  - File Name entries of 15 characters each, up to 255 characters.
- When a file sits in one unbroken run of clusters, exFAT marks it so and doesn't use the FAT for it at all. The first
  cluster and the size are then enough to find the whole file.
- Each time is stored in local time **with an offset from UTC**, in 15-minute steps. A flag says whether the offset is
  valid. That fixes FAT's time zone problem, when the device that wrote the file filled it in.
- The volume serial number is meant to be made from the date and time of formatting.

### What they don't keep

Neither FAT32 nor exFAT has a journal, file owners, hard links or alternate data streams. Their only permissions are a
few flags such as read-only and hidden.

> [!NOTE]
> A USB stick won't tell you which user copied a file. For that, you look at the computer the stick was plugged into,
> which comes with tracing user activity on Windows, further down the path.

## ext4 on Linux

### Inodes

ext4 is the standard file system on many Linux systems. Like other UNIX file systems, it keeps a file's metadata in an
**inode**: owner, permissions, size, times and where the data blocks are. The directory entry holds the name and the
inode's number. Inodes are numbered, and `ls -i` shows a file's number.

- Inodes are **256 bytes** by default.
- Data locations are kept as **extents**: "the next 300 blocks starting at block 52,000" instead of a list of every
  block.
- Blocks are usually **4,096 bytes**.

### Times on ext4

An ext4 inode has `atime` (accessed), `mtime` (modified), `ctime` (inode changed), `crtime` (created) and `dtime`
(deleted). The kernel documentation notes that the old `stat()` call can't return crtime or dtime. The newer `statx()`
returns the creation time. That's why `stat` on a current Linux prints a **Birth** line, and why older tools may miss
it.

### The journal

ext4 writes changes through a **journal** so a crash can't leave the file system half-updated. By default, only
metadata goes through the journal, not file content. For forensics, the journal can hold copies of inodes. It's one of
the places recovery tools look.

## APFS on Apple devices

Apple File System replaced HFS Plus as the default in iOS 10.3 and macOS High Sierra (10.13). A partition holds one
**container**, and the container holds several **volumes** that share its free space.

### Copy-on-write, snapshots and clones

APFS never changes data on disk in place. A modified object is always written to a new place, which is how APFS
protects itself against crashes. Two features follow, and both matter to an examiner:

- **Snapshots** are read-only views of a whole volume at one moment. Time Machine makes hourly local snapshots on APFS
  disks when **Back Up Automatically** is on. It keeps them up to 24 hours or until space is needed. A file deleted
  after a snapshot may still be in that snapshot.
- **Clones** are copies that share the same blocks until one of them changes. Two "copies" of a file can be one set of
  blocks on disk.

### Times

APFS keeps a created, modified, changed (attributes) and accessed time for each file, all counted in nanoseconds since
January 1, 1970 UTC.

### Encryption

On a Mac with Apple silicon or a T2 chip, the internal storage is encrypted even when FileVault is off. The key is then
protected only by the chip's hardware ID. iPhones go further, with a key for every file. A raw copy of the flash
chips is useless without those keys, so examiners work through the device itself. That's the business of
macOS forensics and mobile forensics, further down the path.

> [!NOTE]
> Apple notes one exception, for older Macs without a T2 chip, drives that didn't ship with the Mac and external
> storage. There, data written and deleted *before* FileVault was turned on isn't encrypted, and may be recoverable
> with forensic tools.

## Slack and unallocated space

A file almost never fills its last cluster exactly. The unused part of that last cluster is **file slack**. NIST
defines it as the space between the logical end of the file and the end of the last allocation unit for that file.

<!-- pic: slack -->

**Unallocated space** is every cluster that no file currently owns. That's where deleted files go on living: whole,
in pieces, or partly overwritten by newer files. Searching it for files by their content, without any help from the
index, is called **carving**. How to do it well comes with recovering deleted data, further down the path.

Both are the reason examiners image the whole disk instead of copying the files they can see. NIST defines a disk image
as a bit-for-bit copy of the media, free space and slack space included.

## What really happens when you delete a file

NIST's 2022 review of digital forensics puts it plainly. When a file is deleted, a file system typically doesn't erase
the file's content from a hard disk. It marks the file as deleted and adds its space to the list of space available
for reuse. Forensic tools build on exactly that.

### The Recycle Bin

Deleting a file in Explorer usually doesn't delete it at all. It's moved to a hidden folder, `$Recycle.Bin`, on the
same drive, into a subfolder named after the user's
[SID](/en/roadmap/topics/windows-basics/#sids-the-number-behind-the-name). There it becomes two files:

- an `$R` file with the content;
- an `$I` file with the original path and the time of deletion.

So the Recycle Bin can tell you who deleted what, and when.

<!-- pic: delete -->

### File system by file system

| File system | What deleting changes | What usually survives until reused |
|---|---|---|
| NTFS | The MFT record is marked not in use; its clusters are freed; the journal records File delete | The record: name, times, size, the list of clusters, and a small file's whole content |
| FAT32 | The first byte of the directory entry becomes `E5h`; the clusters are marked free in the FAT, which breaks the chain | The rest of the entry: most of the short name, the size, the first cluster |
| exFAT | The entries' "in use" bit is cleared (`85h` becomes `05h`); the clusters are freed in the bitmap | The name, size and first cluster; for an unbroken file, everything needed to find it |
| ext4 | Links and size go to 0, the extents are wiped, the deletion time is set | The owner, permissions, creation and deletion times; the content in its blocks |

NIST's own tool tests show why the differences matter:

- On NTFS, tools recovered every deleted test file.
- On FAT, only the first cluster of a deleted file could be identified from what was left.
- Support for exFAT, ext3 and ext4 was sometimes lacking.

The e2fsprogs manual says the same about ext3 and ext4 from the other side. After deletion, the inode's data blocks
are no longer available from the inode.

> [!NOTE]
> On exFAT, a cleared "in use" bit means the entry is free to reuse. Usually that's because the file was deleted, but
> not always, so check before you write "deleted" in a report.

Here's that ext4 behavior on a real test file system: a 23-byte file, written, then removed with `rm`.

<!-- pic: ext4del -->

### Linux: a deleted file that's still open

On Linux, `rm` removes a name. If that was the file's last name and no program has it open, the file is deleted and
its space can be reused. But if a program still has the file open, the file stays until the program closes it. That's
how a running program can delete its own file and keep running. And it's how an examiner can still copy it out of
[`/proc`](/en/roadmap/topics/linux-basics/#looking-inside-proc).

### SSDs and TRIM

On an SSD, deleted data has a much shorter life. When a file system frees space, the operating system can tell the
drive with a **TRIM** command (UNMAP on SCSI drives). The drive erases those blocks later, when it suits it.

- **Windows** sends these "delete notifications" by default on NTFS. `fsutil behavior query DisableDeleteNotify` shows
  it: 0 means they're on.
- **Linux** can trim on every delete with the `discard` mount option, or in batches with `fstrim`. Ubuntu 24.04 runs
  `fstrim.timer` once a week.

NIST's review adds a consequence for imaging. Two hashes of the same SSD can disagree if trimmed data hadn't been
removed yet the first time.

> [!TIP]
> On an SSD, a deleted file is a race, so image the drive as early as you can.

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

Read it from the top:

1. **08:14:05, File create and Stream change:** the file appeared, and a named stream was added at the same moment.
   The record still holds that stream, a Zone.Identifier with a download address: this looks like a browser download.
   Any program can write those fields, so check the browser's history too.
2. **08:20:41, Basic info change:** something changed the file's attributes or times.
3. **The two "born" times:** $SI says January 2023, $FN says November 12, 2026, the moment of File create. The time
   Explorer would show was set back by more than three years. That's consistent with timestomping. It doesn't yet say
   who did it or why: find the program that ran at 08:20:41.
4. **08:31:17, File delete | Close:** the file was deleted. No matching `$I` file in the Recycle Bin would suggest it
   didn't go through it: Shift+Delete, the command line or a script.
5. **"in use: no", sequence 7, runs still listed:** the record was freed (its sequence number goes up each time) but
   hasn't been reused. So it still says which clusters held the content. On a hard disk, they may still hold it. On an
   SSD with TRIM on, they may already be empty: check before you promise anything.

Where it comes up:

- **Digital forensics analysts** build timelines like this from the MFT and the journal on almost every Windows case.
  They also recover deleted files from what the file system left behind.
- **Incident responders** use the journal to see what an attacker created, renamed and deleted, often hours before
  anyone noticed.
- **Threat hunters** look for alternate data streams that hold more than a Mark of the Web.
- **SOC analysts** read Zone.Identifier to see where a suspicious file was downloaded from.
- **Cybercrime investigators** work with USB sticks and SD cards, and need to know what FAT32 and exFAT record, and
  what they don't.

## Try it yourself

About fifteen minutes per system. You'll look at your own file system's settings, make a small test file, and watch
what a file system keeps and what deleting really does. Nothing changes except test files you delete at the end.

<!-- for: windows -->

Open PowerShell **as administrator** (right-click **Windows PowerShell** or **Terminal** in the Start menu and choose
**Run as administrator**): `fsutil` needs it. Then run these one at a time:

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

What to look for:

1. **Two streams on one file:** `Get-Item -Stream *` lists `:$DATA` (the main stream) and `notes`, each with its own
   length. Explorer would show only the first.
2. **Your downloads:** pick a file from the list and read its mark with
   `Get-Content "$env:USERPROFILE\Downloads\<file name>" -Stream Zone.Identifier`. Look for `ZoneId=3` and `HostUrl`.
3. **`ntfsinfo`:** find **Bytes Per Cluster** (most likely 4096) and **Bytes Per FileRecord Segment** (1024, or 4096
   on a 4K-native disk).
4. **`disablelastaccess`:** the value is a pair of flags: 1 means last access updates are off, 2 means Windows decides
   at startup ("system managed"). So 0 or 2: on; 1 or 3: off.
5. **`DisableDeleteNotify`:** 0 means Windows sends TRIM to SSDs.
6. **The journal:** reading the whole journal can take a minute. Each match is a record with **File name**, then
   **Reason** and **Time stamp**. You should find your file's creation, the stream being added, and **File delete |
   Close**, even though the file is gone.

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

What to look for:

1. **File System Personality:** most likely **APFS**.
2. **`diskutil apfs list`:** one container with several volumes that share its free space. Look at their roles, such
   as System and Data.
3. **Snapshots:** if Time Machine backs up automatically, you'll see names like `com.apple.TimeMachine.…local`. Each
   one is a whole volume, frozen at that time.
4. **Four times:** your new file's born, modified, changed and accessed times, all the same second.
5. **Extended attributes:** files with an `@` after the permissions have extended attributes, listed under each file.
   Pick a downloaded one and run `xattr -l ~/Downloads/<file name>` to see `com.apple.quarantine`.

<!-- for: linux -->

This one shows deletion with your own eyes, inside a 64 MB test file system that lives in a single file. It needs
`sudo` for mounting. The full paths to `mkfs.ext4` and `debugfs` work even where `/usr/sbin` isn't in your PATH, as on
Debian. Run these one at a time:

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

What to look for:

1. **`stat`:** the file's **Inode** (most likely 12, the first one free for files) and its four times, **Birth**
   included. If your inode isn't 12, use your number in the `debugfs` command.
2. **`debugfs`:** the deleted inode is still there, with **Links: 0**, **Size: 0**, no extents, a **crtime** and a
   **dtime**. `debugfs` opens the image read-only unless you add `-w`.
3. **The first `grep`:** prints `1`. The file is gone from every index, but its text is still in the image.
4. **The second `grep`:** after `fstrim`, prints `0`. TRIM told the storage under the file system those blocks were
   free, and they were cleared. That's what an SSD can do to a deleted file.

<!-- /for -->

Then answer: after the first `grep`, what could you prove about the file, and what couldn't you? And why does the
answer change completely on a trimmed SSD?

## Check yourself

<!-- pic: quiz -->

## Learn more

- [The Sleuth Kit](https://wiki.sleuthkit.org/TSK-Tool-Overview/): free command-line tools that read NTFS, FAT, exFAT
  and ext file systems from an image, layer by layer. `fls` lists names (deleted ones too), and `istat` shows a record
  or inode.
- [MFTECmd](https://github.com/EricZimmerman/MFTECmd): Eric Zimmerman's free parser for `$MFT`, `$J`, `$LogFile` and
  `$Boot`, which turns them into tables you can sort and search.
- [NIST CFReDS deleted file recovery images](https://cfreds-archive.nist.gov/dfr-test-images.html): small test images
  of FAT, exFAT, NTFS and ext file systems with deleted files. They come with documentation of what should be
  recovered.
- [Microsoft's exFAT specification](https://learn.microsoft.com/windows/win32/fileio/exfat-specification): the whole
  file system, from the boot sector to the directory entries, in one readable document.
- [The Linux kernel's ext4 documentation](https://docs.kernel.org/filesystems/ext4/inodes.html) and
  [Apple File System Reference](https://developer.apple.com/support/apple-file-system/Apple-File-System-Reference.pdf):
  the on-disk structures straight from their makers.
