// ===============================================================
// @file: user-guide.js
// @filepath: dashboard_engine/_framework/_templates/user-guide/user-guide.js
// @version: 3.4.0
// @updated: 2026-11-29 07:30:19 PM CST
// @author: Greg Paskal & Claude
// @company: MissionWares®
// @description: The User Guide page type's behavior, the docs-with-contents layout (UserGuide3; mocked up from
//   Project-Electron-NetServant-Forge's guide, Greg 2026-11-29). Draws window.DASH_USER_GUIDE, which user-guide-export.js builds
//   from the project's CAPABILITIES.md. The page opens on Home, the front door: a welcome, where to start, every group as a
//   card with its capabilities and their status, and the questions to ask. The Contents rail lists Home and every
//   capability, numbered, under its group, the open one marked, with a status legend; CAPABILITIES.md numbers its
//   capabilities in reading order, so the Contents counts 1, 2, 3 down the page. One capability at a time fills the main column (its group,
//   title, status badge, the You use it to line, Before you start, numbered Steps with button names drawn as keys, a Known
//   issue callout, Details, and the pager at the foot: < Prev and Next > at the two ends of one row, each with its title in small type that wraps, never both pointing at the same capability). Two columns, the Contents and the content: How sure we are reads as one plain
//   line under the status badge (the record folded under it), and Ask Claude, Or run (click to copy) and the pages to open sit
//   in one row above the pager; a page founded with a right column keeps it in its frame, hidden. Typing in the field shows the results in the main column, each with the line that
//   matched, and highlights the words there, in the Contents and in an opened capability; the arrow keys and Enter open a
//   result, Escape clears. The foot names what the page was built from. #home opens Home and #cap-<anchor> a capability (its heading's anchor in CAPABILITIES.md, as #cap-arrange-the-pages-menu; an older #cap-7 still opens the 7th).
//   What's new marks the changes since this browser last opened the page. Ask the User Guide shares the field: the Ask
//   button, Cmd+Enter, or Enter on a question sends it to a model on this Mac through the Ask part (AskLink, AskPrompt;
//   served page only), and the answer opens at the top of the middle column, naming the capabilities it used with their
//   status, with follow-up questions; the model that answers is chosen in the answer box, not in the search field.
//   Storage keys carry the project's routing key. A STAMPED file: copied into every project with the engine, changed only
//   at the engine home. It works on a page founded from 3.1.1: the parts of that frame it no longer uses (the / hint, the
//   source line, the model menu in the field) are taken out or moved as the page builds.
// @dependencies: _framework/dashboard.js (the shell); user-guide/user-guide-data.js (the data, loaded first); user-guide.css beside it;
//   _framework/_parts/ask/ask-link.js and ask-prompt.js (Ask the User Guide; the page works without them)
// @tags: dashboard, user-guide, capabilities, contents, search, page-type, userguide3
// @changeLog:
// Date        Author         Version        Description
// ----------  -------------  -------------  --------------------------
// 2026-11-04  Greg & Claude  1.0.0–2.0.0    [folded 2026-11-29] Project-AI-Local's Guide, then the user-guide type: groups and cards, say and run chips that copy, page links, details, search, What's new, Ask the User Guide
// 2026-11-29  Greg & Claude  3.0.0          UserGuide3 - Phase 2 (Greg: every project follows the docs-with-contents layout; the User Guide needs a contents list and great search): the Contents rail with its status legend, one capability at a time, the right column; search filters the Contents; Ask returns in Phase 3
// 2026-11-29  Greg & Claude  3.0.1          UserGuide3 - Phase 2 tune (Greg: follow the mockup in our dark theme; the three columns sizable and remembered): two grips resize the Contents and the right column by drag or arrow keys, double-click puts one back, and the widths are kept in this browser per project; Details folds; On this page is a list, Ask Claude and Or run are boxes; the source line sits beside the search; no nav or section elements, so the engine's tag styles stay out
// 2026-11-29  Greg & Claude  3.1.0          UserGuide3 - Phase 3 (Greg: one field; the model menu beside Ask; starter questions under the empty field): Ask the User Guide in the search field; Enter asks when the text reads as a question and opens the best match otherwise; the answer box at the top of the middle column names each capability it used with its status pill, says it came from a model on this Mac and this guide only, offers follow-ups, closes with x; Steps, Before, Next, status, Proven, Not confirmed and Known issue are handed to the model as fields, so the shared Ask part stays as it is; Escape stops an answer
// 2026-11-29  Greg & Claude  3.1.1          Harvested into the engine home as the user-guide type 3.1.1 (Greg: build it out here, tune it, then found it for all): the file moves from Project-mAi-Methodology's dashboard to _framework/_templates/user-guide/; no behavior changes
// 2026-11-29  Greg & Claude  3.2.0          Two small additions asked by Project-Electron-NetServant-Forge chat 12 for Greg: the foot names the versions in small print (User Guide, engine, the starting page when older, CAPABILITIES.md and its sha256, data), so no console is needed; search marks the matched words in the Contents titles and in the open capability (main and right columns), opens Details when a match is inside, and clears the marks with the field; a page founded from 3.1.1 works unchanged
// 2026-11-29  Greg & Claude  3.3.0          The front door and real search results (Greg: does this feel intuitive, would it make you say wow; apply what you think and get it right; drop the / helper; a model menu in the search is confusing): Home opens first; results with the matching line replace the Contents-only filter; Before this is dropped when it would point where Next points; How sure we are reads one plain line with the record folded; the Contents numbers stay and read in order once CAPABILITIES.md is numbered in reading order (Greg), while the pager and citations carry titles only; the / hint and the source line go; the model menu moves into the answer box; numbers come from the export in reading order (CAPABILITIES.md keeps none), and a capability's address is its heading's anchor (#cap-arrange-the-pages-menu), the older #cap-7 still opening the 7th
// 2026-11-29  Greg & Claude  3.4.0          Two columns (Greg: is anything in the right column helpful; give the room to the content, leaving the Contents and the content): On this page goes; How sure we are moves under the status badge as one line, the record folded under it, what is not confirmed never folded; Ask Claude, Or run and the pages to open move into one row above the pager; Home's status counts and tips, and the results tips, move into the content column; the right column and its grip stay in a founded frame, hidden, so no page needs founding again. With it, 3.3.1: the pager reads as one row (Greg: Before and Next don't look great; < Prev and Next > at the ends, the title not sitting above and below, wrapping, in a much smaller face): < Prev at the left end and Next > at the right, each a small button with the capability's title beside it, inward, in small type that wraps; the full title stays the link's tooltip
// ===============================================================
(function () {
  'use strict';
  var G = window.DASH_USER_GUIDE;
  // The page type announces itself, like the engine does: type UG_TEMPLATE_VERSION in the console. Must equal @version above.
  var VERSION = '3.4.0';
  window.UG_TEMPLATE_VERSION = VERSION;
  var P = window.DASH_PROJECT || 'dashboard';
  var KEYS = { seen: P + '.user-guide.seen.v1', cols: P + '.user-guide.columns.v1', model: P + '.user-guide.model.v1', glossaryModel: P + '.glossary.ask.model.v1' };
  // gemma3:27b answered all six probe questions right (Project-AI-Local, 2026-11-04); it reads the User Guide once, then answers in seconds
  var PREFERRED = (G && G.models && G.models.length ? G.models : ['gemma3:27b', 'llama3.1:8b']);
  var OPTIONS = { temperature: 0.2, num_ctx: 16384 };
  var STARTERS = (G && G.starters && G.starters.length ? G.starters : ['What can I do here?', 'What changed lately?']);
  // A question reads as one when it ends in a question mark or starts with a question word; anything else is a search
  var QUESTION = /\?\s*$|^(how|what|why|where|when|which|who|can|could|do|does|did|is|are|should|will|would)\b/i;
  // Column widths in px: the defaults, the narrowest and widest each grip allows, and the room the main column always keeps
  var COLS = { left: { def: 280, min: 190, max: 460 }, right: { def: 240, min: 180, max: 420 }, mainMin: 380 };
  var PAGES = (G && G.pages) || {};
  var STATUS = { proven: { name: 'Proven', note: 'run and seen' }, recorded: { name: 'Recorded', note: 'from an earlier session' }, gaps: { name: 'Gaps', note: 'not all of it confirmed' } };
  var own = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };

  function get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* not remembered; the page still works */ } }
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (text !== undefined) { e.textContent = text; } return e; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function cmp(a, b) { var x = String(a).split('.').map(Number); var y = String(b).split('.').map(Number); for (var i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) { return (x[i] || 0) - (y[i] || 0); } } return 0; }
  var byN = {};
  var order = [];
  var groupName = {};
  var current = null;

  // ── INLINE TEXT: `code`, **bold** (drawn as a key inside Steps), links, page names, and "(section N)" become live ──
  // A capability's address uses its heading's anchor, so a link survives reordering; data before schema 1.2.0 has the number
  function capHash(n) { return '#' + (byN[n] && byN[n].slug ? 'cap-' + byN[n].slug : 'cap-' + n); }
  function xref(n) { return byN[n] ? '<a class="ug-xref" href="' + capHash(n) + '" data-n="' + n + '">' + n + '</a>' : n; }
  function inline(text, keys) {
    return String(text).split('`').map(function (seg, i) {
      if (i % 2 === 1) { return own(PAGES, seg) ? '<a class="ug-code" href="' + esc(seg) + '">' + esc(seg) + '</a>' : '<code>' + esc(seg) + '</code>'; }
      var h = esc(seg).replace(/\*\*([^*]+)\*\*/g, keys ? '<span class="ug-key">$1</span>' : '<b>$1</b>');
      // Links stop before an escaped quote or bracket, so "http://x" never swallows its closing quote
      h = h.replace(/https?:\/\/(?:(?!&quot;|&gt;|&lt;)[^\s)<,])+/g, function (u) { var tail = /[.;:]$/.test(u) ? u.slice(-1) : ''; var url = tail ? u.slice(0, -1) : u; return '<a href="' + url + '" target="_blank" rel="noopener">' + url + '</a>' + tail; });
      // Only "(section 7)" or "(sections 7 and 10)" point at this page; "its section 10 rules" names another document
      h = h.replace(/\((sections? )([\d, and]+)\)/g, function (m, word, nums) { return '(' + word + nums.replace(/\d+/g, xref) + ')'; });
      return h;
    }).join('');
  }

  // ── COPY: the clipboard where allowed, then a hidden textarea, then the chip's own text selected for Cmd+C ──
  function copy(text, chip) {
    function done(ok) {
      chip.classList.remove('ug-copied', 'ug-nocopy');
      void chip.offsetWidth;
      chip.classList.add(ok ? 'ug-copied' : 'ug-nocopy');
      chip.setAttribute('data-tip', ok ? (/[<\[]/.test(text) ? 'Copied: fill in the <...> part' : 'Copied') : 'Selected: press Cmd+C');
      if (!ok) { var r = document.createRange(); r.selectNodeContents(chip); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); }
      chip.focus();
      setTimeout(function () { chip.classList.remove('ug-copied', 'ug-nocopy'); }, ok ? 1600 : 4000);
    }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallback(text)); }); } else { done(fallback(text)); }
  }
  function fallback(text) { var t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } t.remove(); return ok; }
  function chip(cls, text, title) { var b = el('button', cls, text); b.type = 'button'; b.title = title; b.addEventListener('click', function () { copy(text, b); }); return b; }

  function badge(st) { var b = el('span', 'ug-badge ug-st-' + st, STATUS[st].name); b.title = STATUS[st].note; return b; }
  // A link to a capability carries its title only; the number shows in the Contents and the crumb
  function capLink(n, cls) { var a = el('a', cls || 'ug-xref', byN[n].title); a.href = capHash(n); a.setAttribute('data-n', String(n)); return a; }

  // ── THE CONTENTS RAIL: Home, then every capability under its group; the status shown as a dot ──
  var items = [];
  var homeItem = null;
  function drawToc() {
    var toc = $('ug-toc');
    homeItem = el('a', 'ug-titem ug-thome');
    homeItem.href = '#home';
    homeItem.setAttribute('data-home', '1');
    homeItem.appendChild(el('span', 'ug-ttext', 'Home'));
    toc.appendChild(homeItem);
    G.groups.forEach(function (g) {
      var caps = G.sections.filter(function (c) { return c.group === g.id; }).sort(function (a, b) { return a.n - b.n; });
      if (!caps.length) { return; }
      var box = el('div', 'ug-tgroup');
      box.appendChild(el('div', 'ug-tgname', g.name));
      caps.forEach(function (c) {
        order.push(c.n);
        var a = el('a', 'ug-titem');
        a.href = capHash(c.n);
        a.setAttribute('data-n', String(c.n));
        a.appendChild(el('span', 'ug-tnum', String(c.n)));
        a.appendChild(el('span', 'ug-ttext', c.title));
        if (c.status) { var d = el('span', 'ug-dot ug-st-' + c.status); d.title = STATUS[c.status].name; a.appendChild(d); }
        a.ugText = searchText(c);
        a.ugHead = (c.title + ' ' + c.use).toLowerCase();
        items.push(a);
        box.appendChild(a);
      });
      box.ugItems = box.querySelectorAll('.ug-titem');
      toc.appendChild(box);
    });
    var used = G.sections.map(function (c) { return c.status; }).filter(Boolean);
    var lg = $('ug-legend');
    if (!used.length) { lg.hidden = true; return; }
    Object.keys(STATUS).forEach(function (k) { var row = el('div', 'ug-lrow'); row.appendChild(el('span', 'ug-dot ug-st-' + k)); row.appendChild(document.createTextNode(STATUS[k].name + ': ' + STATUS[k].note)); lg.appendChild(row); });
  }
  function searchText(c) { return ['cap ' + c.n, c.title, c.use, groupName[c.group] || '', c.steps.join(' '), c.say.join(' '), c.run.join(' '), c.proven || '', c.notConfirmed || '', c.issue || ''].concat(c.fields.map(function (f) { return f.label + ' ' + f.text; })).join(' ').toLowerCase(); }

  // ── ONE CAPABILITY: the main column and the right column ──
  function section(id, title) { var s = el('div', 'ug-part'); s.id = id; if (title) { s.appendChild(el('h3', 'ug-h', title)); } return s; }
  function show(n, how) {
    var c = byN[n];
    if (!c) { return; }
    current = c;
    view = 'cap';
    markCurrent(c.n);
    var main = $('ug-main');
    main.innerHTML = '';
    var parts = [];
    var crumb = el('div', 'ug-crumb');
    var home = el('a', 'ug-crumbhome', 'Home');
    home.href = '#home';
    home.setAttribute('data-home', '1');
    crumb.appendChild(home);
    crumb.appendChild(document.createTextNode('  ›  ' + (groupName[c.group] || 'Capabilities') + '  ›  Capability ' + c.n));
    main.appendChild(crumb);
    var h = el('h1', 'ug-title', c.title);
    h.id = capHash(c.n).slice(1);
    h.tabIndex = -1;
    main.appendChild(h);
    if (c.status) { var bs = el('div', 'ug-badges'); bs.appendChild(badge(c.status)); main.appendChild(bs); }
    var use = el('p', 'ug-use');
    use.innerHTML = c.useLabel ? '<span class="ug-lbl">' + esc(c.useLabel) + '</span> ' + inline(c.use) : 'You use it to ' + inline(c.use);
    main.appendChild(use);
    if (c.before.length) {
      var bf = section('ug-s-before');
      bf.classList.add('ug-before');
      bf.appendChild(el('span', 'ug-before-h', 'Before you start'));
      c.before.forEach(function (b) { bf.appendChild(capLink(b)); });
      main.appendChild(bf);
      parts.push(['ug-s-before', 'Before you start']);
    }
    if (c.steps.length) {
      var st = section('ug-s-steps', 'Steps');
      var ol = el('ol', 'ug-steps');
      c.steps.forEach(function (s, i) { var li = el('li', ''); li.appendChild(el('span', 'ug-snum', String(i + 1))); var d = el('div', 'ug-stext'); d.innerHTML = inline(s, true); li.appendChild(d); ol.appendChild(li); });
      st.appendChild(ol);
      main.appendChild(st);
      parts.push(['ug-s-steps', 'Steps']);
    }
    if (c.issue) {
      var is = section('ug-s-issue');
      is.classList.add('ug-issue');
      is.innerHTML = '<b>Known issue.</b> ' + inline(c.issue);
      main.appendChild(is);
      parts.push(['ug-s-issue', 'Known issue']);
    }
    if (c.fields.length) {
      var dt = section('ug-s-details');
      var fold = el('details', 'ug-fold');
      fold.appendChild(el('summary', 'ug-h', 'Details'));
      var dl = el('dl', 'ug-details');
      c.fields.forEach(function (f) { if (f.label) { dl.appendChild(el('dt', '', f.label)); } var dd = el('dd', ''); dd.innerHTML = inline(f.text); dl.appendChild(dd); });
      fold.appendChild(dl);
      dt.appendChild(fold);
      main.appendChild(dt);
      parts.push(['ug-s-details', 'Details']);
    }
    // < Prev: what must come first, else the one above in the Contents; Next: the capability's own Next, else the one below
    // Two buttons never lead to the same place: when Before this would point where Next points, only Next is shown
    var at = order.indexOf(c.n);
    var prev = c.before.length ? c.before[0] : order[at - 1];
    var next = c.next !== null && c.next !== undefined ? c.next : order[at + 1];
    if (prev === next) { prev = undefined; }
    if (prev === c.n) { prev = undefined; }
    if (next === c.n) { next = undefined; }
    var nav = el('div', 'ug-pager');
    nav.setAttribute('role', 'navigation');
    nav.setAttribute('aria-label', 'Previous and next');
    // One row: the direction is a small button at its end of the row, and the title sits beside it, inward, small and wrapping
    if (prev !== undefined) { var pa = capLink(prev, 'ug-pg ug-prev'); pa.textContent = ''; pa.setAttribute('aria-label', 'Previous: ' + byN[prev].title); pa.title = byN[prev].title; pa.appendChild(el('span', 'ug-pdir', '\u2039 Prev')); pa.appendChild(el('span', 'ug-pgt', byN[prev].title)); nav.appendChild(pa); }
    if (next !== undefined) { var na = capLink(next, 'ug-pg ug-next'); na.textContent = ''; na.setAttribute('aria-label', 'Next: ' + byN[next].title); na.title = byN[next].title; na.appendChild(el('span', 'ug-pgt', byN[next].title)); na.appendChild(el('span', 'ug-pdir', 'Next \u203a')); nav.appendChild(na); }
    if (nav.childNodes.length) { main.appendChild(nav); }
    drawSide(c, parts);
    markOpen();
    // The address names the open capability; a browser that refuses (some file:// cases) leaves it, and the page still works
    if (how !== 'hash') { try { history.replaceState(null, '', capHash(c.n)); } catch (e) { /* the address stays; nothing else depends on it */ } }
    if (how === 'click' || how === 'hash') { h.focus({ preventScroll: true }); var r = main.getBoundingClientRect(); if (r.top < 0 || r.top > window.innerHeight) { main.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }
  }
  // How sure we are, under the status badge; Ask Claude, Or run and the pages to open, one row above the pager.
  // The right column is retired (3.4.0): a founded frame keeps its element, emptied and hidden.
  function drawSide(c, parts) {
    $('ug-side').innerHTML = '';
    var main = $('ug-main');
    var pager = main.querySelector('.ug-pager');
    var side = el('div', 'ug-aside ug-cap-aside');
    side.setAttribute('aria-label', 'Ask Claude, run and open');
    // HOW SURE WE ARE: one plain line a returning reader can take in at a glance; the record of what was run stays folded
    // under it; what is not confirmed is never folded away
    if (c.status || c.proven || c.notConfirmed) {
      var sure = el('div', 'ug-surebar');
      sure.appendChild(el('p', 'ug-sure', sureLine(c)));
      if (c.notConfirmed) { var p2 = el('p', 'ug-unsure'); p2.innerHTML = '<b>Not confirmed:</b> ' + inline(upper(c.notConfirmed)); sure.appendChild(p2); }
      if (c.proven) { var rec = el('details', 'ug-record'); rec.appendChild(el('summary', '', 'What was checked')); var p1 = el('p', ''); p1.innerHTML = inline(upper(c.proven)); rec.appendChild(p1); sure.appendChild(rec); }
      var anchor = main.querySelector('.ug-badges') || main.querySelector('.ug-title');
      anchor.parentNode.insertBefore(sure, anchor.nextSibling);
    }
    if (c.say.length) {
      var say = el('div', 'ug-box');
      say.appendChild(el('div', 'ug-boxh', 'Ask Claude'));
      var r1 = el('div', 'ug-chips');
      c.say.forEach(function (w) { r1.appendChild(chip('ug-say', w, 'Copy, then paste it to Claude')); });
      say.appendChild(r1);
      side.appendChild(say);
    }
    if (c.run.length) {
      var run = el('div', 'ug-box');
      run.appendChild(el('div', 'ug-boxh', 'Or run'));
      var r2 = el('div', 'ug-chips');
      c.run.forEach(function (w) { r2.appendChild(chip('ug-run', w, /^\//.test(w) ? 'Type it inside the program it belongs to; click to copy' : 'Copy for Terminal (from the repo root)' + (/[<\[]/.test(w) ? '; fill in the <...> part first' : ''))); });
      run.appendChild(r2);
      side.appendChild(run);
    }
    var pages = c.pages.filter(function (p) { return p !== 'user-guide.html'; });
    if (pages.length) {
      var pg = el('div', 'ug-box');
      pg.appendChild(el('div', 'ug-boxh', pages.length > 1 ? 'Pages' : 'Open'));
      pages.forEach(function (p) { var l = el('a', 'ug-page', PAGES[p] || p); l.href = p; pg.appendChild(l); });
      side.appendChild(pg);
    }
    if (side.childNodes.length) { main.insertBefore(side, pager); }
  }

  // ── PLAIN WORDS: a sentence starts with a capital; a date reads as a person says it ──
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function upper(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function lastDate(s) { var all = String(s || '').match(/\b(20\d\d)-(\d\d)-(\d\d)\b/g); if (!all) { return ''; } var d = all.sort()[all.length - 1].split('-'); return MONTHS[Number(d[1]) - 1] + ' ' + Number(d[2]) + ', ' + d[0]; }
  function sureLine(c) {
    var when = lastDate(c.proven);
    if (c.status === 'proven') { return 'Run and seen working' + (when ? ' on ' + when : '') + '.'; }
    if (c.status === 'gaps') { return 'Partly confirmed: some of it has not been run and seen yet.'; }
    if (c.status === 'recorded') { return 'Written down from an earlier session; not run again since.'; }
    return when ? 'Last checked on ' + when + '.' : 'Not yet checked.';
  }
  function markCurrent(n) {
    items.forEach(function (a) { var on = Number(a.getAttribute('data-n')) === n; a.classList.toggle('on', on); if (on) { a.setAttribute('aria-current', 'page'); } else { a.removeAttribute('aria-current'); } });
    if (homeItem) { homeItem.classList.toggle('on', n === 'home'); if (n === 'home') { homeItem.setAttribute('aria-current', 'page'); } else { homeItem.removeAttribute('aria-current'); } }
  }
  function statusRow(st) { var r = el('span', 'ug-stat'); r.appendChild(el('span', 'ug-dot ug-st-' + st)); r.appendChild(document.createTextNode(STATUS[st].name)); return r; }

  // ── HOME: the front door. A welcome, where to start, every group with its capabilities, and the questions to ask ──
  var view = 'home';
  var modelSel = null;
  function showHome(how) {
    view = 'home';
    current = null;
    markCurrent('home');
    var main = $('ug-main');
    main.innerHTML = '';
    var h = el('h1', 'ug-title', 'Welcome back');
    h.id = 'home';
    h.tabIndex = -1;
    main.appendChild(h);
    var intro = el('p', 'ug-use');
    intro.innerHTML = G.about ? 'This is the User Guide for ' + inline(G.about) : 'This is the User Guide for this project: how to use each thing it can do, and a place to ask about it.';
    main.appendChild(intro);
    // Start here: the first capability in the Contents, the one a returning reader needs first
    var first = byN[order[0]];
    if (first) {
      var go = capLink(first.n, 'ug-start');
      go.textContent = '';
      go.appendChild(el('span', 'ug-lbl', 'Start here'));
      go.appendChild(el('span', 'ug-start-t', first.title));
      if (first.use) { go.appendChild(el('span', 'ug-start-u', 'You use it to ' + first.use)); }
      main.appendChild(go);
    }
    // Every group as a card, its capabilities in Contents order with their status
    var grid = el('div', 'ug-groups');
    G.groups.forEach(function (g) {
      var caps = order.filter(function (n) { return byN[n].group === g.id; });
      if (!caps.length) { return; }
      var card = el('div', 'ug-gcard');
      card.appendChild(el('div', 'ug-gname', g.name));
      if (g.blurb) { card.appendChild(el('p', 'ug-gblurb', g.blurb)); }
      var list = el('div', 'ug-glist');
      caps.forEach(function (n) { var a = capLink(n, 'ug-glink'); a.textContent = ''; if (byN[n].status) { a.appendChild(el('span', 'ug-dot ug-st-' + byN[n].status)); } a.appendChild(el('span', '', byN[n].title)); list.appendChild(a); });
      card.appendChild(list);
      grid.appendChild(card);
    });
    main.appendChild(grid);
    // Ask: the starter questions, and the model that answers (chosen here or in an answer, never in the search field)
    var ask = el('div', 'ug-homeask');
    ask.appendChild(el('h3', 'ug-h', 'Ask a question'));
    ask.appendChild(el('p', 'ug-gblurb', A.ready ? 'Type a question in the field above and press Ask, or start with one of these. A model on this Mac answers from this User Guide only.' : (A.why || 'Ask the User Guide needs the dashboard opened from AiAssist; searching works everywhere.')));
    var chips = el('div', 'ug-follow');
    STARTERS.forEach(function (q) { var b = el('button', 'ug-chip', q); b.type = 'button'; b.disabled = !A.ready; if (!A.ready) { b.title = A.why; } b.addEventListener('click', function () { ask(q); }); chips.appendChild(b); });
    ask.appendChild(chips);
    if (modelSel && A.ready) { var mrow = el('label', 'ug-mrow'); mrow.appendChild(el('span', '', 'Answers come from')); mrow.appendChild(modelSel); ask.appendChild(mrow); }
    main.appendChild(ask);
    // At the foot of Home: how much of the guide has been run and seen, and how to find your way
    $('ug-side').innerHTML = '';
    var side = el('div', 'ug-aside');
    main.appendChild(side);
    var counts = {};
    G.sections.forEach(function (c) { if (c.status) { counts[c.status] = (counts[c.status] || 0) + 1; } });
    if (Object.keys(counts).length) {
      var box = el('div', 'ug-box');
      box.appendChild(el('div', 'ug-boxh', 'How sure we are'));
      Object.keys(STATUS).forEach(function (k) { if (counts[k]) { var row = el('p', 'ug-countrow'); row.appendChild(statusRow(k)); row.appendChild(el('span', 'ug-countn', String(counts[k]))); box.appendChild(row); } });
      box.appendChild(el('p', 'ug-note', 'Proven: run and seen working. Recorded: written down from an earlier session. Gaps: not all of it confirmed.'));
      side.appendChild(box);
    }
    var tips = el('div', 'ug-box');
    tips.appendChild(el('div', 'ug-boxh', 'Finding your way'));
    tips.appendChild(el('p', '', 'Type in the field to find a capability by what it does; matches are highlighted.'));
    tips.appendChild(el('p', '', 'Up and Down move through the results, Enter opens one, Escape clears.'));
    side.appendChild(tips);
    markOpen();
    if (how !== 'hash' && how !== 'restore') { try { history.replaceState(null, '', '#home'); } catch (e) { /* the address stays; nothing else depends on it */ } }
    if (how === 'click' || how === 'hash') { h.focus({ preventScroll: true }); }
  }

  // ── RESULTS: what the field found, in the main column, each with the line that matched ──
  function plain(s) { return String(s || '').replace(/`/g, '').replace(/\*\*/g, ''); }
  function snippet(c, words) {
    var lines = [c.use ? 'You use it to ' + c.use : ''].concat(c.steps, c.say, c.run, c.fields.map(function (f) { return f.text; }), [c.issue, c.notConfirmed, c.proven]).filter(Boolean).map(plain);
    var low = lines.map(function (l) { return l.toLowerCase(); });
    var pick = -1;
    for (var i = 0; i < lines.length && pick < 0; i++) { if (words.every(function (w) { return low[i].indexOf(w) !== -1; })) { pick = i; } }
    for (var j = 0; j < lines.length && pick < 0; j++) { if (words.some(function (w) { return low[j].indexOf(w) !== -1; })) { pick = j; } }
    if (pick < 0) { return lines[0] || ''; }
    var line = lines[pick];
    var at = Math.max(0, low[pick].indexOf(words.filter(function (w) { return low[pick].indexOf(w) !== -1; })[0]));
    // About 170 characters around the first match, cut at spaces so no word is broken; the line starts with a capital
    var from = Math.max(0, at - 60);
    var to = Math.min(line.length, from + 170);
    if (from > 0) { var sp = line.indexOf(' ', from); from = sp > 0 && sp < at ? sp + 1 : from; }
    if (to < line.length) { var back = line.lastIndexOf(' ', to); to = back > at ? back : to; }
    var cut = line.slice(from, to).trim();
    return (from > 0 ? '... ' + cut : upper(cut)) + (to < line.length ? ' ...' : '');
  }
  function drawResults(q, words) {
    view = 'results';
    markCurrent(null);
    var main = $('ug-main');
    main.innerHTML = '';
    var vis = items.filter(function (a) { return !a.hidden; });
    vis.sort(function (a, b) { return (b.classList.contains('ug-best') ? 1 : 0) - (a.classList.contains('ug-best') ? 1 : 0); });
    var head = el('div', 'ug-rhead');
    head.appendChild(el('h1', 'ug-rtitle', vis.length ? vis.length + (vis.length === 1 ? ' capability matches' : ' capabilities match') : 'Nothing matches'));
    head.appendChild(el('div', 'ug-rq', '“' + q + '”'));
    main.appendChild(head);
    if (!vis.length) {
      main.appendChild(el('p', 'ug-use', QUESTION.test(q) && A.ready ? 'Try fewer words, or press Ask to put the question to the model on this Mac.' : 'Try fewer words, or a word from what you want to do.'));
    }
    var list = el('div', 'ug-results');
    vis.forEach(function (a) {
      var c = byN[a.getAttribute('data-n')];
      var r = el('a', 'ug-result');
      r.href = capHash(c.n);
      r.setAttribute('data-n', String(c.n));
      var top = el('div', 'ug-rmeta');
      top.appendChild(document.createTextNode(groupName[c.group] || 'Capabilities'));
      if (c.status) { top.appendChild(document.createTextNode('  ·  ')); top.appendChild(statusRow(c.status)); }
      r.appendChild(top);
      r.appendChild(el('div', 'ug-rt', c.title));
      var sn = snippet(c, words);
      if (sn) { r.appendChild(el('div', 'ug-rsnip', sn)); }
      list.appendChild(r);
    });
    main.appendChild(list);
    $('ug-side').innerHTML = '';
    var side = el('div', 'ug-aside');
    main.appendChild(side);
    var tips = el('div', 'ug-box');
    tips.appendChild(el('div', 'ug-boxh', 'Results'));
    tips.appendChild(el('p', '', 'Enter opens the first result. Up and Down move through them. Escape clears the field.'));
    if (A.ready) { tips.appendChild(el('p', '', 'Asking instead? Press Ask, or end with a question mark and press Enter.')); }
    side.appendChild(tips);
  }

  // ── THE COLUMNS: two grips set the Contents and right column widths; the main column keeps the rest ──
  // Drag a grip, or focus it and use the arrow keys (Shift for bigger steps); double-click or Home puts it back.
  // The widths are kept in this browser, per project, and come back on the next visit.
  var cols = { left: COLS.left.def, right: COLS.right.def };
  function loadCols() { cols = { left: COLS.left.def, right: COLS.right.def }; try { var v = JSON.parse(get(KEYS.cols) || 'null'); if (v && typeof v.left === 'number' && typeof v.right === 'number') { cols.left = v.left; cols.right = v.right; } } catch (e) { /* unreadable: the defaults stand */ } }
  function clampCols() {
    var room = $('ug-layout').getBoundingClientRect().width;
    cols.left = Math.round(Math.min(COLS.left.max, Math.max(COLS.left.min, cols.left)));
    cols.right = Math.round(Math.min(COLS.right.max, Math.max(COLS.right.min, cols.right)));
    // Too little room for both at their widths: shrink the wider side first, never below its minimum
    // The right column is retired (3.4.0): only the Contents and the content share the room
    var over = room ? cols.left + COLS.mainMin + 22 - room : 0;
    while (over > 0 && cols.left > COLS.left.min) { cols.left--; over--; }
  }
  function applyCols(save) {
    clampCols();
    var lay = $('ug-layout');
    lay.style.setProperty('--ug-left', cols.left + 'px');
    lay.style.setProperty('--ug-right', cols.right + 'px');
    [['ug-grip-left', 'left'], ['ug-grip-right', 'right']].forEach(function (g) { var x = $(g[0]); x.setAttribute('aria-valuenow', String(cols[g[1]])); x.setAttribute('aria-valuemin', String(COLS[g[1]].min)); x.setAttribute('aria-valuemax', String(COLS[g[1]].max)); x.setAttribute('aria-valuetext', cols[g[1]] + ' pixels wide'); });
    if (save) { put(KEYS.cols, JSON.stringify(cols)); }
  }
  function grip(id, side) {
    var g = $(id);
    g.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) { return; }
      e.preventDefault();
      g.setPointerCapture(e.pointerId);
      g.classList.add('ug-dragging');
      document.body.classList.add('ug-resizing');
      var x0 = e.clientX;
      var w0 = cols[side];
      function move(ev) { cols[side] = side === 'left' ? w0 + (ev.clientX - x0) : w0 - (ev.clientX - x0); applyCols(false); }
      function up() { g.removeEventListener('pointermove', move); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); g.classList.remove('ug-dragging'); document.body.classList.remove('ug-resizing'); applyCols(true); }
      g.addEventListener('pointermove', move);
      g.addEventListener('pointerup', up);
      g.addEventListener('pointercancel', up);
    });
    g.addEventListener('dblclick', function () { cols[side] = COLS[side].def; applyCols(true); });
    g.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 48 : 16;
      var grow = side === 'left' ? 'ArrowRight' : 'ArrowLeft';
      var shrink = side === 'left' ? 'ArrowLeft' : 'ArrowRight';
      if (e.key === grow) { cols[side] += step; } else if (e.key === shrink) { cols[side] -= step; } else if (e.key === 'Home') { cols[side] = COLS[side].def; } else { return; }
      e.preventDefault();
      applyCols(true);
    });
  }

  // ── SEARCH: filters the Contents as you type; a title or You use it to match is marked best and comes first for Enter ──
  // Small words a question is made of are not searched for, so "how do I add a page?" finds what "add page" finds
  var STOP = ['a', 'an', 'and', 'the', 'to', 'of', 'in', 'on', 'for', 'is', 'are', 'it', 'i', 'my', 'me', 'we', 'our', 'do', 'does', 'how', 'what', 'where', 'when', 'which', 'who', 'why', 'can', 'could', 'should', 'would', 'will', 'this', 'that', 'with', 'from', 'at', 'by', 'be', 'or', 'you', 'your'];
  function filter() {
    var raw = $('ug-q').value.trim();
    var q = raw.toLowerCase();
    var all = q.replace(/[?!.,;:"“”]/g, ' ').split(/\s+/).filter(Boolean);
    var words = all.filter(function (w) { return STOP.indexOf(w) === -1; });
    if (!words.length) { words = all; }
    var shown = 0;
    items.forEach(function (a) { var hit = words.every(function (w) { return a.ugText.indexOf(w) !== -1; }); a.hidden = !hit; if (hit) { shown++; } a.classList.toggle('ug-best', !!q && hit && words.every(function (w) { return a.ugHead.indexOf(w) !== -1; })); });
    Array.prototype.forEach.call(document.querySelectorAll('.ug-tgroup'), function (g) { g.hidden = !g.querySelector('.ug-titem:not([hidden])'); });
    var none = $('ug-none');
    none.hidden = shown > 0;
    none.innerHTML = shown ? '' : 'Nothing matches <b>' + esc(q) + '</b>. Try fewer words.';
    $('ug-count').textContent = q ? shown + ' of ' + items.length : items.length + ' capabilities';
    // The words shown marked: those of two letters or more, and only while something matches
    hitWords = shown ? words.filter(function (w) { return w.length > 1; }) : [];
    items.forEach(function (a) { mark(a.querySelector('.ug-ttext'), a.hidden ? [] : hitWords); });
    // The main column follows the field: results while there is text, and back where the reader was when it empties
    if (!built) { return; }
    if (q) { drawResults(raw, words); markOpen(); return; }
    if (view === 'results') { if (current) { show(current.n, 'restore'); } else { showHome('restore'); } return; }
    markOpen();
  }
  var built = false;

  // ── MARKS: the searched words wrapped in <mark class="ug-hit"> inside the text, never inside a tag or attribute ──
  var hitWords = [];
  function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function unmark(root) { Array.prototype.slice.call(root.querySelectorAll('mark.ug-hit')).forEach(function (m) { m.parentNode.replaceChild(document.createTextNode(m.textContent), m); }); root.normalize(); }
  function mark(root, words) {
    if (!root) { return 0; }
    unmark(root);
    if (!words.length) { return 0; }
    // Longer words first, so "flash" wins over "fl" where both were typed
    var re = new RegExp(words.slice().sort(function (a, b) { return b.length - a.length; }).map(reEsc).join('|'), 'gi');
    var walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    // The query echoed in the results heading is the reader's own words, not a match, so it is left plain
    for (var t = walk.nextNode(); t; t = walk.nextNode()) { if (!/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(t.parentNode.nodeName) && !(t.parentNode.closest && t.parentNode.closest('.ug-rq'))) { nodes.push(t); } }
    var count = 0;
    nodes.forEach(function (node) {
      var s = node.nodeValue;
      re.lastIndex = 0;
      if (!re.test(s)) { return; }
      re.lastIndex = 0;
      var frag = document.createDocumentFragment();
      var at = 0;
      s.replace(re, function (m, i) { if (i > at) { frag.appendChild(document.createTextNode(s.slice(at, i))); } frag.appendChild(el('mark', 'ug-hit', m)); at = i + m.length; count++; return m; });
      if (at < s.length) { frag.appendChild(document.createTextNode(s.slice(at))); }
      node.parentNode.replaceChild(frag, node);
    });
    return count;
  }
  // The open capability: both columns; a match inside the folded Details opens it
  function markOpen() {
    mark($('ug-main'), hitWords);
    mark($('ug-side'), hitWords);
    var fold = $('ug-main').querySelector('details.ug-fold');
    if (fold && fold.querySelector('mark.ug-hit')) { fold.open = true; }
  }
  function firstMatch() { var vis = items.filter(function (a) { return !a.hidden; }); var best = vis.filter(function (a) { return a.classList.contains('ug-best'); })[0]; return best || vis[0]; }

  // ── WHAT'S NEW: the changes since this browser last opened the User Guide; opening it marks them seen ──
  function drawNew() {
    var box = $('ug-new');
    if (!G.changes.length) { box.hidden = true; return; }
    var latest = G.changes.reduce(function (m, c) { return cmp(c.version, m) > 0 ? c.version : m; }, G.version);
    var seen = get(KEYS.seen);
    if (seen && cmp(seen, latest) > 0) { seen = latest; }
    var fresh = seen ? G.changes.filter(function (c) { return cmp(c.version, seen) > 0; }) : [];
    var list = fresh.length ? fresh : G.changes.slice(0, 3);
    var top = el('div', 'ug-newhead');
    top.appendChild(el('span', 'ug-lbl', fresh.length ? 'NEW SINCE YOUR LAST VISIT' : 'WHAT\'S NEW'));
    if (fresh.length) { top.appendChild(el('span', 'ug-count', String(fresh.length))); }
    var all = el('button', 'ug-link', 'All ' + G.changes.length + ' changes');
    all.type = 'button';
    top.appendChild(all);
    box.appendChild(top);
    var ul = el('ul', 'ug-changes');
    function fill(list2) { ul.innerHTML = ''; list2.forEach(function (c) { var li = el('li', fresh.indexOf(c) !== -1 ? 'ug-fresh' : ''); li.innerHTML = '<span class="ug-when">' + esc(c.date) + ' · ' + esc(c.version) + '</span> ' + inline(c.text); ul.appendChild(li); }); }
    fill(list);
    all.addEventListener('click', function () { var open = all.getAttribute('data-open') === '1'; fill(open ? list : G.changes); all.setAttribute('data-open', open ? '0' : '1'); all.textContent = open ? 'All ' + G.changes.length + ' changes' : 'Fewer'; });
    box.appendChild(ul);
    // Seen now: the count shows on this visit, and the next visit compares with today's version
    put(KEYS.seen, latest);
  }

  // ── ASK THE USER GUIDE: in the same field; the answer opens at the top of the middle column ──
  var A = { model: null, ready: false, run: null, turn: null, turns: [], warmed: {}, why: '' };
  function status(html, kind) { var st = $('ug-ask-status'); st.innerHTML = html || ''; st.className = 'ug-ask-status' + (kind ? ' ' + kind : ''); st.hidden = !html; }
  function setBusy(on) { var b = $('ug-ask-go'); b.textContent = on ? 'Stop' : 'Ask'; b.classList.toggle('ug-stop', on); b.disabled = !on && !A.ready; b.title = on ? 'Stop this answer (Esc)' : (A.ready ? 'Ask the User Guide (Cmd+Enter)' : A.why); }
  // Home shows what Ask can do right now, so it is drawn again when that changes
  function canAsk(on, why) { A.ready = on; A.why = why || ''; setBusy(!!A.run); starters(); if (built && view === 'home') { showHome('restore'); } }
  // The Guide as the Ask part reads it: Steps, Before, Next, status, Proven, Not confirmed and Known issue go back in as
  // fields, since the shared prompt reads only fields and they were lifted out for the page's own boxes
  function forModel() {
    var g = JSON.parse(JSON.stringify(G));
    g.sections.forEach(function (c) {
      var add = [];
      if (c.status) { add.push({ label: 'Status', text: STATUS[c.status].name + ', ' + STATUS[c.status].note }); }
      if (c.proven) { add.push({ label: 'Proven', text: c.proven }); }
      if (c.notConfirmed) { add.push({ label: 'Not confirmed', text: c.notConfirmed }); }
      if (c.before && c.before.length) { add.push({ label: 'Before you start', text: c.before.map(function (n) { return 'Cap ' + n; }).join(', ') }); }
      if (c.steps && c.steps.length) { add.push({ label: 'Steps', text: c.steps.map(function (x, i) { return (i + 1) + '. ' + x; }).join(' ') }); }
      if (c.issue) { add.push({ label: 'Known issue', text: c.issue }); }
      if (c.next !== null && c.next !== undefined) { add.push({ label: 'Next', text: 'Cap ' + c.next }); }
      c.fields = add.concat(c.fields);
    });
    return g;
  }
  var MODEL_G = null;
  function halt() { if (A.turn) { A.turn.stopped = true; } if (A.run) { A.run.stop(); } }
  function connect() {
    if (!window.AskLink || !window.AskPrompt || !window.AskPrompt.userGuideMessages) { canAsk(false, 'Ask the User Guide did not load; searching works.'); return; }
    if (!window.AskLink.where().served) { canAsk(false, 'Ask works on the served page: open this dashboard from AiAssist. Searching works here.'); return; }
    canAsk(false, 'Looking for Ollama on this Mac...');
    window.AskLink.reach().then(function (r) {
      if (!r.ok) { var why = r.why === 'refused' ? 'Ollama refused this page (403); check whether OLLAMA_ORIGINS was changed.' : 'Ollama is not answering. Open the Ollama app on this Mac (it lives in the menu bar), then'; canAsk(false, why); status(esc(why) + ' <button type="button" class="ug-link" id="ug-retry">Try again</button>', 'warn'); $('ug-retry').addEventListener('click', function () { status('', ''); connect(); }); return; }
      return window.AskLink.models().then(function (list) {
        if (!list.length) { canAsk(false, 'No models on this Mac yet.'); status('No models on this Mac yet. In Terminal: <code>ollama pull gemma3:27b</code>, then reload.', 'warn'); return; }
        var names = list.map(function (m) { return m.name; });
        var want = [get(KEYS.model)].concat(PREFERRED).concat([get(KEYS.glossaryModel)]).filter(function (x) { return x && names.indexOf(x) !== -1; })[0] || names[names.length - 1];
        var sel = modelSel;
        if (!sel) { A.model = want; canAsk(true); return; }
        sel.innerHTML = list.map(function (m) { return '<option value="' + esc(m.name) + '"' + (m.name === want ? ' selected' : '') + '>' + esc(m.name) + ' · ' + m.gb.toFixed(1) + ' GB</option>'; }).join('');
        sel.hidden = false;
        A.model = want;
        canAsk(true);
      });
    }).catch(function (e) { canAsk(false, 'Ask could not start: ' + (e.message || e)); status('Ask the User Guide could not start: ' + esc(e.message || e), 'warn'); });
  }
  // WARM: the first question makes the model read the whole User Guide; reading it when the reader first touches the
  // field lets Ollama keep that reading, so the real question starts quickly
  function warm() {
    var m = A.model;
    if (!A.ready || !m || A.warmed[m] || A.run) { return; }
    A.warmed[m] = 'warming';
    status('Getting ' + esc(m) + ' ready: it reads the User Guide once, then answers quickly.', 'soft');
    var w = window.AskLink.chat({ model: m, messages: window.AskPrompt.userGuideMessages(MODEL_G, [], 'Ready?'), options: { temperature: 0.2, num_ctx: OPTIONS.num_ctx, num_predict: 1 } }, function () {});
    w.promise.then(function () { A.warmed[m] = 'ready'; if ($('ug-ask-status').className.indexOf('soft') !== -1) { status('', ''); } }, function () { A.warmed[m] = false; status('', ''); });
  }
  // STARTERS: under the field while it is empty and in use, and Ask is ready
  function starters() {
    var box = $('ug-starters');
    var q = $('ug-q');
    box.hidden = !(A.ready && !A.run && !q.value.trim() && (document.activeElement === q || box.contains(document.activeElement)));
  }
  function ask(question) {
    question = String(question || '').trim();
    if (!question || !A.ready || !A.model) { return; }
    halt();
    var model = A.model;
    if ($('ug-ask-status').className.indexOf('soft') !== -1) { status('', ''); }
    var turn = { q: question, a: '', model: model };
    var history = A.turns.filter(function (t) { return t.a && !t.stopped; }).slice(-3).map(function (t) { return { q: t.q, a: t.a }; });
    A.turns.push(turn);
    var mine = { stop: null };
    A.run = mine;
    A.turn = turn;
    drawAnswer(turn, false);
    var slow = setTimeout(function () { if (!turn.a && A.run === mine) { var wt = $('ug-answer').querySelector('.ug-wait'); if (wt) { wt.textContent = 'Reading the User Guide. The first question takes longest; the next ones are quick.'; } } }, 5000);
    var run = window.AskLink.chat({ model: model, messages: window.AskPrompt.userGuideMessages(MODEL_G, history, question), options: OPTIONS }, function (piece) { turn.a += piece; if (A.run === mine) { drawAnswer(turn, false); } });
    mine.stop = run.stop;
    setBusy(true);
    starters();
    run.promise.then(function (r) {
      if (r.stopped) { turn.stopped = true; }
      turn.meta = (r.firstMs ? 'first word ' + (r.firstMs / 1000).toFixed(1) + ' s' : '') + (r.tps ? ' · ' + Math.round(r.tps) + ' tok/s' : '');
      A.warmed[model] = 'ready';
      drawAnswer(turn, true);
    }, function (e) { turn.stopped = true; turn.error = String(e.message || e); drawAnswer(turn, true); }).then(function () { clearTimeout(slow); if (A.run === mine) { A.run = null; A.turn = null; setBusy(false); } });
  }
  // Models sometimes write (Cap 7) or [Cap 7, Cap 8]; both become ordinary [Cap N] citations
  function tidy(text) { return text.replace(/\(Cap\s*(\d+)\)/g, '[Cap $1]').replace(/\[Cap\s*\d+(?:\s*,\s*Cap\s*\d+)+\]/g, function (m) { return m.match(/\d+/g).map(function (n) { return '[Cap ' + n + ']'; }).join(' '); }); }
  function citeButton(n) { var b = el('button', 'ug-cite', byN[n].title); b.type = 'button'; b.title = 'Open this capability'; b.addEventListener('click', function () { show(Number(n), 'click'); }); return b; }
  function closeAnswer() { halt(); A.turns = []; var box = $('ug-answer'); box.hidden = true; box.innerHTML = ''; }
  function drawAnswer(turn, final) {
    var box = $('ug-answer');
    box.hidden = false;
    box.innerHTML = '';
    var p = window.AskPrompt.parse(tidy(turn.a), final);
    var used = [];
    p.paras.forEach(function (para) { para.parts.forEach(function (x) { var n = x.cite && /^Cap (\d+)$/.exec(x.cite); if (n && byN[n[1]] && used.indexOf(n[1]) === -1) { used.push(n[1]); } }); });
    var head = el('div', 'ug-ahead');
    var from = el('div', 'ug-afrom');
    from.appendChild(el('span', 'ug-albl', used.length ? 'Answer from' : 'Answer'));
    used.forEach(function (n) { from.appendChild(citeButton(n)); if (byN[n].status) { from.appendChild(badge(byN[n].status)); } });
    head.appendChild(from);
    // The model that answers is chosen here, where its answers appear; the search field holds no model menu
    if (modelSel && A.ready) { var mrow = el('label', 'ug-mrow ug-amodel'); mrow.appendChild(el('span', '', 'Model')); mrow.appendChild(modelSel); head.appendChild(mrow); }
    var x = el('button', 'ug-close', '\u00d7');
    x.type = 'button';
    x.setAttribute('aria-label', 'Close the answer');
    x.addEventListener('click', closeAnswer);
    head.appendChild(x);
    box.appendChild(head);
    box.appendChild(el('div', 'ug-aq', turn.q));
    var body = el('div', 'ug-abody');
    if (turn.error) { body.appendChild(el('p', 'ug-err', 'The answer did not arrive: ' + turn.error)); }
    else if (!p.paras.length && !final) { body.appendChild(el('div', 'ug-wait', 'Reading the User Guide...')); }
    p.paras.forEach(function (para) {
      var d = el('div', para.beyond ? 'ug-beyond' : 'ug-para');
      if (para.beyond) { d.appendChild(el('span', 'ug-beyond-lbl', 'Beyond the User Guide')); }
      var txt = el('p', '');
      para.parts.forEach(function (part) {
        if (part.text) { txt.appendChild(document.createTextNode(part.text)); return; }
        var n = /^Cap (\d+)$/.exec(part.cite);
        if (n && byN[n[1]]) { txt.appendChild(citeButton(n[1])); }
      });
      d.appendChild(txt);
      body.appendChild(d);
    });
    box.appendChild(body);
    if (final && !turn.error) {
      box.appendChild(el('div', 'ug-anote', 'Answered by ' + turn.model + ', a model on this Mac, only from this User Guide' + (turn.stopped ? '; stopped before the end' : '') + '. Not vetted: open the capability it names.' + (turn.meta ? ' ' + turn.meta : '')));
      if (p.followups.length) { var f = el('div', 'ug-follow'); p.followups.forEach(function (q) { var b = el('button', 'ug-chip', q); b.type = 'button'; b.addEventListener('click', function () { ask(q); }); f.appendChild(b); }); box.appendChild(f); }
    }
    var r = box.getBoundingClientRect();
    if (r.top < 0) { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  // ── BUILD ──
  function build() {
    if (!G) { $('ug-main').innerHTML = '<p class="ug-err">The User Guide data did not load (user-guide/user-guide-data.js). Ask Claude to <b>update the user guide</b>: it runs the export on CAPABILITIES.md and lands the data.</p>'; return; }
    G.sections.forEach(function (c) { byN[c.n] = c; c.before = c.before || []; c.steps = c.steps || []; if (c.next === undefined) { c.next = null; } });
    G.groups.forEach(function (g) { groupName[g.id] = g.name; });
    // A page founded from 3.1.1 carries a / hint and a source line in its search row, and the model menu inside the field:
    // the first two go, and the model menu is kept aside for Home and the answer box
    Array.prototype.forEach.call(document.querySelectorAll('#user-guide .ug-slash, #ug-source, label[for="ug-ask-model"]'), function (x) { x.parentNode.removeChild(x); });
    modelSel = $('ug-ask-model');
    if (modelSel) { modelSel.parentNode.removeChild(modelSel); } else { modelSel = document.createElement('select'); modelSel.id = 'ug-ask-model'; }
    modelSel.className = 'ug-model';
    modelSel.hidden = false;
    modelSel.title = 'The model on this Mac that answers; remembered in this browser';
    modelSel.setAttribute('aria-label', 'Model that answers');
    // What this page was built from, read from the running code, so it cannot go stale: this code, the engine, the starting
    // page it was founded from when that is older, then the source and the data
    var meta = document.querySelector('meta[name="mai-page-template-version"]');
    var founded = meta ? meta.getAttribute('content') : '';
    var madeFrom = 'User Guide ' + esc(VERSION) + (window.DASH_ENGINE_VERSION ? ' · engine ' + esc(window.DASH_ENGINE_VERSION) : '') + (founded && founded !== VERSION ? ' · page ' + esc(founded) : '');
    $('ug-asof').innerHTML = '<span class="ug-built">' + madeFrom + '</span> · <code>CAPABILITIES.md</code> ' + esc(G.version) + ' · sha256 ' + esc(G.sha256.slice(0, 12)) + (G.schema ? ' · data ' + esc(G.schema) : ' · data 1.0.0: say <b>update the user guide</b> for Steps and status');
    drawToc();
    loadCols();
    applyCols(false);
    grip('ug-grip-left', 'left');
    grip('ug-grip-right', 'right');
    // A narrower window may not fit the saved widths: fit them again, without saving, so the saved ones return when it widens
    window.addEventListener('resize', function () { loadCols(); applyCols(false); });
    G.rules.forEach(function (r) { var li = el('li', ''); li.innerHTML = inline(r); $('ug-rules').appendChild(li); });
    G.threads.forEach(function (r) { var li = el('li', ''); li.innerHTML = inline(r); $('ug-threads').appendChild(li); });
    drawNew();
    filter();
    // Any link to a capability (Contents, Before you start, the pager, "(section N)") opens it in place
    // Any link to a capability (Contents, Home, a result, Before you start, the pager, "(section N)") opens it in place; Home links open Home
    document.addEventListener('click', function (e) { var hm = e.target.closest('a[data-home]'); if (hm) { e.preventDefault(); showHome('click'); return; } var x = e.target.closest('[data-n]'); if (x && x.tagName === 'A') { e.preventDefault(); show(Number(x.getAttribute('data-n')), 'click'); } });
    // Down from the field goes into the results; Up and Down move through them, Up from the first goes back to the field
    $('ug-q').addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' && view === 'results') { var r = document.querySelector('#ug-main .ug-result'); if (r) { e.preventDefault(); r.focus(); } } });
    $('ug-main').addEventListener('keydown', function (e) { var r = e.target.closest && e.target.closest('.ug-result'); if (!r || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) { return; } e.preventDefault(); var all = Array.prototype.slice.call(document.querySelectorAll('#ug-main .ug-result')); var i = all.indexOf(r) + (e.key === 'ArrowDown' ? 1 : -1); if (i < 0) { $('ug-q').focus(); } else if (all[i]) { all[i].focus(); } });
    $('ug-q').addEventListener('input', filter);
    $('ug-q').addEventListener('input', starters);
    // Escape stops an answer first, then clears the field; Cmd+Enter always asks
    $('ug-q').addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); if (A.run) { halt(); return; } $('ug-q').value = ''; filter(); starters(); } if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); ask($('ug-q').value); } });
    // Enter: a question is asked when Ask is ready; anything else opens the best match
    $('ug-find').addEventListener('submit', function (e) { e.preventDefault(); var v = $('ug-q').value.trim(); if (A.ready && QUESTION.test(v)) { ask(v); return; } var a = firstMatch(); if (a) { show(Number(a.getAttribute('data-n')), 'click'); } });
    $('ug-ask-go').addEventListener('click', function () { if (A.run) { halt(); return; } ask($('ug-q').value); });
    if (modelSel) { modelSel.addEventListener('change', function (e) { A.model = e.target.value; put(KEYS.model, A.model); warm(); }); }
    // Where Ask cannot work (from disk, Ollama closed), a quiet line under the field says why while the field is in use
    $('ug-q').addEventListener('focus', function () { warm(); starters(); if (!A.ready && A.why && $('ug-ask-status').hidden) { status(esc(A.why), 'note'); } });
    $('ug-find').addEventListener('focusout', function () { setTimeout(function () { starters(); if ($('ug-ask-status').className.indexOf('note') !== -1 && document.activeElement !== $('ug-q')) { status('', ''); } }, 0); });
    $('ug-starters').addEventListener('focusout', function () { setTimeout(starters, 0); });
    if (G.placeholder) { $('ug-q').placeholder = 'Search, or ask: ' + G.placeholder; } else { $('ug-q').placeholder = 'Search, or ask a question'; }
    STARTERS.forEach(function (q) { var b = el('button', 'ug-chip', q); b.type = 'button'; b.addEventListener('mousedown', function (ev) { ev.preventDefault(); }); b.addEventListener('click', function () { $('ug-q').value = ''; filter(); ask(q); }); $('ug-starters').appendChild(b); });
    MODEL_G = forModel();
    built = true;
    connect();
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && A.run) { halt(); } if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && document.activeElement && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { e.preventDefault(); $('ug-q').focus(); } });
    // #cap-<anchor> opens that capability (#cap-7, the older form, the 7th), #home the front door; with no hash, the front door
    function fromHash(how) { var hsh = decodeURIComponent(window.location.hash); if (hsh === '#home') { showHome(how); return true; } var m = /^#cap-(.+)$/.exec(hsh); if (!m) { return false; } var c = /^\d+$/.test(m[1]) ? byN[m[1]] : G.sections.filter(function (x) { return x.slug === m[1]; })[0]; if (c) { show(c.n, how); return true; } return false; }
    window.addEventListener('hashchange', function () { fromHash('hash'); });
    if (!fromHash('hash')) { showHome('load'); }
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', build); } else { build(); }
  window.UserGuide = { version: VERSION, show: show, ask: ask, forModel: function () { return MODEL_G; }, columns: function () { return { left: cols.left, right: cols.right }; } };
})();