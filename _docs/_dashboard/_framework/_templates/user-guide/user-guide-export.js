// ===============================================================
// @file: user-guide-export.js
// @filepath: dashboard_engine/_framework/_templates/user-guide/user-guide-export.js
// @version: 4.0.0
// @updated: 2026-11-29 06:12:16 PM CST
// @author: Greg Paskal & Claude
// @company: MissionWares®
// @description: Builds a project's User Guide from its one source, _docs/_capabilities/CAPABILITIES.md (Core_06): reads every
//   capability (a "### Title" heading under the capabilities heading, no number; a numbered "## 7. Title" or "### 7. Title" from
//   an older file still reads), the bold-labelled bullets under it, the rules, the open threads, the As of line and the
//   changelog, checks them, numbers the capabilities 1, 2, 3 in reading order (group by group, in file order), gives each
//   its heading's anchor as GitHub writes it, resolves Before and Next by title or link, and writes _docs/_dashboard/user-guide/user-guide-data.js
//   (window.DASH_USER_GUIDE), the file:// safe wrapper the User Guide page loads. Who the User Guide is for, its groups, its starter
//   questions and how strict to be come from the page's own user-guide/user-guide-config.js; which pages exist comes from
//   _docs/_dashboard/_data/site-data.js when it is there. The wrapper carries the source's version and sha256, so a stale
//   User Guide is visible. Node stdlib only; fails loudly (exit 1) and writes nothing on any failed check. A STAMPED file: a
//   chat runs it from the project's _framework/_templates/user-guide/ copy (read over the wire) against a folder holding the
//   three inputs, then lands the data file.
//   It also keeps CAPABILITIES.md's own Contents list, between <!-- contents:begin --> and <!-- contents:end -->: it checks
//   the list matches the capabilities, and with --contents writes the list into CAPABILITIES.md (the one time it writes there).
//   Usage: node user-guide-export.js [project root] [--contents]
// @tags: guide, capabilities, export, validation, dashboard, page-type
// @changeLog:
// Date        Author         Version        Description
// ----------  -------------  -------------  --------------------------
// 2026-11-04  Greg & Claude  1.0.0          First (Project-AI-Local _tools/): sections, fields, say-this phrases, commands, pages, rules, threads, changes
// 2026-11-04  Greg & Claude  1.0.1          Independent review: an unknown ## heading fails; wrapped and indented lines stay with their bullet; "run x.js" is a phrase to say; quoted phrases keep their backticked words
// 2026-11-13  Greg & Claude  1.1.0          The Guide page type (Greg: Guide first): groups, who it is for, starters and strictness from guide/guide-config.js; capabilities under ## or ### numbered headings; both label styles (Start it or Words that start it, Watch it or Where to watch it, Files or Files involved); a missing You use it to falls back to What it does (labelled so on the card, and not repeated under Details), and a missing or unknown group to More, unless strict; pages from _data/site-data.js; more Terminal commands recognized
// 2026-11-13  Greg & Claude  2.0.0          Renamed from the guide type to user-guide (Greg: get everything changed over to user guide): the type key, folder, file names, page file user-guide.html, data folder user-guide/, globals DASH_USER_GUIDE and UG_TEMPLATE_VERSION, the ug- class prefix, storage keys and the update the user guide trigger
// 2026-11-29  Greg & Claude  3.0.0          UserGuide3 - Phase 1 (Greg: every project follows the docs-with-contents layout; asked by Project-Electron-NetServant-Forge chat 12): data schema 1.1.0, additive; four optional labels, hidden when absent: Status (proven, recorded or gaps), Before (capability numbers), Steps (numbered sub-bullets, kept as a list), Next (a capability number); Proven, Not confirmed and Known issue lifted out of Details for the page's own boxes; Status worked out from Proven and Not confirmed when the label is absent; Before and Next must name capabilities that exist; pio joins the Terminal commands
// 2026-11-29  Greg & Claude  3.0.1          Harvested into the engine home with the user-guide type 3.1.1; no behavior changes
// 2026-11-29  Greg & Claude  3.1.0          Reading order (Greg: CAPABILITIES.md is always open to reorganizing; the Contents reads in logical, numerical order): the capabilities, taken group by group as the Contents shows them, must be numbered 1, 2, 3 and on; strict fails otherwise and names the order to renumber to, lenient warns
// 2026-11-29  Greg & Claude  4.0.0          No numbers in CAPABILITIES.md (Greg: let the rendering do the numbering, no hard-coded reference numbers, linkable contents that take you to a section): a capability is a "### Title" under the capabilities heading; the export numbers them in reading order and gives each its anchor (slug, data schema 1.2.0, additive); Before and Next name a capability by title or by a link to its heading (several in Before split by semicolons), numbers still read in an older numbered file; the Contents list between the contents markers is checked, and --contents writes it; a numbered file gets a NOTE to drop its numbers
// ===============================================================
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const args = process.argv.slice(2);
const WRITE_CONTENTS = args.indexOf('--contents') !== -1;
const root = args.filter((a) => !/^--/.test(a))[0] || process.cwd();
const SRC = path.join(root, '_docs/_capabilities/CAPABILITIES.md');
const CONFIG = path.join(root, '_docs/_dashboard/user-guide/user-guide-config.js');
const SITE = path.join(root, '_docs/_dashboard/_data/site-data.js');
const DEST = path.join(root, '_docs/_dashboard/user-guide/user-guide-data.js');
const fail = (m) => { console.error('FAIL: ' + m); process.exit(1); };
const warns = [];
const STATUSES = ['proven', 'recorded', 'gaps'];
const OTHER = { id: 'other', name: 'More', blurb: 'Everything else this project can do.' };
// A backticked word that starts with one of these is a Terminal command; anything else short and plain is said to Claude
const COMMANDS = /^(node|npm|npx|java|javac|mvn|swift|xcodebuild|bash|sh|zsh|ollama|pio |open |curl|git |cd |ls |cat |grep |\.\/|\/|WIRE_[A-Z_]+=)/;

// ── THE PAGE'S OWN SETTINGS (founded with the page, the project's to edit) ──
let cfg = {};
// The file is a header, then window.DASH_USER_GUIDE_CONFIG = { plain JSON }; read as data, never run
if (fs.existsSync(CONFIG)) { const txt = fs.readFileSync(CONFIG, 'utf8'); const m = txt.match(/window\.DASH_USER_GUIDE_CONFIG\s*=\s*([\s\S]*?);?\s*$/); if (!m) { fail('user-guide/user-guide-config.js has no window.DASH_USER_GUIDE_CONFIG = { ... }'); } try { cfg = JSON.parse(m[1]); } catch (e) { fail('user-guide/user-guide-config.js: the value after the equals sign is not plain JSON: ' + e.message); } }
const GROUPS = Array.isArray(cfg.groups) ? cfg.groups.slice() : [];
GROUPS.forEach((g, i) => { if (!g || !g.id || !g.name) { fail('user-guide-config.js group ' + (i + 1) + ' needs an id and a name'); } });
const strict = cfg.strict === true;

// ── THE SOURCE ──
if (!fs.existsSync(SRC)) fail('CAPABILITIES.md not found at ' + SRC);
const raw = fs.readFileSync(SRC, 'utf8');
const sha = crypto.createHash('sha256').update(raw).digest('hex');
const version = ((raw.match(/^@version:\s*(\S+)/m) || [])[1]) || fail('no @version in the header');

// The changelog: one row per version, newest last in the file, newest first in the User Guide
const changes = [];
raw.split('\n').forEach((l) => { const m = l.match(/^(\d{4}-\d{2}-\d{2})\s{2,}\S.*?\s{2,}(\d+\.\d+\.\d+)\s{2,}(.+)$/); if (m) { changes.push({ date: m[1], version: m[2], text: m[3].trim() }); } });
changes.reverse();

const body = raw.replace(/^<!--[\s\S]*?-->\s*/, '');
const asOf = ((body.match(/\*\*As of:\*\*\s*([^\n]+)/) || [])[1]) || '';

// ── PAGES: the courier's manifest names the pages that exist; a page mentioned anywhere else is plain text ──
const PAGES = {};
if (fs.existsSync(SITE)) {
  try { const site = JSON.parse(fs.readFileSync(SITE, 'utf8').replace(/^[\s\S]*?=\s*/, '').replace(/;\s*$/, '')); (site.pages || []).forEach((p) => { if (p && /^[a-z0-9-]+\.html$/i.test(p.href)) { PAGES[p.href] = p.label || p.href; } }); } catch (e) { warns.push('_data/site-data.js could not be read (' + e.message + '); pages stay plain text'); }
} else { warns.push('no _data/site-data.js beside the dashboard; pages stay plain text'); }

// A reference list: numbers alone ("1 and 2") in an older file; otherwise titles or [Title](#anchor) links, split by semicolons
function refs(text) {
  const t = String(text).trim().replace(/[.]$/, '');
  if (/^[\d\s,and]+$/.test(t)) { return (t.match(/\d+/g) || []).map((n) => ({ num: Number(n) })); }
  return t.split(/\s*;\s*/).filter(Boolean).map((x) => { const link = x.match(/^\[([^\]]+)\]\(#([^)]+)\)$/); return link ? { title: link[1].trim(), slug: link[2].trim() } : { title: x.replace(/`/g, '').trim() }; });
}

// ── SPLIT INTO HEADED BLOCKS (## or ###), each with its bullets ──
const blocks = body.split(/\n(?=#{2,3} )/).filter((b) => /^#{2,3} /.test(b));
const sections = [];
// A heading's anchor as GitHub writes it: lower case, punctuation and symbols dropped, each space a hyphen
const slugOf = (t) => String(t).trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
let parent = '';
let numbered = 0;
let rules = [];
let threads = [];
blocks.forEach((b) => {
  const level = b.match(/^(#{2,3}) /)[1].length;
  const head = b.split('\n')[0].replace(/^#{2,3}\s+/, '').trim();
  if (level === 2) { parent = head; }
  const bullets = [];
  const subs = [];
  // A line that is not a new bullet belongs to the bullet above it (wrapped text, or an indented sub-bullet); a blank line ends it
  let open = false;
  b.split('\n').slice(1).forEach((l) => { if (/^- /.test(l)) { bullets.push(l.slice(2).trim()); subs.push([]); open = true; } else if (!l.trim() || /^---/.test(l)) { open = false; } else if (open) { const sub = l.match(/^\s+(?:-|\d+\.)\s+(.*)$/); if (sub) { subs[subs.length - 1].push(sub[1].trim()); } else if (subs[subs.length - 1].length) { const last = subs[subs.length - 1]; last[last.length - 1] += ' ' + l.trim(); } bullets[bullets.length - 1] += (/^\s+- /.test(l) ? ' · ' + l.trim().slice(2) : ' ' + l.trim()); } });
  // A capability: a ### heading under the capabilities heading, or (an older file) any numbered heading
  const num = head.match(/^(\d+)\.\s+(.+)$/);
  const isCap = !!num || (level === 3 && /capabilities/i.test(parent));
  if (!isCap) {
    if (/rules/i.test(head)) { rules = rules.concat(bullets); return; }
    if (/open threads/i.test(head)) { threads = threads.concat(bullets); return; }
    // A heading that only holds capabilities below it (THE CAPABILITIES) carries no bullets of its own
    if (bullets.length) { fail('heading "' + head + '" holds bullets but is neither a capability (a "### Title" under the capabilities heading), the rules nor the open threads; the User Guide would lose them'); }
    return;
  }
  if (num) { numbered++; }
  const fields = [];
  const title = num ? num[2].trim() : head;
  // n is given in reading order once the groups are known; the file's own number, if any, only resolves an older file's Before and Next
  const sec = { n: 0, fileN: num ? Number(num[1]) : null, slug: slugOf(title), id: '', title: title, use: null, beforeRefs: [], nextRef: null, group: null, say: [], run: [], pages: [], fields: fields, status: null, before: [], steps: [], next: null, proven: null, notConfirmed: null, issue: null };
  let does = null;
  bullets.forEach((x, bi) => {
    const m = x.match(/^\*\*([^*]+?):\*\*\s*(.*)$/);
    if (!m) { fields.push({ label: '', text: x }); return; }
    const label = m[1].trim();
    const text = m[2].trim();
    if (/^You use it to$/i.test(label)) { sec.use = text; return; }
    if (/^(User )?Guide group$/i.test(label)) { sec.group = text; return; }
    if (/^Status$/i.test(label)) { const st = text.toLowerCase().replace(/[.\s]+$/, ''); if (STATUSES.indexOf(st) === -1) { fail('"' + sec.title + '": Status is "' + text + '"; it must be one of ' + STATUSES.join(', ')); } sec.status = st; return; }
    // Before and Next name capabilities by title, by a link to the heading, or (an older file) by number; resolved below
    if (/^Before$/i.test(label)) { sec.beforeRefs = refs(text); if (!sec.beforeRefs.length) { fail('"' + sec.title + '": Before names no capability'); } return; }
    if (/^Next$/i.test(label)) { const nx = refs(text); if (nx.length !== 1) { fail('"' + sec.title + '": Next must name one capability, found "' + text + '"'); } sec.nextRef = nx[0]; return; }
    if (/^Steps$/i.test(label)) { sec.steps = subs[bi].length ? subs[bi].slice() : (text ? [text] : []); if (!sec.steps.length) { fail('"' + sec.title + '": Steps has no numbered sub-bullets'); } return; }
    if (/^Proven$/i.test(label)) { sec.proven = text; return; }
    if (/^Not confirmed$/i.test(label)) { sec.notConfirmed = text; return; }
    if (/^Known issue$/i.test(label)) { sec.issue = text; return; }
    if (/^What it does$/i.test(label)) { does = text; }
    fields.push({ label: label, text: text });
    if (/^(Words that start it|Start it|How to start it)$/i.test(label)) {
      // Quoted words are said to Claude; backticked words are said to Claude too unless they are a Terminal command
      (text.match(/"([^"]{3,120})"/g) || []).forEach((q) => sec.say.push(q.slice(1, -1).replace(/`/g, '')));
      (text.match(/`([^`]{2,160})`/g) || []).forEach((c) => { const w = c.slice(1, -1); if (COMMANDS.test(w) && w !== 'open dashboard') { sec.run.push(w); } else if (/^run \S+\.(js|sh)$/.test(w) || (!/[<>_\/.]/.test(w) && !/^[-@]/.test(w))) { sec.say.push(w); } });
    }
  });
  (b.match(/\b([a-z0-9-]+\.html)\b/g) || []).forEach((h) => { if (PAGES[h] && sec.pages.indexOf(h) === -1) { sec.pages.push(h); } });
  if (!sec.use && does && !strict) { sec.use = does; sec.useLabel = 'What it does'; sec.fields = fields.filter((f) => !/^What it does$/i.test(f.label)); warns.push('"' + sec.title + '" has no "You use it to"; What it does stands in'); }
  if (!sec.status) { sec.status = sec.notConfirmed ? 'gaps' : (sec.proven ? 'proven' : null); }
  sections.push(sec);
});

// ── CHECKS: every capability reaches the User Guide with a sentence and a group ──
if (!sections.length) fail('no capabilities found (a "### Title" heading under the capabilities heading)');
const seen = new Set();
let usedOther = false;
sections.forEach((s) => {
  if (seen.has(s.slug)) fail('two capabilities share the title "' + s.title + '"; every title must be its own, since links and Before and Next name it');
  seen.add(s.slug);
  if (!s.use) fail('"' + s.title + '" has no "You use it to" bullet' + (strict ? ' (strict)' : ' and no "What it does" to stand in'));
  if (strict && (!/^[a-z]/.test(s.use) || s.use.length > 220)) fail('"' + s.title + '": "You use it to" should be one plain sentence starting in lower case (it follows the words "You use it to")');
  const g = GROUPS.filter((x) => x.name.toLowerCase() === String(s.group || '').toLowerCase() || x.id === String(s.group || '').toLowerCase())[0];
  if (!g) {
    if (strict) fail('"' + s.title + '" has Guide group "' + (s.group || '') + '"; known groups: ' + GROUPS.map((x) => x.name).join(', '));
    if (GROUPS.length) { warns.push('"' + s.title + '" has ' + (s.group ? 'an unknown Guide group "' + s.group + '"' : 'no Guide group') + '; it shows under More'); }
    s.group = OTHER.id;
    usedOther = true;
    return;
  }
  s.group = g.id;
});
if (usedOther) { GROUPS.push(GROUPS.length ? OTHER : { id: OTHER.id, name: 'Capabilities', blurb: 'What this project can do, and how to start each thing.' }); }
// READING ORDER: the export numbers the capabilities itself, group by group in the config's order and in file order inside
// each group, so the Contents always counts 1, 2, 3 down the page and CAPABILITIES.md never carries a number to keep
const reading = GROUPS.map((g) => sections.filter((s) => s.group === g.id)).reduce((a, b) => a.concat(b), []);
reading.forEach((s, i) => { s.n = i + 1; s.id = 'cap-' + s.slug; });
sections.sort((a, b) => a.n - b.n);
if (numbered) { warns.push(numbered + ' capability heading(s) carry a number; the User Guide numbers them itself, so drop the numbers and name Before and Next by title'); }
const byTitle = {};
const bySlug = {};
const byFileN = {};
sections.forEach((s) => { byTitle[s.title.toLowerCase()] = s; bySlug[s.slug] = s; if (s.fileN !== null) { byFileN[s.fileN] = s; } });
const resolve = (s, r) => { const t = r.num !== undefined ? byFileN[r.num] : (bySlug[r.slug] || byTitle[String(r.title).toLowerCase()] || bySlug[slugOf(r.title)]); if (!t) { fail('"' + s.title + '" names "' + (r.num !== undefined ? r.num : (r.slug ? '#' + r.slug : r.title)) + '" in Before or Next, which is no capability; titles: ' + sections.map((x) => x.title).join('; ')); } if (r.slug && t.slug !== r.slug) { fail('"' + s.title + '" links to #' + r.slug + ', which is no heading; the heading "' + t.title + '" is #' + t.slug); } if (t === s) { fail('"' + s.title + '" links to itself'); } return t.n; };
sections.forEach((s) => { s.before = s.beforeRefs.map((r) => resolve(s, r)); s.next = s.nextRef ? resolve(s, s.nextRef) : null; delete s.beforeRefs; delete s.nextRef; delete s.fileN; });

// THE CONTENTS LIST in CAPABILITIES.md: generated between its markers, one numbered link per capability under each group
const BEGIN = '<!-- contents:begin -->';
const END = '<!-- contents:end -->';
const listing = GROUPS.filter((g) => sections.some((x) => x.group === g.id)).map((g) => '**' + g.name + '**\n\n' + sections.filter((x) => x.group === g.id).map((x) => x.n + '. [' + x.title + '](#' + x.slug + ')').join('\n')).join('\n\n');
const at = raw.indexOf(BEGIN);
const to = raw.indexOf(END);
if (at !== -1 && to > at) {
  const want = BEGIN + '\n' + listing + '\n' + END;
  const have = raw.slice(at, to + END.length);
  if (have !== want) {
    if (WRITE_CONTENTS) { fs.writeFileSync(SRC, raw.slice(0, at) + want + raw.slice(to + END.length)); console.log('CONTENTS: written into CAPABILITIES.md; run the export again to build from the new bytes'); process.exit(0); }
    const say = 'the Contents list in CAPABILITIES.md does not match the capabilities; run the export with --contents to write it';
    if (strict) { fail(say); } warns.push(say);
  } else if (WRITE_CONTENTS) { console.log('CONTENTS: already current'); }
} else if (WRITE_CONTENTS) { fail('CAPABILITIES.md has no ' + BEGIN + ' and ' + END + ' markers to write the Contents list between'); }
const written = JSON.stringify([sections, rules, threads, changes]);
if (/\u2014/.test(written)) fail('an em dash in the User Guide text (Plain Voice): ' + written.match(/.{0,40}\u2014.{0,20}/)[0]);

const starters = Array.isArray(cfg.starters) && cfg.starters.length ? cfg.starters : ['What can I do here?', 'What changed lately?'];
const data = { schema: '1.2.0', source: '_docs/_capabilities/CAPABILITIES.md', version: version, sha256: sha, asOf: asOf, about: cfg.about || '', placeholder: cfg.placeholder || '', starters: starters, models: Array.isArray(cfg.models) ? cfg.models : [], pages: PAGES, groups: GROUPS, sections: sections, rules: rules, threads: threads, changes: changes };
fs.mkdirSync(path.dirname(DEST), { recursive: true });
fs.writeFileSync(DEST, '// @file: user-guide-data.js (GENERATED by user-guide-export.js from CAPABILITIES.md; never edit by hand)\n// @source: CAPABILITIES.md ' + version + ' sha256 ' + sha + '\nwindow.DASH_USER_GUIDE = ' + JSON.stringify(data) + ';\n');
warns.forEach((w) => console.log('NOTE: ' + w));
const per = GROUPS.map((g) => g.name + ' ' + sections.filter((s) => s.group === g.id).length).join(', ');
console.log('PASS: ' + sections.length + ' capabilities (' + per + ') · ' + sections.reduce((a, s) => a + s.say.length, 0) + ' phrases to say · ' + changes.length + ' changes · user-guide/user-guide-data.js written · CAPABILITIES.md ' + version + ' sha256 ' + sha.slice(0, 12));