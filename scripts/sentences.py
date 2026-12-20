#!/usr/bin/env python3
"""Lists the long sentences in the site's text files, so they can be split before a pull request.

    python3 scripts/sentences.py content/news/weeks/2026-w51/*.md
    python3 scripts/sentences.py --max 20 content/news/incidents/some-folder/en.md

For each file: how many sentences, their average length in words, and every sentence longer than --max words
(25 by default), longest first. It reads the reader-facing text only: the front matter's text fields and the text
below it. Code, links' addresses, sources, dates and other data are left out. It only reports; it never changes a
file and always exits 0. English, Ukrainian and Polish.
"""
import re
import signal
import sys

signal.signal(signal.SIGPIPE, signal.SIG_DFL)  # quiet when piped into head

# Front matter keys whose values aren't sentences for readers (addresses, names of sources, dates, ids, settings).
SKIP = {
    "url", "href", "name", "sources", "date", "updated", "published", "made_public", "type", "incident", "image",
    "src", "slug", "folder", "tags", "kind", "layout", "lang", "id", "guide", "guides", "requires", "order", "status",
    "draft", "cover", "icon", "hours", "level", "levels", "time", "minutes", "week", "cve", "cves", "ids", "code",
    "path", "file", "files", "download", "downloads", "attack", "technique", "techniques", "version", "versions",
}
# Words with a full stop that don't end a sentence (lowercase, without the stop).
ABBR = {
    "e.g", "i.e", "u.s", "u.k", "u.n", "vs", "no", "nos", "dr", "mr", "mrs", "ms", "st", "inc", "ltd", "corp", "co",
    "jan", "feb", "mar", "apr", "jun", "jul", "aug", "sep", "sept", "oct", "nov", "dec", "approx", "fig", "al",
    "etc", "cf", "ca", "p", "pp", "art", "ust", "pkt", "np", "tj", "tzw", "m.in", "ok", "godz", "ul", "nr", "dz",
    "т", "тис", "млн", "млрд", "р", "рр", "ст", "п", "ч", "див", "напр", "т.зв", "тощо", "грн", "м", "вул", "зл",
}
SPLIT = re.compile(r"(?<=[.!?…])([\"”»’)]*)\s+(?=[\"“«„(]?[A-ZА-ЯІЇЄҐĄĆĘŁŃÓŚŹŻ0-9])")
KEY = re.compile(r"^(\s*)(?:- )?([A-Za-z_][\w-]*):(?:\s+(.*))?$")
ITEM = re.compile(r"^(\s*)- (.*)$")


def clean(text: str) -> str:
    text = re.sub(r"<!--.*?-->", " ", text, flags=re.S)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"`([^`]*)`", r"\1", text)
    text = re.sub(r"https?://\S+", " ", text)
    text = re.sub(r"[*_]{1,3}(?=\S)|(?<=\S)[*_]{1,3}", "", text)
    text = text.replace("&nbsp;", " ").replace("\u00a0", " ")
    return re.sub(r"\s+", " ", text).strip().strip("\"'")


def front_matter_units(lines):
    """Text values of the front matter, one unit per value (a folded or listed value is one unit per item)."""
    units, stack, block, block_indent = [], [], None, 0
    for raw in lines:
        if not raw.strip() or raw.lstrip().startswith("#"):
            if block is not None:
                block.append("")
            continue
        indent = len(raw) - len(raw.lstrip())
        if block is not None:
            if indent > block_indent:
                block.append(raw.strip())
                continue
            units.append(" ".join(block))
            block = None
        m = KEY.match(raw)
        if m:
            ind = len(m.group(1)) + (2 if raw.lstrip().startswith("- ") else 0)
            while stack and stack[-1][0] >= ind:
                stack.pop()
            key, value = m.group(2), (m.group(3) or "").strip()
            stack.append((ind, key))
            skipped = any(k in SKIP for _, k in stack)
            if value in (">", ">-", "|", "|-", ">+", "|+"):
                if not skipped:
                    block, block_indent = [], ind
                continue
            if value and not skipped and not value.startswith(("[", "{", "&", "*")):
                units.append(value)
            continue
        m = ITEM.match(raw)
        if m:
            ind = len(m.group(1))
            while stack and stack[-1][0] > ind:
                stack.pop()
            if not any(k in SKIP for _, k in stack):
                units.append(m.group(2))
    if block:
        units.append(" ".join(block))
    return units


def body_units(lines):
    """Paragraphs and list items of the Markdown below the front matter; code, tables and markers left out."""
    units, para, fence = [], [], False
    for raw in lines:
        s = raw.strip()
        if s.startswith(("```", "~~~")):
            fence = not fence
            continue
        if fence or s.startswith(("|", "<!--", "#include")):
            continue
        s = re.sub(r"^>\s?", "", s)
        s = re.sub(r"^\[![A-Z]+\].*$", "", s)
        s = re.sub(r"^#{1,6}\s+", "", s)
        item = re.match(r"^(?:[-*+]|\d+[.)])\s+(.*)$", s)
        if not s or item:
            if para:
                units.append(" ".join(para))
            para = [item.group(1)] if item else []
            continue
        para.append(s)
    if para:
        units.append(" ".join(para))
    return units


def sentences(unit: str):
    text = clean(unit)
    if not text:
        return []
    parts, start = [], 0
    for m in SPLIT.finditer(text):
        before = text[start:m.start()].split()
        last = before[-1].rstrip(".!?…\"”»’)").lower() if before else ""
        if last in ABBR or re.fullmatch(r"[a-zа-яіїєґ]", last) or re.fullmatch(r"(?:[a-zа-яіїєґ]\.)+[a-zа-яіїєґ]", last):
            continue
        parts.append(text[start:m.end(1)].strip())
        start = m.end()
    parts.append(text[start:].strip())
    return [p for p in parts if len(words(p)) >= 3]


def words(s: str):
    return [w for w in s.split() if re.search(r"\w", w)]


def main(argv):
    limit, files = 25, []
    it = iter(argv)
    for a in it:
        if a == "--max":
            limit = int(next(it))
        else:
            files.append(a)
    if not files:
        print(__doc__.strip())
        return 0
    for f in files:
        lines = open(f, encoding="utf-8").read().split("\n")
        fm, body = [], lines
        if lines and lines[0].strip() == "---":
            end = next((i for i in range(1, len(lines)) if lines[i].strip() == "---"), None)
            if end:
                fm, body = lines[1:end], lines[end + 1:]
        found = [s for u in front_matter_units(fm) + body_units(body) for s in sentences(u)]
        if not found:
            print(f"{f}: no sentences found")
            continue
        lengths = [len(words(s)) for s in found]
        long = sorted((s for s in found if len(words(s)) > limit), key=lambda s: -len(words(s)))
        print(f"{f}: {len(found)} sentences, {sum(lengths) / len(lengths):.1f} words on average, "
              f"{len(long)} over {limit} words")
        for s in long:
            print(f"  [{len(words(s))}] {s}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
