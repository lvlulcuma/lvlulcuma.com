---
# Guide → lvlulcuma.com/en/guides/set-up-hacking-journal/
title: "Set up a hacking journal"
date: 2026-12-18
category: configure   # install | quick | configure | use | harden | fix
order: 6   # position within its category
time: 20   # rough minutes to complete
platforms: [windows, macos, linux]   # windows | macos | linux
requires: []   # guides to do first (folder names); shown as "Before you start"
dek: "Six folders and three templates for every lab, report and week of practice, in plain Markdown files that any editor opens, with Obsidian filling the templates in for you if you use it."
visuals:
  folders:
    kind: cards
    layout: rows
    cards:
      - title: "Labs"
        text: "One note per lab you solve."
        tags: ["What the developer assumed", "The request that broke it", "The one-line fix"]
      - title: "Reports"
        text: "One note per disclosed report you read, plus the reports log."
        tags: ["The five questions", "One row in the log"]
      - title: "Classes"
        text: "One note per bug class, such as access control."
        tags: ["Its 5-item checklist"]
      - title: "Targets"
        text: "One note per program, once you test real ones."
        tags: ["Later"]
      - title: "Weekly log"
        text: "One note per week."
        tags: ["Hours per block", "Labs solved", "Reports read", "Ideas tried"]
      - title: "Templates"
        text: "The three templates below. Copy one to start a note."
        tags: ["lab note", "report note", "weekly log"]
    caption: "A sixth folder, Templates, holds the starting point for each kind of note."
  week:
    kind: route
    stages:
      - where: "Learn"
        steps: ["A lab note for each lab, with the boxes at the top"]
      - where: "Redo"
        steps: ["The three lines in each lab note"]
      - where: "Read"
        steps: ["A report note for each report", "A row for each in the reports log"]
      - where: "Build"
        steps: ["The class note's checklist"]
      - where: "Close the week"
        steps: ["The weekly log"]
    caption: "A week of practice, and the note each part of it leaves behind."
  # Obsidian Help: Templates (Settings > Core plugins > Templates, Template folder location; {{date}} is YYYY-MM-DD).
  obsidian:
    kind: window
    title: "Obsidian · Settings > Core plugins > Templates"
    head: ["Setting", "Value"]
    rows:
      - ["Template folder location", "Templates"]
      - ["Date format", "YYYY-MM-DD"]
    mark: 1
    caption: "With the folder set, <code>{{date}}</code> in a template becomes today's date, such as <code>2027-01-05</code>, when you insert it."
---

A journal turns practice into skill you keep. Each lab, each report you read and each idea you try gets a short
note, and a few weeks later those notes show patterns you'd otherwise forget: the assumptions developers keep making,
and the tests that keep finding bugs. Plain Markdown files are enough, and any text editor opens them. A notes app
such as Obsidian reads the same files and can fill the templates in for you.

## Make the folders

1. Make a folder for the journal wherever you keep your work, for example `journal`.
2. Inside it, make these six folders:

   <!-- pic: folders -->

## Write the templates

Each template is a Markdown file in **Templates**. The part between the `---` lines holds the note's details (in
Obsidian, its properties), and the rest is what you fill in. `{{date}}` is for Obsidian, which swaps in today's date;
in any other editor, type the date over it.

1. **lab note**, for every lab you solve. `solved` is `blind` or `with the solution`:

   ```markdown
   ---
   date: {{date}}
   lab:
   level:
   class:
   solved:
   minutes:
   ---

   ## What the developer assumed

   ## The request that broke it

   ## The one-line fix
   ```
2. **report note**, for every disclosed report you read. Put a short answer to question 1 in `feature` and to
   question 5 in `idea`. `severity` is the program's own rating:

   ```markdown
   ---
   date: {{date}}
   program:
   platform:
   class:
   feature:
   idea:
   severity:
   paid:
   link:
   ---

   1. What feature was it in?
   2. What did the developer assume?
   3. What was the exact request that broke the assumption?
   4. What could an attacker do with it (the impact), and does that fit its severity?
   5. Where else could the same idea work? Write it as a test idea.
   ```
3. **weekly log**, one per week. Change the blocks to your own week:

   ```markdown
   ---
   week:
   dates:
   hours:
   labs_blind:
   labs_with_solution:
   reports_read:
   ideas_tried:
   ---

   ## Hours per block

   | Block | Planned | Actual |
   | --- | --- | --- |
   | Learn | 2 | |
   | Redo | 0.75 | |
   | Read | 0.75 | |
   | Build | 2.5 | |
   | Notes | 0.75 | |

   ## Ideas tried

   | Idea | Where | What happened |
   | --- | --- | --- |

   ## Notes

   - What went wrong or took longer than planned:
   - Next week's labs:
   ```

## Start the two lists

1. In **Reports**, make a note called `reports log` with this table. Every report note gets one row:

   ```markdown
   | Date | Program | Class | Feature | One-line idea | Severity |
   | --- | --- | --- | --- | --- | --- |
   ```
2. In **Classes**, make a note for the class you study first, such as `access control`, with just a heading. You
   write its checklist once you've done its labs:

   ```markdown
   ## 5-item checklist
   ```

## Use the templates in Obsidian

Skip this part if you use another editor: copy a template file into the right folder and rename the copy instead.

1. Open the journal as a vault. When Obsidian first starts, click **Open** next to **Open folder as vault** and pick
   the journal folder. If Obsidian already has a vault open, select the vault profile at the bottom of the left
   sidebar, choose **Manage Vaults...**, and do the same.
2. Open **Settings** (the gear icon, bottom left), go to **Core plugins** and switch on **Templates**.
3. Under **Core plugins > Templates**, set **Template folder location** to `Templates`:

   <!-- pic: obsidian -->
4. To start a note, create it in the right folder, open the command palette and run **Templates: Insert template**,
   then pick the template.

## A week in the journal

<!-- pic: week -->

Keep each note short: three lines that are right beat a page you'll never reread.

> [!WARNING]
> A journal about real programs holds things that must stay private: findings that aren't disclosed yet, anything
> about a private program, real users' data, and live tokens or passwords. Keep those notes out of anything you share
> or publish, and follow [the lab rules](/en/lab/rules/) for what you test in the first place.

## If something goes wrong

- **`{{date}}` stays as it is.** The note was typed or pasted instead of made with **Templates: Insert template**, or
  the **Templates** core plugin is off.
- **Templates: Insert template shows no templates.** **Template folder location** doesn't match the folder's name.
  Check its spelling, including capital letters.
