<!-- ===============================================================
@file: README.md
@filepath: dashboard_engine/_framework/_templates/user-guide/README.md
@version: 3.3.0
@updated: 2026-11-29 07:33:31 PM CST
@author: Greg Paskal & Claude
@company: MissionWares®

@description:
The User Guide page type (key user-guide): what it is for, the two founding
questions, the files and who owns each, how the data is built from
CAPABILITIES.md and the labels it reads, how CAPABILITIES.md is kept organized,
the page (Home, Contents, the results, one capability at a time, the right
column, the columns you resize), Ask the User Guide in
the search field, how it is seen working, and how the type changes. The
machine-readable form is template.yaml beside it.

@tags: template, page-type, user-guide, capabilities, contents, ask

@changeLog:
Date        Author         Version        Description
----------  -------------  -------------  --------------------------
2026-11-13  Greg & Claude  1.0.0–2.0.0    [folded 2026-11-29] The Guide page type, harvested from Project-AI-Local's Guide (Greg: "what if I am away from it for a while and forget I have this capability"), named User Guide, renamed user-guide
2026-11-29  Greg & Claude  3.0.0          UserGuide3 (Greg: every project follows the docs-with-contents layout; built and tuned in Project-mAi-Methodology, then founded for all): THE PAGE, THE COLUMNS and the new labels; Ask in the search field; FOUNDING AGAIN for pages founded before 3.1.1; type 3.1.1
2026-11-29  Greg & Claude  3.1.0          Search marks and the versions line (asked by Project-Electron-NetServant-Forge chat 12 for Greg): THE PAGE names both; How it is seen working reads the foot first and says what the meta tag names; Changing the type says the starting page keeps its own version; type 3.2.0
2026-11-29  Greg & Claude  3.2.0          The front door and real search results (Greg: get it right; drop the / helper; no model menu in the search; CAPABILITIES.md is always open to reorganizing, its Contents in logical, numerical order): ORGANIZING CAPABILITIES.MD (no numbers to keep: the export numbers the capabilities and keeps the file's Contents list; Greg: let the rendering do the numbering); THE PAGE names Home, the results and the model menu in the answer box; export 4.0.0, data schema 1.2.0; type 3.3.0
2026-11-29  Greg & Claude  3.3.0          Two columns and the pager in one row (Greg: give the right column's room to the content; < Prev and Next > at the ends, the titles small beside them): THE PAGE, The columns and the Before field follow; type 3.4.0
=============================================================== -->

# README.md

## What it is for

**The User Guide** is a searchable, AI integrated user guide to a project's tools and processes (Greg, 2026-11-13). Away from a project for a while, you come to the User Guide to learn how to use it again, and you can ask it questions about the project as well. Its type key is `user-guide`, its page `user-guide.html` and its data folder `user-guide/`.

Every mAi project already answers "what can this do, and how do I start it?" in `_docs/_capabilities/CAPABILITIES.md` (Core_06). The User Guide reads that page as documentation: a Contents rail of every capability by group, one capability at a time with its status, its steps and what comes before and next, and one field that searches the guide or asks a model on this Mac about it.

One User Guide per project: the page is `user-guide.html`.

## Before founding: two questions

Both have a default, so "use the defaults" is a full answer. The answers go into `user-guide/user-guide-config.js`.

1. **Who is the User Guide for?** One sentence that finishes "You are the User Guide for ...". Default: this project, a searchable guide to using its tools and processes, for the reader coming back after time away or with a question about the project.
2. **Groups, or one list?** Groups are the Contents headings, a name and a one-line blurb each; a capability joins one with a `**Guide group:** Name` bullet in `CAPABILITIES.md`. With no groups the Contents is one list.

## The files

| Here | In a project | Role | Who changes it |
|---|---|---|---|
| `user-guide.js` | `_framework/_templates/user-guide/user-guide.js` | stamped | Only this master. Draws the page, the columns and Ask the User Guide |
| `user-guide.css` | `_framework/_templates/user-guide/user-guide.css` | stamped | Only this master. The type's one stylesheet |
| `user-guide-export.js` | `_framework/_templates/user-guide/user-guide-export.js` | stamped | Only this master. Builds the data from `CAPABILITIES.md` |
| `user-guide.html` | `user-guide.html` | founded | The project, from birth |
| `example/user-guide-config.js` | `user-guide/user-guide-config.js` | founded | The project: who it is for, groups, starters, models |
| (built) | `user-guide/user-guide-data.js` | built | Never by hand: `user-guide-export.js` writes it |

The type uses the **Ask part** (`_framework/_parts/ask/`, stamped with the engine).

## Building the data

`user-guide-export.js` reads three inputs, laid out as in the project, and writes `_docs/_dashboard/user-guide/user-guide-data.js`:

- `_docs/_capabilities/CAPABILITIES.md`, the one source;
- `_docs/_dashboard/user-guide/user-guide-config.js`, the page's settings;
- `_docs/_dashboard/_data/site-data.js`, the courier's page manifest (only pages listed there become links).

A chat does it over the wire: read the three files and the project's own stamped `user-guide-export.js` into a folder with the same layout, run `node user-guide-export.js <that folder>`, then land `user-guide/user-guide-data.js` (an add at founding, an update after). When CAPABILITIES.md has a Contents list (below) that no longer matches, run `node user-guide-export.js <that folder> --contents` first: it writes the list into CAPABILITIES.md, the one time the export writes there; land CAPABILITIES.md with the data. Say **update the user guide** whenever `CAPABILITIES.md` changes; the page names the source version beside the search field and its sha256 at the foot, so a stale User Guide is visible.

**What the export reads in CAPABILITIES.md.** A capability is a `### Title` heading under the capabilities heading (`## THE CAPABILITIES`), with no number. A numbered `## 7. Title` or `### 7. Title` from an older file still reads, with a note to drop the numbers. The export numbers the capabilities itself and gives each the anchor GitHub gives its heading (`### Arrange the PAGES menu` is `#arrange-the-pages-menu`); the User Guide's address for it is `#cap-arrange-the-pages-menu`. Every title must be its own. Under each heading, bullets of the form `- **Label:** text`; a line that is not a bullet belongs to the bullet above, and an indented `1.` or `-` line under a bullet is a sub-bullet. These labels mean something; every other label shows under Details:

| Label | Becomes |
|---|---|
| `You use it to` | The sentence under the title ("You use it to ...") |
| `What it does` | That sentence when there is no `You use it to`, labelled so |
| `Guide group` or `User Guide group` | The Contents group it sits under |
| `Words that start it` or `Start it` | Quoted words and short backticked words become **Ask Claude** chips; backticked Terminal commands (node, npm, java, mvn, swift, git, pio and the rest) become **Or run** chips |
| `Status` | `proven`, `recorded` or `gaps`: the badge, the Contents dot and How sure we are. Absent: gaps when there is a `Not confirmed` line, proven when there is a `Proven` line alone, no badge otherwise |
| `Proven` | How sure we are: what was run and seen, and when |
| `Not confirmed` | How sure we are: what is still open |
| `Before` | The capabilities to do first, by title or as a link to the heading (`[Arrange the PAGES menu](#arrange-the-pages-menu)`), several split by semicolons: the Before you start box, and < Prev at the foot |
| `Steps` | Its numbered sub-bullets, drawn as numbered steps; a `**word**` inside a step is drawn as a key, for button names |
| `Known issue` | The amber callout |
| `Next` | One capability, by title or link: Next at the foot (else the one below in the Contents) |

A heading whose name contains "Rules" gives the rules, one containing "Open threads" the threads. Any other heading must hold no bullets of its own, or the export fails: the User Guide never loses a line silently. The export also fails on an unknown Status, a Before or Next that names no capability, a link to an anchor that is no heading, two capabilities with one title, a capability linking to itself, Steps with no sub-bullets, and an em dash. The changelog rows become What's new.

**Strict.** With `"strict": true` in `user-guide-config.js`, every capability must carry `You use it to` and a known `Guide group`, and a Contents list in CAPABILITIES.md must be current, or the export fails and writes nothing. A new project starts lenient and the export notes what is missing.

## Organizing CAPABILITIES.md

`CAPABILITIES.md` is the User Guide's one source, so it is kept as well organized as the guide should read (Greg, 2026-11-29). It is always open to reorganizing: groups can be added, renamed or reordered in the config, and capabilities moved, merged or split whenever that makes the guide clearer. It holds no numbers to keep (Greg: let the rendering do the numbering), so reorganizing is moving sections.

- **Reading order.** The User Guide numbers the capabilities 1, 2, 3 group by group, in the config's group order, and in file order inside each group. Keep each group's capabilities together in the file, in the order a reader needs them.
- **Names, not numbers.** A heading is the capability's title. `Before` and `Next` name a capability by title, best as a link to its heading so it is clickable on GitHub. Renaming a capability means changing the links that name it; the export fails and names any it cannot find.
- **The Contents list.** Put `<!-- contents:begin -->` and `<!-- contents:end -->` under the capabilities heading, and `--contents` writes between them a numbered list of links to every capability under its group, so the file itself has linkable contents. The export checks the list every time and says when it is stale.
- **One thing each.** A capability is one thing a reader does, named for it ("Arrange the PAGES menu"), with one `You use it to` sentence. Two things in one entry become two entries.
- **Before and Next** describe a real order of work. Leave Next out where the next one in the Contents is the natural next step; the page never shows < Prev and Next > pointing at the same capability.

## The page

- **The top:** the project's User Guide name and count, and one field (**Search, or ask a question**) with the Ask button. Nothing else sits in the field: no key hint, no model menu, no source line. The `/` key still focuses it.
- **Home:** the front door, and what opens with no address. A welcome built from the config's `about`, **Start here** (the first capability in the Contents), every group as a card listing its capabilities with their status, and **Ask a question** with the starter questions and the model menu. Its foot counts the capabilities by status and says how to find your way. `#home`, the crumb's Home and the Contents' Home open it.
- **Contents:** Home, then every capability, numbered, under its group, in the config's group order; the open one marked; a status dot on each; the status legend below.
- **Search:** typing shows the results in the middle column, best first: each capability holding every word, with its group, status and the line that matched. The small words a question is made of (how, do, I, the and the like) are not searched for, so a question finds what its words find. The words (two letters or more) are highlighted in the results, the Contents titles and an opened capability; a match inside the folded Details opens it. Up and Down move through the results (Down from the field enters them), Enter opens the best match, Escape clears the field and goes back to where the reader was.
- **The content column:** the answer box when there is an answer, then Home, the results, or one capability: the crumb (Home, its group, its number), title, status badge, How sure we are right under it (one plain line, such as "Run and seen working on Nov 29, 2026.", with the Proven record folded under **What was checked**; Not confirmed is never folded), You use it to, Before you start, Steps, Known issue, Details (folded), one light row of Ask Claude (the words to say, click to copy), Or run (the commands, click to copy) and the pages to open, and the pager at the foot: < Prev and Next > at the two ends of one row, each with the capability's title beside it in small type that wraps, never both pointing at the same capability. `#cap-<anchor>` opens a capability (`#cap-arrange-the-pages-menu`), so a link survives reordering; the older `#cap-7` still opens the 7th.
- **No right column** (3.4.0, Greg: give its room to the content): a page founded with one keeps the element in its frame, emptied and hidden, so nothing needs founding again. On this page is gone.
- **The foot:** What's new (marked since this browser last opened the page), the rules, the open threads, and in small print what the page was built from: `User Guide <code version> · engine <version>`, then `page <version>` when the page was founded from an older starting page, then `CAPABILITIES.md <version> · sha256 <12> · data <schema>`.
- **Sizes:** on the dashboard's scale (body text 13px, like the engine's), so the page zoom treats it like every other page.

## The columns

One grip sits between the Contents and the content. Drag it, or focus it and use the arrow keys (Shift for bigger steps); a double-click or Home puts it back. The Contents runs 190 to 460px (default 280), and the content takes the rest, always at least 380px. The width is kept in this browser per project (`<routing key>.user-guide.columns.v1`) and come back on the next visit; a narrower window fits them for the moment without overwriting them. Below 760px everything is one column and the grip hides. On this page alone the stylesheet lifts the engine's 1080px width cap (`main:has(#user-guide)`), so the content has room.

## Ask the User Guide

Ask shares the search field. Typing filters the Contents. The Ask button and Cmd+Enter always ask; Enter asks when the text reads as a question (it ends in `?` or starts with how, what, why, where, when, which, who, can, do, does, is, should and the like) and otherwise opens the best match. While an answer comes, Ask turns to Stop, and Esc stops it.

The answer opens at the top of the middle column: **Answer from** each capability it cited, with its status; citations in the text open their capability; sentences the guide does not support are marked **Beyond the User Guide**; a note names the model and says it answered on this Mac from this guide only and is not vetted; follow-up questions as chips (each asked with the last answers as history); the x closes it. The model menu sits in the answer box and on Home, where the model's work is seen, never in the search field: it lists the models on this Mac, the preferred one first, remembered in this browser. The starter questions show under the empty field while it is in use, and on Home.

The model reads everything the page shows: Steps, Before, Next, status, Proven, Not confirmed and Known issue are handed to the Ask part as fields, so the shared part is unchanged. It works on the served page only (the Ask part's README says why); from disk, Ask stays off and a line under the field says so, and everything else works.

## How it is seen working

The foot's small print names the versions in force, with no console needed. In the browser console as well: `DASH_ENGINE_VERSION` names the engine, `UG_TEMPLATE_VERSION` names this type's stamped code, `AskLink.version` and `AskPrompt.version` name the Ask part, and the page's `mai-page-template-version` meta tag names the starting page it was founded from (3.1.1 or 3.3.0; the code may be newer within the same major, and a founded page never needs founding again for that: a page founded from 3.1.1 runs 3.4.0 as it is, the code taking out the / hint, the source line and the model menu it no longer uses, and hiding its right column). `UserGuide.columns()` shows the column widths in force. With the data missing, the page says so and names **update the user guide**.

## Founding again (pages founded before 3.1.1)

A page founded from 2.0.0 keeps drawing with the stamped 3.x code only after it is founded again: the 2.0.0 page holds the old frame. On Greg's word, in each project: read `CAPABILITIES.md`, `user-guide/user-guide-config.js` and `_data/site-data.js`; replace `user-guide.html` with this starting page (tokens swapped, the project's `mai-founded` kept), keep the project's own config, then **update the user guide** with the stamped export. A project whose `CAPABILITIES.md` has no groups or steps still works; adding them is what makes the Contents and the steps worth reading.

## Changing the type

Change the stamped files here only. Bump `templateVersion` in `template.yaml` with the files, and keep `VERSION` in `user-guide.js` equal to its `@version` and to `templateVersion`. `user-guide.html` keeps its own version and meta tag, changed only when the starting page itself changes; a change there that founded pages need is a new major, with Founding again. The data schema is additive: fields are only ever added. A changed `user-guide-export.js` reaches every project at its next Launch; each project's data is rebuilt the next time someone says **update the user guide**.

---

*README.md v3.3.0*