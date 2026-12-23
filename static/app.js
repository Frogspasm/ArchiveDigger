"use strict";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtT = t => { if (t == null || isNaN(t)) return "-"; const m = Math.floor(t / 60); return `${m}:${(t - m * 60).toFixed(2).padStart(5, "0")}`; };

// hide what this engine can't do: anything tagged data-cap="x" goes when engine.caps.x is false
(() => {
  const off = Object.entries(engine.caps).filter(([, on]) => !on).map(([k]) => `[data-cap="${k}"]`);
  // and data-only="web" / "desktop" marks things for one version only
  off.push(`[data-only]:not([data-only="${engine.name}"])`);
  document.head.insertAdjacentHTML("beforeend", `<style>${off.join(",")}{display:none !important}</style>`);
})();

let toastTimer;
function toast(msg, ms = 3500) {
  const t = $("#toast");
  t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add("hidden"), ms);
}

function limiter(n) {
  let active = 0; const q = [];
  const next = () => {
    if (active >= n || !q.length) return;
    active++;
    const { fn, res, rej } = q.shift();
    fn().then(res, rej).finally(() => { active--; next(); });
  };
  return fn => new Promise((res, rej) => { q.push({ fn, res, rej }); next(); });
}
const trackLimit = limiter(8);  // archive.org's metadata API isn't rate-limited; search is
let prefetched = { key: null, promise: null };  // next random dig, fetched in the background
const analyzeLimit = limiter(3);

/* ------------------------------------------------------------ layout */
const REMOTE = !["127.0.0.1", "localhost", "[::1]"].includes(location.hostname);
document.body.classList.toggle("remote", REMOTE);
const isNarrow = () => matchMedia("(max-width: 760px)").matches;
// narrow screens: criteria fold away above the results
function setFiltersOpen(open) {
  $("#view-dig").classList.toggle("filters-open", open);
  const bits = [$("#f-collection").selectedOptions[0]?.text.split(" (")[0], $("#f-medium").value && $("#f-medium").selectedOptions[0].text,
    $("#f-genre")?.value, $("#f-country")?.value].filter(Boolean);
  $("#filters-sum").textContent = open ? "" : bits.join(" · ");
}
$("#filters-toggle").onclick = () => setFiltersOpen(!$("#view-dig").classList.contains("filters-open"));
setFiltersOpen(true);

/* ------------------------------------------------------------ tabs */
function showView(v) {
  $$(".tab").forEach(b => b.classList.toggle("active", b.dataset.view === v));
  $$(".view").forEach(s => s.classList.toggle("active", s.id === "view-" + v));
  if (v === "library") renderLibrary();
  if (v === "saved") renderSaved();
  if (v === "bench") requestAnimationFrame(() => bench.resize());
}
$$(".tab").forEach(b => b.onclick = () => showView(b.dataset.view));

/* ------------------------------------------------------------ preview player */
const preview = new Audio();
preview.preload = "none";
const pp = $("#pp");
function playPreview(url, title, sub) {
  bench.stop();
  if (preview.src === url && !preview.paused) { preview.pause(); return; }
  if (preview.src !== url) preview.src = url;
  preview.play().catch(e => toast("Playback failed: " + e.message));
  $("#ptitle").textContent = title;
  $("#psub").textContent = sub || "";
}
pp.onclick = () => { if (!preview.src) return; preview.paused ? preview.play() : preview.pause(); };
preview.onplay = () => pp.innerHTML = "&#10074;&#10074;";
preview.onpause = () => pp.innerHTML = "&#9654;";
preview.ontimeupdate = () => { if (preview.duration) $("#pseek").value = 1000 * preview.currentTime / preview.duration; };
$("#pseek").oninput = e => { if (preview.duration) preview.currentTime = preview.duration * e.target.value / 1000; };

/* ------------------------------------------------------------ keys */
const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const NOTE_LABEL = ["C", "C#/Db", "D", "D#/Eb", "E", "F", "F#/Gb", "G", "G#/Ab", "A", "A#/Bb", "B"];
NOTES.forEach((n, i) => $("#f-key").insertAdjacentHTML("beforeend", `<option value="${n}">${NOTE_LABEL[i]}</option>`));

function parseKey(k) {
  if (!k) return null;
  const minor = k.endsWith("m");
  return { root: minor ? k.slice(0, -1) : k, minor };
}

/* ------------------------------------------------------------ dig */
const dig = { gen: 0, items: [], batches: 0, lastRandom: true };

function criteria() {
  return {
    collection: $("#f-collection").value, medium: $("#f-medium").value, genre: $("#f-genre").value.trim(),
    country: $("#f-country").value.trim(), year_from: $("#f-from").value, year_to: $("#f-to").value,
    q: $("#f-q").value.trim(), title: $("#f-title").value.trim(), artist: $("#f-artist").value.trim(),
    licensed_only: $("#f-licensed").checked,
    formats: fileTypes().join(","),
  };
}
function rowsPerDig() { return parseInt($("#f-rows").value) || 24; }
function singleMode() { return rowsPerDig() === 1; }
function visibleCards() { return dig.items.filter(i => !i.el.classList.contains("hidden")); }
/* Every dig aims for "Results per dig" records with playable audio. Records with no playable audio
   (or none in the length range) are dropped as their track lists load; once all of them are in, if
   too few are left, dig again (random) or go on to the next page (search) until the page is full,
   the search runs out of matches, or 12 extra digs. Extra records fetched along the way wait in
   dig.spare for the next top-up or "Dig deeper". */
function topUp(gen) {
  if (singleMode() || gen !== dig.gen || !dig.target) return;
  if (dig.items.some(i => !i.allTracks && !i.trackErr)) return;   // still loading
  const have = visibleCards().length;
  if (have >= dig.target) return;
  const more = dig.spare?.length || dig.lastRandom || dig.page * rowsPerDig() < (dig.total || 0);
  if (!more || (dig.topups || 0) >= 12) return;
  dig.topups = (dig.topups || 0) + 1;
  status(`${have} of ${dig.target} have playable audio so far, ${dig.lastRandom ? "digging another crate" : "searching the next page"}...`);
  runDig({ random: dig.lastRandom, append: true, topup: true });
}
// one-at-a-time: if the record we got turns out unusable (no audio / wrong type), dig again
function refillSingle(gen) {
  if (!singleMode() || gen !== dig.gen || dig.refills >= 12) return;
  if (dig.items.some(i => typeVisible(i.doc) && i.tracks?.length !== 0)) return;
  dig.refills++;
  runDig({ random: dig.lastRandom, append: true, refill: true });
}
function updateMoreBtn() {
  $("#btn-more").innerHTML = singleMode() ? "&#127922; Next record" : "Dig deeper";
}
const TYPE_IDS = { mp3: "f-mp3", flac: "f-flac", wav: "f-wav" };
const TYPE_LABEL = { mp3: "MP3", flac: "FLAC", wav: "WAV" };
function fileTypes() { return Object.keys(TYPE_IDS).filter(k => document.getElementById(TYPE_IDS[k]).checked); }
// show a card if it has at least one ticked type (items with unknown types always show)
function typeVisible(doc) {
  const t = doc.types || [];
  return !t.length || t.some(x => fileTypes().includes(x));
}
function applyTypeFilter() {
  for (const e of dig.items) e.el.classList.toggle("hidden", !typeVisible(e.doc));
  updateStatus();
}
/* ---- Track length (Min/Max length): "3" = 3 minutes, "2:30" = 2 min 30 s, "1:02:00" = 62 min */
function parseLen(v) {
  v = String(v || "").trim();
  if (!v) return null;
  if (v.includes(":")) {
    const p = v.split(":").map(Number);
    if (p.some(x => !isFinite(x) || x < 0)) return null;
    return p.reduce((s, x) => s * 60 + x, 0);
  }
  const m = parseFloat(v.replace(",", "."));
  return isFinite(m) && m >= 0 ? m * 60 : null;
}
function lengthFilter() {
  const min = parseLen($("#f-len-min").value), max = parseLen($("#f-len-max").value);
  return { min, max, active: min != null || max != null };
}
/** the tracks of a record within the length range (all of them when no range is set) */
function inLength(tracks, f = lengthFilter()) {
  if (!f.active) return tracks;
  return tracks.filter(t => t.length && (f.min == null || t.length >= f.min) && (f.max == null || t.length <= f.max));
}
function applyLength(entry) {
  const raw = entry.rawTracks || entry.allTracks || [];
  entry.allTracks = entry.saved ? raw : inLength(raw);
  entry.lenHidden = !entry.saved && raw.length > 0 && entry.allTracks.length === 0;
}

function sonicFilter() {
  const f = {
    bpmMin: parseFloat($("#f-bpm-min").value) || null, bpmMax: parseFloat($("#f-bpm-max").value) || null,
    halfDouble: $("#f-halfdouble").checked, key: $("#f-key").value, mode: $("#f-mode").value,
  };
  f.active = engine.caps.analyze && !!(f.bpmMin || f.bpmMax || f.key || f.mode);
  return f;
}
function matches(a, f) {
  if (!a) return null;
  if (f.bpmMin || f.bpmMax) {
    if (!a.bpm) return false;
    const lo = f.bpmMin || 0, hi = f.bpmMax || 1e9;
    const cands = f.halfDouble ? [a.bpm, a.bpm * 2, a.bpm / 2] : [a.bpm];
    if (!cands.some(b => b >= lo && b <= hi)) return false;
  }
  const k = parseKey(a.key);
  if (f.key && (!k || k.root !== f.key)) return false;
  if (f.mode && (!k || (f.mode === "min") !== k.minor)) return false;
  return true;
}

async function runDig({ random = true, append = false, refill = false, topup = false } = {}) {
  const gen = ++dig.gen;
  if (!append && isNarrow()) setFiltersOpen(false);
  const rows = rowsPerDig();
  if (!append) { dig.items = []; dig.batches = 0; dig.hidden = 0; dig.skipped = 0; dig.byLength = 0; dig.spare = []; $("#results").innerHTML = ""; }
  if (!refill) dig.refills = 0;
  // what this dig is aiming for: "Results per dig" more records with playable audio
  if (!topup && !refill) { dig.topups = 0; dig.target = (append && rows > 1 ? visibleCards().length : 0) + rows; }
  const need = rows === 1 ? 1 : Math.max(1, dig.target - visibleCards().length);
  // records already fetched but not shown yet come first (same kind of dig only)
  if (append && rows > 1 && dig.spare?.length && dig.spareRandom === random) {
    const take = dig.spare.splice(0, need);
    showRecords(take, gen, rows);
    if (take.length >= need) { updateStatus(); return; }
  }
  // one at a time: "Next record" replaces the shown record unless it's been saved or analysed
  if (append && rows === 1 && !refill) {
    for (const e of [...dig.items]) {
      if (saved.ids.has(e.doc.id)) continue;
      e.el.remove(); dig.items = dig.items.filter(i => i !== e);
    }
  }
  dig.lastRandom = random;
  dig.page = append ? (dig.page || 1) + 1 : 1;
  const c = criteria();
  if (!c.formats) { status("Tick at least one file type (MP3, FLAC or WAV)."); return; }
  saveCriteria();  // also catches values set by Surprise me
  const params = { ...c, random, rows, page: dig.page };
  status(random ? "Digging through the crates..." : "Searching...");
  // random digs ignore the page, so the next batch for the same criteria can be fetched ahead
  const key = JSON.stringify({ ...params, page: 0 });
  let res;
  try {
    if (random && prefetched.key === key) { const pr = prefetched.promise; prefetched.key = null; res = await pr; }
    if (!res) res = await engine.search(params);
  }
  catch (e) { status("Search failed: " + e.message); return; }
  if (random) prefetched = { key, promise: engine.search(params).catch(() => null) };
  if (gen !== dig.gen) return;
  if ($("#f-unseen").checked) {
    res = await skipSeen(res, { random, rows, params, gen });
    if (!res || gen !== dig.gen) return;
  }
  dig.batches++;
  if (!res.items.length && !append) {
    const c = criteria(), narrow = (c.title || c.artist) && !["all", "any"].includes(c.collection);
    status(`No results for that combination (${res.total} found).` + (narrow ? " Looking for a specific record? Try Source: All or Any." : ""));
    return;
  }
  let fresh = res.items.filter(it => !dig.items.some(x => x.doc.id === it.id));
  if (rows > 1) {
    const room = Math.max(0, dig.target - visibleCards().length);
    dig.spare = fresh.slice(room); dig.spareRandom = random;
    fresh = fresh.slice(0, room);
  }
  showRecords(fresh, gen, rows);
  if (rows === 1) $(".results-wrap").scrollTop = 0;
  updateMoreBtn();
  $("#more-wrap").classList.remove("hidden");
  updateStatus(res.total);
  if (rows === 1 && !visibleCards().length) refillSingle(gen);
  if (!fresh.length) topUp(gen);   // nothing new in this batch: try again
}
function showRecords(items, gen, rows) {
  for (const it of items) {
    if (dig.items.some(x => x.doc.id === it.id)) continue;
    const entry = { doc: it, tracks: null, analysis: null };
    dig.items.push(entry);
    markSeen(it.id);
    renderCard(entry);
    if (rows === 1) $("#results").prepend(entry.el);  // newest record on top
    loadTracks(entry, gen);
  }
}

/* ---- "Skip records I've already seen": per search (same criteria), the ids shown so far are kept in
   this browser. A dig leaves them out, digging again (or paging on) to fill up with new ones; once
   every match has been seen, the list for that search starts over. */
const SEEN_KEY = "cd.seen", SEEN_MAX = 20000;
const seenKey = () => JSON.stringify(criteria());
function seenStore() { try { return JSON.parse(localStorage.getItem(SEEN_KEY)) || {}; } catch { return {}; } }
function seenIds(store = seenStore()) { return new Set(store[seenKey()]?.ids || []); }
function writeSeen(store) { try { localStorage.setItem(SEEN_KEY, JSON.stringify(store)); } catch { } }
function markSeen(id) {
  if (!$("#f-unseen").checked) return;
  const store = seenStore(), k = seenKey(), e = store[k] ||= { ids: [] };
  if (e.ids.includes(id)) return;
  e.ids.push(id); e.t = Date.now();
  if (e.ids.length > SEEN_MAX) e.ids = e.ids.slice(-SEEN_MAX);
  // keep the 50 most recent searches
  const keys = Object.keys(store).sort((a, b) => (store[b].t || 0) - (store[a].t || 0));
  writeSeen(Object.fromEntries(keys.slice(0, 50).map(x => [x, store[x]])));
}
function forgetSeen() { const store = seenStore(); store[seenKey()] = { ids: [], t: Date.now() }; writeSeen(store); }
async function skipSeen(res, { random, rows, params, gen }) {
  const seen = seenIds(), onScreen = new Set(dig.items.map(e => e.doc.id));
  const isNew = it => !seen.has(it.id) && !onScreen.has(it.id);
  const fresh = res.items.filter(isNew);
  let skipped = res.items.length - fresh.length;
  const total = res.total;
  // top up: random digs dig again, a search goes on to the next page
  for (let tries = 0; fresh.length < rows && tries < 8 && seen.size + fresh.length < total; tries++) {
    if (!random) {
      if (dig.page * rows >= total) break;
      dig.page++; params.page = dig.page;
    }
    status(`Skipping ${skipped} you've seen, digging for new ones...`);
    let more;
    try { more = await engine.search(params); } catch { break; }
    if (gen !== dig.gen) return null;
    for (const it of more.items) {
      if (isNew(it) && !fresh.some(f => f.id === it.id)) fresh.push(it); else skipped++;
    }
  }
  dig.skipped = (dig.skipped || 0) + skipped;
  if (!fresh.length && total && seen.size >= Math.min(total, SEEN_MAX)) {
    forgetSeen();
    toast(`You've seen all ${total.toLocaleString()} matches for this search. Starting over.`, 6000);
    dig.skipped = 0;
    return res;
  }
  if (!fresh.length) toast("No new records turned up this time. Dig again, or untick \"Skip records I've already seen\".", 6000);
  return { ...res, items: fresh.slice(0, Math.max(rows, 1)) };
}

function status(s) { $("#dig-status").textContent = s; }
function updateStatus(total) {
  const f = sonicFilter();
  const n = dig.items.length;
  if (total != null) dig.total = total;
  if (dig.total == null) return status("");  // nothing dug yet
  const byType = dig.items.filter(i => !typeVisible(i.doc)).length;
  let s = `${(dig.total ?? 0).toLocaleString()} records match the criteria. ${singleMode() ? "Picked one at random" + (n - byType > 1 ? ` (${n - byType} on screen)` : "") : "Showing " + (n - byType)}.${dig.hidden ? ` Hid ${dig.hidden} with no playable audio.` : ""}${$("#f-unseen").checked ? ` ${seenIds().size.toLocaleString()} of them seen so far${dig.skipped ? `, ${dig.skipped} skipped` : ""}.` : ""}${byType ? ` Hid ${byType} by file type.` : ""}${dig.byLength ? ` Left out ${dig.byLength} with no track in the length range.` : ""}`;
  if (f.active) {
    const done = dig.items.filter(i => i.analysis).length;
    const m = dig.items.filter(i => matches(i.analysis, f)).length;
    s += ` Analysed ${done}/${n}, ${m} match tempo/key.`;
  }
  status(s);
}

async function loadTracks(entry, gen) {
  try {
    const it = await trackLimit(() => engine.tracks(entry.doc.id));
    entry.rawTracks = it.tracks;
    applyLength(entry);
    entry.tracks = entry.allTracks;
    if (!entry.saved) pickOneTrack(entry);
  } catch (e) { entry.tracks = []; entry.trackErr = e.message; }
  if (!entry.saved && gen !== dig.gen && !dig.items.includes(entry)) return;
  renderTracks(entry);
  if (entry.saved) return;
  topUp(gen);   // the last record to load decides whether to dig more
  const f = sonicFilter();
  if ((f.active || ($("#f-analyze").checked && engine.caps.analyze)) && entry.tracks.length) analyzeEntry(entry, gen);
}

async function analyzeEntry(entry, gen, track = entry.tracks[0]) {
  const badge = $(".abadge", entry.el);
  badge.textContent = "analysing..."; badge.className = "badge abadge";
  try {
    const a = await analyzeLimit(() => gen !== undefined && gen !== dig.gen
      ? Promise.reject(new Error("cancelled"))
      : engine.analyzeTrack(entry.doc.id, track.preview_file));
    track.analysis = a;
    if (track === entry.tracks[0]) entry.analysis = a;
    renderAnalysis(entry);
    renderTracks(entry);
  } catch (e) {
    badge.textContent = e.message === "cancelled" ? "" : "analysis failed";
  }
  if (gen === dig.gen) { updateStatus(); maybeDigMore(gen); }
}

function maybeDigMore(gen) {
  const f = sonicFilter();
  if (!f.active || !dig.lastRandom) return;
  const pending = dig.items.filter(i => !i.analysis && i.tracks?.length !== 0).length;
  const m = dig.items.filter(i => matches(i.analysis, f)).length;
  const want = singleMode() ? 1 : 6, maxBatches = singleMode() ? 15 : 6;
  if (pending === 0 && m < want && dig.batches < maxBatches && gen === dig.gen) {
    status(`Only ${m} matches so far, digging another crate...`);
    runDig({ random: true, append: true });
  }
}

// "One random track per record": a card shows one track from the record's listing
const oneTrack = () => $("#f-onetrack").checked;
function pickOneTrack(entry, other = false) {
  const all = entry.allTracks || [];
  if (!oneTrack() || all.length < 2 || entry.showAll) { entry.tracks = all; return; }
  let pool = all;
  if (other && entry.tracks.length === 1) pool = all.filter(t => t !== entry.tracks[0]);
  entry.tracks = [pool[Math.floor(Math.random() * pool.length)]];
}
function retrack(entry, other) {
  pickOneTrack(entry, other);
  renderTracks(entry);
  const t = entry.tracks[0];
  entry.analysis = t?.analysis || null;  // card badge follows the track on show
  if (entry.analysis) renderAnalysis(entry);
  else { const b = $(".abadge", entry.el); b.textContent = ""; b.className = "badge abadge hidden"; entry.el.classList.remove("match", "dim"); }
  if (t && !t.analysis && (sonicFilter().active || ($("#f-analyze").checked && engine.caps.analyze))) analyzeEntry(entry, dig.gen, t);
  else updateStatus();
}

function renderCard(entry, container = $("#results")) {
  const d = entry.doc;
  const el = document.createElement("div");
  el.className = "card";
  const lic = d.license ? `<span class="badge lic" title="${esc(d.license_url)}">${esc(d.license)}</span>`
    : `<span class="badge nolic" title="No license stated - check rights before releasing">rights unclear</span>`;
  el.innerHTML = `
    <div class="card-top">
      <img loading="lazy" src="${esc(d.thumb)}" alt="">
      <div>
        <div class="t">${esc(d.title)}</div>
        <div class="c">${esc(d.creator || "Unknown artist")}${d.year ? " &middot; " + esc(d.year) : ""}</div>
        ${d.coverage ? `<div class="c">${esc(d.coverage)}</div>` : ""}
      </div>
    </div>
    <div class="badges">${lic}${(d.types || []).map((t, i) => `<span class="badge ft ft-${t}" title="${t === "mp3" ? "MP3 only (no lossless source)" : "Lossless source; previews play the MP3"}">${(d.type_names || [])[i] || TYPE_LABEL[t]}</span>`).join("")}<span class="badge abadge hidden"></span></div>
    <div class="chips">${d.subjects.map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div>
    <div class="tracks"><div class="track muted">loading tracks...</div></div>
    ${entry.saved ? `<div class="note"><input class="nt" placeholder="Add a note (what caught your ear?)" value="${esc(entry.note || "")}"></div>` : ""}
    <div class="card-foot">
      <button class="an" data-cap="analyze">Analyse</button>
      <button class="sv"></button>
      <a href="${esc(d.url)}" target="_blank" rel="noopener">archive.org &#8599;</a>
    </div>`;
  entry.el = el;
  $$(".chip", el).forEach(c => c.onclick = () => { $("#f-genre").value = c.textContent; runDig({ random: true }); });
  $(".an", el).onclick = () => entry.tracks?.length && analyzeEntry(entry);
  $(".sv", el).onclick = () => toggleSave(entry);
  if (entry.saved) {
    $$(".chip", el).forEach(c => c.onclick = () => { $("#f-genre").value = c.textContent; showView("dig"); runDig({ random: true }); });
    const nt = $(".nt", el);
    nt.onchange = () => engine.savedPut(entry.doc, nt.value)
      .then(() => { const s = saved.list.find(x => x.item.id === entry.doc.id); if (s) s.note = nt.value; toast("Note saved"); })
      .catch(e => toast("Could not save note: " + e.message));
  }
  updateSaveBtn(entry, el);
  if (!entry.saved && !typeVisible(d)) el.classList.add("hidden");
  container.appendChild(el);
}

function renderAnalysis(entry) {
  const a = entry.analysis, b = $(".abadge", entry.el);
  if (!a) return;
  if (entry.saved) { b.className = "badge abadge bpm"; b.textContent = `${a.bpm ? Math.round(a.bpm) + " BPM" : "? BPM"} · ${a.key || "?"}`; return; }
  b.classList.remove("hidden");
  b.className = "badge abadge bpm";
  b.textContent = `${a.bpm ? Math.round(a.bpm) + " BPM" : "? BPM"} · ${a.key || "?"}`;
  const f = sonicFilter();
  const m = matches(a, f);
  entry.el.classList.toggle("match", f.active && m === true);
  entry.el.classList.toggle("dim", f.active && m === false);
  // (an analysis can finish after its card was replaced: don't put a stale card back)
  if (f.active && m === true && !entry.promoted && dig.items.includes(entry)) { entry.promoted = true; $("#results").prepend(entry.el); }
}

function renderTracks(entry) {
  const box = $(".tracks", entry.el);
  if (!entry.tracks.length && !entry.saved) {
    // no playable audio after all (or its file list wouldn't load): drop the card
    entry.el.remove();
    dig.items = dig.items.filter(i => i !== entry);
    if (entry.lenHidden) dig.byLength = (dig.byLength || 0) + 1;
    else dig.hidden = (dig.hidden || 0) + 1;
    updateStatus();
    refillSingle(dig.gen);
    topUp(dig.gen);
    return;
  }
  if (!entry.tracks.length) {
    box.innerHTML = `<div class="track muted">${entry.trackErr ? "error: " + esc(entry.trackErr) : "no playable audio"}</div>`;
    return;
  }
  box.innerHTML = "";
  const all = entry.allTracks || entry.tracks;
  if (oneTrack() && all.length > 1 && !entry.saved) {
    const bar = document.createElement("div");
    bar.className = "onetrack muted small";
    bar.innerHTML = entry.showAll
      ? `All ${all.length} tracks <a href="#" class="ot-one">show one</a>`
      : `1 of ${all.length} tracks <button class="ot-next" title="Pick another track from this record">&#127922;</button> <a href="#" class="ot-all">all</a>`;
    $(".ot-next", bar) && ($(".ot-next", bar).onclick = () => retrack(entry, true));
    $(".ot-all", bar) && ($(".ot-all", bar).onclick = e => { e.preventDefault(); entry.showAll = true; retrack(entry); });
    $(".ot-one", bar) && ($(".ot-one", bar).onclick = e => { e.preventDefault(); entry.showAll = false; retrack(entry, true); });
    box.appendChild(bar);
  }
  entry.tracks.forEach(t => {
    const row = document.createElement("div");
    row.className = "track";
    const a = t.analysis;
    row.innerHTML = `
      <button class="pl" title="Preview">&#9654;</button>
      <span class="n" title="${esc(t.name)}">${esc(t.name)}</span>
      ${t.source_format ? srcBadge(t) : ""}
      ${a ? `<span class="badge bpm">${a.bpm ? Math.round(a.bpm) : "?"}</span><span class="badge key">${esc(a.key || "?")}</span>` : `<button class="ta" data-cap="analyze" title="Detect tempo and key">bpm/key</button>`}
      <span class="muted small">${t.length ? fmtT(t.length).replace(/\.\d+$/, "") : ""}</span>
      <button class="pick primary" data-cap="workbench" title="Download and open on the Workbench">Use</button>`;
    $(".pl", row).onclick = () => playPreview(t.preview_url, t.name, `${entry.doc.creator} · ${entry.doc.year || ""}`);
    $(".ta", row) && ($(".ta", row).onclick = () => analyzeEntry(entry, undefined, t));
    $(".pick", row).onclick = e => pickTrack(entry, t, e.target);
    box.appendChild(row);
  });
}

function srcBadge(t) {
  const fmt = t.source_format, cut = t.source_start != null;
  const cls = /mp3/i.test(fmt) ? "ft-mp3" : /flac|shorten/i.test(fmt) ? "ft-flac" : "ft-wav";
  const lbl = /mp3/i.test(fmt) ? "MP3" : /shorten/i.test(fmt) ? "SHN" : /flac/i.test(fmt) ? (/24/.test(fmt) ? "FLAC 24" : "FLAC") : /aif/i.test(fmt) ? "AIFF" : "WAV";
  const mmss = s => fmtT(s).replace(/\.\d+$/, "");
  const tip = cut ? `Use cuts this track (${mmss(t.source_start)}-${mmss(t.source_end)}) out of the album's ${fmt} file`
    : `Use downloads this file: ${fmt}`;
  return `<span class="badge ft ${cls}" title="${esc(tip)}">${lbl}</span>`;
}

async function pickTrack(entry, track, btn) {
  btn.disabled = true;
  const old = btn.textContent;
  try {
    const meta = await engine.pick(entry.doc, track, j => { btn.textContent = Math.round(j.progress * 100) + "%"; toast(j.message || "Downloading...", 2000); });
    toast("Ready on the Workbench: " + (meta.track || meta.title));
    await bench.open(meta.id);
    showView("bench");
  } catch (e) { toast("Failed: " + e.message, 6000); }
  btn.disabled = false; btn.textContent = old;
}

// remember the last Source across reloads (per-browser convenience)
// remember every search criterion across reloads (per-browser convenience)
const FILTER_IDS = ["f-unseen", "f-collection", "f-medium", "f-genre", "f-country", "f-from", "f-to", "f-len-min", "f-len-max", "f-q", "f-title", "f-artist", "f-licensed", "f-mp3", "f-flac", "f-wav", "f-rows",
  "f-bpm-min", "f-bpm-max", "f-halfdouble", "f-key", "f-mode", "f-analyze", "f-onetrack"];
function saveCriteria() {
  const v = {};
  for (const id of FILTER_IDS) { const el = document.getElementById(id); v[id] = el.type === "checkbox" ? el.checked : el.value; }
  try { localStorage.setItem("cd.criteria", JSON.stringify(v)); } catch { }
}
function restoreCriteria() {
  let v = null;
  try {
    v = JSON.parse(localStorage.getItem("cd.criteria") || "null");
    if (!v) { const s = localStorage.getItem("cd.source"); if (s) v = { "f-collection": s }; }  // older saves: Source only
  } catch { }
  if (!v) return;
  for (const id of FILTER_IDS) {
    const el = document.getElementById(id);
    if (!(id in v)) continue;
    if (el.type === "checkbox") el.checked = !!v[id];
    else if (el.tagName !== "SELECT" || [...el.options].some(o => o.value === v[id])) el.value = v[id];
  }
}
restoreCriteria();
$$(".filters input, .filters select").forEach(el => {
  el.addEventListener("input", saveCriteria);
  el.addEventListener("change", saveCriteria);
});

$("#btn-clear").onclick = () => {
  ["#f-genre", "#f-country", "#f-from", "#f-to", "#f-len-min", "#f-len-max", "#f-q", "#f-title", "#f-artist", "#f-bpm-min", "#f-bpm-max"].forEach(s => $(s).value = "");
  $("#f-key").value = ""; $("#f-mode").value = ""; $("#f-medium").value = "";
  $("#f-licensed").checked = false; $("#f-analyze").checked = false; $("#f-halfdouble").checked = true;
  Object.values(TYPE_IDS).forEach(id => document.getElementById(id).checked = true);
  saveCriteria();
  dig.items.forEach(renderAnalysis); applyTypeFilter();
};

$("#btn-random").onclick = () => runDig({ random: true });
$("#btn-search").onclick = () => runDig({ random: false });
$("#btn-more").onclick = () => runDig({ random: dig.lastRandom, append: true });
$("#f-rows").addEventListener("change", () => { updateMoreBtn(); updateStatus(); });
updateMoreBtn();
$("#btn-surprise").onclick = () => {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  // only well-stocked genres, so a random decade/source on top still finds something
  const genres = GENRES.filter(o => +(o.n || 1e9) >= 300).map(o => o.value);
  const countries = $$("#countries option").map(o => o.value);
  $("#f-genre").value = Math.random() < .7 ? pick(genres) : "";
  $("#f-country").value = Math.random() < .35 ? pick(countries) : "";
  const decade = 1900 + 10 * Math.floor(Math.random() * 8);
  $("#f-from").value = Math.random() < .6 ? decade : "";
  $("#f-to").value = $("#f-from").value ? decade + 9 : "";
  $("#f-q").value = ""; $("#f-title").value = ""; $("#f-artist").value = ""; $("#f-medium").value = "";
  $("#f-collection").value = pick(["78s", "78s", "georgeblood", "lps", "unlocked", "all"]);
  runDig({ random: true });
};
Object.values(TYPE_IDS).forEach(id => document.getElementById(id).addEventListener("change", applyTypeFilter));
["#f-bpm-min", "#f-bpm-max", "#f-key", "#f-mode", "#f-halfdouble"].forEach(s => $(s).addEventListener("change", () => {
  dig.items.forEach(renderAnalysis); updateStatus();
  const f = sonicFilter();
  if (f.active) dig.items.forEach(e => !e.analysis && e.tracks?.length && analyzeEntry(e, dig.gen));
}));
$$(".filters input:not([type=checkbox]):not([id^=f-bpm])").forEach(i => i.addEventListener("keydown", e => { if (e.key === "Enter") runDig({ random: true }); }));

/* ------------------------------------------------------------ workbench */
const bench = {
  ctx: null, buf: null, meta: null, peaks: null, duration: 0,
  region: null, markers: [], src: null, playStart: 0, playOffset: 0, playing: false,
  playhead: 0, loopRegion: false, zoom: 1, drag: null, hitPad: -1,
  edge: 1, follow: true, snap: false, fade: 2, wrap: false, wrapAt: null,   // edge: the region end the arrow keys nudge (0 start, 1 end); follow: scroll along while playing

  async open(pid, keepHistory = false) {
    this.stop();
    const meta = await engine.project(pid);
    const pk = await engine.peaks(pid);
    this.meta = meta; this.peaks = pk.peaks; this.duration = pk.duration;
    this.region = null; this.wrapAt = null; this.edge = 1; this.markers = meta.chop_points ? [...meta.chop_points] : []; this.chopEnd = meta.chop_end ?? null; this.playhead = 0;
    $("#bench-empty").classList.add("hidden"); $("#bench").classList.remove("hidden");
    $("#b-title").textContent = meta.track || meta.title;
    $("#b-sub").innerHTML = (meta.local ? `Your file &middot; <span class="mono">${esc(meta.source_file || meta.title)}</span>`
      : `${esc(meta.creator)} &middot; ${esc(meta.title)} ${meta.year ? "&middot; " + esc(meta.year) : ""} &middot; <a href="${esc(meta.url)}" target="_blank" rel="noopener" style="color:var(--accent)">source</a>`) +
      (meta.source_note ? ` <span class="muted small" title="Why this isn't the lossless original">&middot; ${esc(meta.source_note)}</span>` : "");
    $("#b-badges").innerHTML = `
      <span class="badge bpm">${meta.bpm ? meta.bpm.toFixed(1) + " BPM" : "? BPM"}</span>
      <span class="badge key">${esc(meta.key || "?")}</span>
      <span class="badge">${fmtT(meta.duration)}</span>
      ${meta.local ? `<span class="badge">your file</span>` : meta.license ? `<span class="badge lic">${esc(meta.license)}</span>` : `<span class="badge nolic">rights unclear</span>`}`;
    this.ctx ||= new AudioContext();
    const ab = await engine.audio(pid);
    this.buf = await this.ctx.decodeAudioData(ab);
    this.renderOutputs();
    this.resize();
    this.showAll();
    this.renderPads();
    if (!keepHistory) hist.reset(meta);
  },

  // ---------- drawing (view window [view0, view1] seconds; waveform cached offscreen)
  view0: 0, view1: 0, waveCache: null,
  span() { return Math.max(1e-3, this.view1 - this.view0); },
  setView(a, b) {
    const minSpan = 0.05;
    let span = Math.min(this.duration, Math.max(minSpan, b - a));
    a = Math.max(0, Math.min(a, this.duration - span));
    this.view0 = a; this.view1 = a + span;
    this.zoom = this.duration / span;
    const zs = $("#t-zoom");
    zs.value = Math.round(Math.log2(this.zoom) * 100);
    const pan = $("#t-pan");
    pan.max = 1000; pan.value = this.duration > span ? Math.round(1000 * a / (this.duration - span)) : 0;
    pan.disabled = this.duration <= span * 1.0001;
    this.waveCache = null;
    this.draw();
  },
  zoomTo(zoom, center = (this.view0 + this.view1) / 2) {
    const span = this.duration / Math.max(1, zoom);
    this.setView(center - span / 2, center + span / 2);
  },
  zoomToRegion() {
    if (!this.region) return toast("Drag on the waveform to select a region first");
    const [a, b] = this.region, pad = (b - a) * 0.05;
    this.setView(a - pad, b + pad);
  },
  showAll() { this.setView(0, this.duration); },
  resize() {
    const c = $("#wave"), wrap = $(".wave-wrap");
    if (!wrap.clientWidth) return;
    const w = Math.max(wrap.clientWidth - 2, 200);
    c.style.width = w + "px";
    c.width = w * devicePixelRatio; c.height = 180 * devicePixelRatio;
    if (!this.view1) this.view1 = this.duration;
    this.waveCache = null;
    this.draw();
  },
  x2t(x) { return this.view0 + x / $("#wave").clientWidth * this.span(); },
  t2x(t) { return (t - this.view0) / this.span() * $("#wave").clientWidth; },
  // Wrap draws the region rolled round, so a moment of the track shows up somewhere else in the region.
  // shown: where the track's time t is drawn; srcT: which time of the track is drawn at t. (Markers and playhead are track times.)
  rolled() { return this.region ? this.startPt() - this.region[0] : 0; },
  shown(t) { const o = this.rolled(); return o && t >= this.region[0] && t < this.region[1] ? wrapLoop(t - o, this.region) : t; },
  srcT(t) { const o = this.rolled(); return o && t >= this.region[0] && t < this.region[1] ? wrapLoop(t + o, this.region) : t; },
  joinT() { const o = this.rolled(); return o ? this.region[1] - o : this.region[0]; },  // where the sample's old end meets its old front
  renderWave(W, H) {
    const off = document.createElement("canvas");
    off.width = W; off.height = H;
    const g = off.getContext("2d"), mid = H / 2;
    g.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--wave");
    if (this.buf) {
      // min/max straight from the decoded audio: sharp at any zoom
      const ch = [...Array(this.buf.numberOfChannels).keys()].map(i => this.buf.getChannelData(i));
      const sr = this.buf.sampleRate, len = ch[0].length;
      const s0 = this.view0 * sr, per = this.span() * sr / W;
      const step = Math.max(1, Math.floor(per / 256));
      const off = Math.round(this.rolled() * sr), [r0, r1] = off ? this.region.map(t => Math.round(t * sr)) : [0, 0];
      for (let x = 0; x < W; x++) {
        let a = Math.max(0, Math.floor(s0 + x * per)), b = Math.min(len, Math.max(a + 1, Math.floor(s0 + (x + 1) * per)));
        if (off && a >= r0 && a < r1) { const w = b - a; a += off; if (a >= r1) a -= r1 - r0; b = Math.min(r1, a + w); }
        let lo = 0, hi = 0;
        for (const d of ch) for (let i = a; i < b; i += step) { const v = d[i]; if (v < lo) lo = v; else if (v > hi) hi = v; }
        const top = mid - hi * mid * .95, bot = mid - lo * mid * .95;
        g.fillRect(x, top, 1, Math.max(1, bot - top));
      }
    } else if (this.peaks) {
      const n = this.peaks.length;
      for (let x = 0; x < W; x++) {
        const t0 = this.x2t(x / devicePixelRatio), t1 = this.x2t((x + 1) / devicePixelRatio);
        const i0 = Math.floor(t0 / this.duration * n), i1 = Math.max(i0 + 1, Math.floor(t1 / this.duration * n));
        let p = 0; for (let i = i0; i < i1 && i < n; i++) p = Math.max(p, this.peaks[i]);
        const h = Math.max(1, p * mid * .95);
        g.fillRect(x, mid - h, 1, h * 2);
      }
    }
    return off;
  },
  draw() {
    const c = $("#wave"); if (!this.peaks || !c.width) return;
    const g = c.getContext("2d"), W = c.width, H = c.height, dpr = devicePixelRatio;
    g.clearRect(0, 0, W, H);
    const css = getComputedStyle(document.documentElement);
    if (this.region) {
      g.fillStyle = "rgba(240,162,59,.14)";
      const a = this.t2x(this.region[0]) * dpr, b = this.t2x(this.region[1]) * dpr;
      g.fillRect(a, 0, b - a, H);
    }
    const roll = this.rolled() ? [...this.region, this.wrapAt].join() : "";
    if (!this.waveCache || this.waveCache.width !== W || this.waveCache.roll !== roll) { this.waveCache = this.renderWave(W, H); this.waveCache.roll = roll; }
    g.drawImage(this.waveCache, 0, 0);
    // markers
    this.markers.forEach((m, i) => {
      const x = this.t2x(this.shown(m)) * dpr;
      if (x < -16 * dpr || x > W) return;
      g.fillStyle = i === this.hitPad ? "#fff" : css.getPropertyValue("--accent2");
      g.fillRect(x, 0, 1.5 * dpr, H);
      g.fillRect(x, 0, 16 * dpr, 13 * dpr);
      g.fillStyle = "#fff"; g.font = `${10 * dpr}px Segoe UI`;
      g.fillText(String(i + 1), x + 2 * dpr, 10 * dpr);
    });
    // region start/end grab handles (tabs at the bottom; chop markers have theirs at the top)
    if (this.region) {
      const acc = css.getPropertyValue("--accent"), hw = 7 * dpr, hh = 30 * dpr;
      this.region.forEach((t, edge) => {
        const x = this.t2x(t) * dpr;
        if (x < -hw || x > W + hw) return;
        g.fillStyle = acc;
        g.fillRect(x - dpr, 0, 2 * dpr, H);
        const hx = edge ? x : x - 2 * hw;  // start tab hangs left, end tab hangs right
        const active = this.edge === edge;  // white = the end the arrow keys move
        g.fillStyle = active ? "#fff" : acc;
        g.beginPath(); g.roundRect(hx, H - hh, 2 * hw, hh, edge ? [0, 5 * dpr, 5 * dpr, 0] : [5 * dpr, 0, 0, 5 * dpr]); g.fill();
        g.fillStyle = "rgba(27,19,9,.75)";
        for (const dx of [-2.5, 0.5, 3.5]) g.fillRect(hx + hw + (dx - 0.5) * dpr, H - hh + 9 * dpr, 1 * dpr, hh - 18 * dpr);
      });
    }
    // Wrap: the join, where the sample's old end meets its old front (drag it to roll the waveform)
    if (this.region && this.wrap) {
      const x = this.t2x(this.joinT()) * dpr, hh = 30 * dpr;
      g.fillStyle = "#7fd1ff";
      g.fillRect(x - dpr, 0, 2 * dpr, H);
      g.beginPath(); g.roundRect(x, (H - hh) / 2, 14 * dpr, hh, [0, 5 * dpr, 5 * dpr, 0]); g.fill();
      g.fillStyle = "#10202b"; g.font = `bold ${10 * dpr}px Segoe UI`; g.fillText("\u2194", x + 2 * dpr, H / 2 + 4 * dpr);
    }
    // playhead
    g.fillStyle = "#fff";
    g.fillRect(this.t2x(this.shown(this.playhead)) * dpr, 0, 1 * dpr, H);
    $("#t-pos").textContent = fmtT(this.shown(this.playhead));
    updateSentUI();
    $("#t-region").textContent = this.region ? `region ${fmtMs(this.region[0])} - ${fmtMs(this.region[1])} (${(this.region[1] - this.region[0]).toFixed(3)}s${this.meta?.bpm ? ", " + ((this.region[1] - this.region[0]) * this.meta.bpm / 60).toFixed(1) + " beats" : ""})${this.startPt() > this.region[0] ? ` starts ${(this.startPt() - this.region[0]).toFixed(3)}s in` : ""}` : "";
  },

  // ---------- playback
  play(from = this.playhead, to = null) {
    if (!this.buf) return;
    preview.pause();
    this.stop(true);
    if (this.ctx.state === "suspended") this.ctx.resume();
    const s = this.ctx.createBufferSource();
    s.buffer = this.buf; s.connect(this.ctx.destination);
    s.start(0, from, to ? to - from : undefined);
    this.run(s, this.ctx.currentTime, from, null, false);
  },
  // Play the region once or looped, as it will be exported: from its start point (Wrap), with the micro fades.
  // at/when: carry on from that spot of the track at that moment (swaps the loop that's playing without a gap).
  playRegion(loop, at = null, when = null) {
    if (!this.buf || !this.region) return;
    preview.pause();
    if (this.ctx.state === "suspended") this.ctx.resume();
    const [a, b] = this.region, p = this.startPt(), len = b - a, fade = this.fadeMs();
    const t0 = at == null ? p : wrapLoop(at, [a, b]), into = wrapLoop(t0 - p, [0, len]);
    const s = this.ctx.createBufferSource(), start = when ?? this.ctx.currentTime;
    if (fade && len <= 60) { s.buffer = this.regionBuffer(a, b, p, fade); s.loop = loop; s.start(start, into); }  // (too long to copy: play it unfaded)
    else {  // a looping source runs over the end into the front, which is just what Wrap does
      s.buffer = this.buf; s.loop = true; s.loopStart = a; s.loopEnd = b;
      loop ? s.start(start, t0) : s.start(start, t0, len - into);
    }
    s.connect(this.ctx.destination);
    if (when != null && this.src) { try { this.src.stop(when); } catch { } } else this.stop(true);
    this.run(s, start, t0, [a, b], loop, len - into);
  },
  regionBuffer(a, b, p, fadeMs) {
    const sr = this.buf.sampleRate, i0 = Math.round(a * sr), n = Math.max(1, Math.min(this.buf.length, Math.round(b * sr)) - i0);
    const off = Math.round((p - a) * sr) % n, out = this.ctx.createBuffer(this.buf.numberOfChannels, n, sr);
    for (let c = 0; c < this.buf.numberOfChannels; c++)
      out.copyToChannel(wrapFade(this.buf.getChannelData(c).subarray(i0, i0 + n), off, Math.round(sr * fadeMs / 1000)), c);
    return out;
  },
  run(s, startAt, offset, span, loop, left = Infinity) {  // s is the source that's playing now: follow it with the playhead
    s.onended = () => { if (this.src === s) { this.playing = false; $("#t-play").innerHTML = "&#9654; Play"; this.hitPad = -1; this.draw(); } };
    this.src = s; this.playing = true; this.playStart = startAt; this.playOffset = offset;
    this.loopSpan = loop ? span : null;
    $("#t-play").innerHTML = "&#9632; Stop";
    const tick = () => {
      if (!this.playing || this.src !== s) return;
      let gone = this.ctx.currentTime - this.playStart;
      if (!loop) gone = Math.min(gone, left - 1e-4);
      let t = this.playOffset + gone;
      if (span) t = wrapLoop(t, this.loopSpan || span);
      this.playhead = Math.max(0, Math.min(t, this.duration));
      const at = this.shown(this.playhead);
      if (this.follow && !this.drag && this.zoom > 1.001 && (at > this.view1 || at < this.view0)) {
        const sp = this.span(); this.setView(at - sp * 0.05, at + sp * 0.95);
      }
      this.draw();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  },
  // ---------- wrap: the sample starts at startPt() and runs over the region's end into its front
  startPt() { return this.region && this.wrap && this.wrapAt > this.region[0] && this.wrapAt < this.region[1] ? this.wrapAt : this.region?.[0] ?? 0; },
  fadeMs() { return this.snap ? this.fade : 0; },
  cutOpts() { return { wrap: this.region ? this.startPt() - this.region[0] : 0, fade_ms: this.fadeMs() }; },  // for export, send and crop
  nudgeWrap(right) {  // roll the waveform right (+) or left (-) by this many seconds
    if (this.drag) return;
    const by = -right;  // the waveform moves right when the sample starts earlier
    this.region ||= [0, this.duration];  // nothing selected: the whole track is the sample
    const [a, b] = this.region, len = b - a, p = this.startPt();
    if (len < 0.02) return;
    const from = p + by < a ? p + len : p + by >= b ? p - len : p;  // over the edge: carry on from the other side
    let t = this.snap ? this.nextZero(from, by) : from + by;
    if (t < a || t >= b) t = a;
    this.wrapAt = t;
    if (this.playing && this.loopSpan) this.playRegion(true);  // start over, to hear the new start
    this.draw();
  },
  // ---------- snap to zero-crossing
  // Is sample i a zero-crossing (of the left+right mix)? rising: only upward ones, so a loop's end runs into its
  // start in the same direction. Digital silence counts.
  isZero(i, rising) {
    const L = this.buf.getChannelData(0), R = this.buf.numberOfChannels > 1 ? this.buf.getChannelData(1) : L;
    const a = L[i - 1] + R[i - 1], b = L[i] + R[i], q = 6e-5;
    return (Math.abs(a) < q && Math.abs(b) < q) || (a < 0 && b >= 0) || (!rising && a > 0 && b <= 0);
  },
  // nearest zero-crossing to t, or t itself if there's none close by
  toZero(t, rising = true, reach = rising ? 0.02 : 0.01) {
    if (!this.buf) return t;
    const sr = this.buf.sampleRate, n = this.buf.length, c = Math.round(t * sr), max = Math.round(reach * sr);
    if (c <= 0 || c >= n) return t;  // the very start and end of the track stay put
    for (let k = 0; k <= max; k++) {
      if (c - k > 0 && this.isZero(c - k, rising)) return (c - k) / sr;
      if (c + k < n && this.isZero(c + k, rising)) return (c + k) / sr;
    }
    return t;
  },
  // first zero-crossing at least |by| away from t in that direction (for the arrow keys), or t + by if there's none
  nextZero(t, by) {
    const sr = this.buf.sampleRate, n = this.buf.length, dir = Math.sign(by), max = Math.round(0.05 * sr);
    for (let i = Math.round((t + by) * sr), k = 0; k <= max && i > 0 && i < n; k++, i += dir) if (this.isZero(i, true)) return i / sr;
    return t + by;
  },
  snapT(t, rising = true) { return this.snap ? this.toZero(t, rising) : t; },
  snapMarkers() { if (this.snap) this.markers = [...new Set(this.markers.map(m => this.toZero(m, false)))].sort((a, b) => a - b); },
  // move the loop points of the loop that's playing, without restarting it
  retimeLoop() {
    if (!this.playing || !this.loopSpan || !this.src || !this.region) return;
    const now = this.ctx.currentTime, [a, b] = this.region;
    const t = wrapLoop(this.playOffset + (now - this.playStart), this.loopSpan);
    if (this.src.buffer !== this.buf || this.fadeMs()) { this.playRegion(true, t + 0.015, now + 0.015); return; }  // faded copy: swap it
    this.src.loopStart = a; this.src.loopEnd = b;
    this.loopSpan = [a, b]; this.playStart = now; this.playOffset = wrapLoop(t, this.loopSpan);
  },
  nudge(by) {
    if (!this.region || this.drag) return;
    const r = this.region, gap = 0.01, t = this.snap ? this.nextZero(r[this.edge], by) : r[this.edge] + by;
    if (this.snap && (this.edge ? t < r[0] + gap : t > r[1] - gap)) return;  // no room for another zero-crossing
    r[this.edge] = this.edge ? Math.min(this.duration, Math.max(r[0] + gap, t)) : Math.max(0, Math.min(r[1] - gap, t));
    this.retimeLoop(); this.renderPads(); this.draw();
  },
  pickEdge(edge) {  // choose which end the arrow keys move, and bring it into view
    if (!this.region || this.drag) return;
    this.edge = edge;
    const t = this.region[edge], sp = this.span();
    if (t < this.view0 || t > this.view1) this.setView(t - sp / 2, t + sp / 2); else this.draw();
  },
  stop(keep) {
    if (this.src) { try { this.src.stop(); } catch { } this.src = null; }
    this.playing = false;
    if (!keep) { $("#t-play").innerHTML = "&#9654; Play"; }
  },
  playPad(i) {
    const pts = this.markers;
    if (i >= pts.length) return;
    const end = pts[i + 1] ?? this.lastEnd(pts[i]);
    this.hitPad = i;
    this.play(pts[i], end);
    const pad = $$(".pad")[i];
    if (pad) { pad.classList.add("hit"); setTimeout(() => pad.classList.remove("hit"), 150); }
  },

  lastEnd(t) {
    for (const e of [this.region?.[1], this.chopEnd]) if (e && e > t) return e;
    return this.duration;
  },
  renderPads() {
    const box = $("#pads"); box.innerHTML = "";
    const keys = "1234qwerasdfzxcv";
    this.markers.forEach((m, i) => {
      const end = this.markers[i + 1] ?? this.lastEnd(m);
      const p = document.createElement("div");
      p.className = "pad";
      p.innerHTML = `<b>${i + 1}</b><span>${(end - m).toFixed(2)}s ${keys[i] ? "[" + keys[i] + "]" : ""}</span>`;
      p.onpointerdown = e => { e.preventDefault(); this.playPad(i); };
      box.appendChild(p);
    });
  },

  renderOutputs() {
    const m = this.meta;
    renderSent();
    const co = $("#c-out");
    co.innerHTML = m.chops?.length ? `<div>${m.chops.length} chops exported. <a href="#" id="c-open" class="pc-only" data-cap="openFolder">Open folder</a></div>` : "";
    $("#c-open") && ($("#c-open").onclick = e => { e.preventDefault(); engine.openFolder(m.id); });
    const so = $("#s-out"); so.innerHTML = "";
    const sel = $("#m-source"); const prev = sel.value;
    sel.innerHTML = `<option value="mix">Full mix</option>`;
    for (const [set, stems] of Object.entries(m.stems || {})) {
      const norm = m.stems_norm?.[set];
      const head = document.createElement("div");
      head.className = "stem-head";
      head.innerHTML = `<span class="muted small">${esc(set)}</span>` + (norm
        ? `<span class="badge norm" title="Each stem was brought up to full level on its own">Normalised</span>`
        : `<button class="small s-normset" title="Bring each stem in this set up to full level on its own">Normalise</button>`);
      so.appendChild(head);
      $(".s-normset", head) && ($(".s-normset", head).onclick = async ev => {
        ev.target.disabled = true; ev.target.textContent = "Normalising…";
        try {
          const r = await engine.normalizeStems(m.id, set);
          bench.meta = r.meta; bench.renderOutputs();
          toast(`Normalised ${set}`);
        } catch (e) { toast("Normalise failed: " + e.message); ev.target.disabled = false; ev.target.textContent = "Normalise"; }
      });
      for (const [name, url] of Object.entries(stems)) {
        sel.insertAdjacentHTML("beforeend", `<option value="${esc(url)}">${esc(set)} / ${esc(name)}</option>`);
        const g = norm?.[name], play = norm && !url.startsWith("blob:") ? url + "?n=1" : url;  // new query so the browser fetches the louder file
        const gain = !norm ? "" : g == null ? `<span class="muted small" title="Near-silent, left alone">silent</span>` : `<span class="muted small" title="Gain applied">${g >= 0 ? "+" : ""}${g} dB</span>`;
        const line = document.createElement("div");
        line.className = "line";
        line.innerHTML = `<button class="pl">&#9654;</button><span class="n">${esc(name)}</span>${gain}<a href="${esc(play)}" download="${esc(m.stem_files?.[set]?.[name] || "")}">wav</a><button class="mid">MIDI</button>`;
        $(".pl", line).onclick = () => playPreview(play, `${m.track || m.title} - ${name}`, set);
        $(".mid", line).onclick = () => { sel.value = url; $("#m-run").click(); };
        so.appendChild(line);
      }
    }
    if ([...sel.options].some(o => o.value === prev)) sel.value = prev;
    const mo = $("#m-out"); mo.innerHTML = "";
    for (const mi of m.midi || []) {
      mo.insertAdjacentHTML("beforeend", `<div class="line"><span class="n">${esc(mi.name)}</span><span class="muted small">${mi.notes} notes</span><a href="${esc(mi.url)}" download="${esc(mi.name)}">.mid</a></div>`);
    }
  },
};

const wrapLoop = (t, [a, b]) => { const n = b - a; return a + (((t - a) % n) + n) % n; };
// roll one channel so it starts `off` samples in, then fade both ends and the join (same as wrap_fade in processing.py)
function wrapFade(ch, off, fade) {
  const n = ch.length, out = new Float32Array(n);
  out.set(ch.subarray(off)); out.set(ch.subarray(0, off), n - off);
  const cuts = off ? [0, n - off, n] : [0, n];
  for (let c = 0; c + 1 < cuts.length; c++) {
    const a = cuts[c], b = cuts[c + 1], f = Math.min(fade, Math.floor((b - a) / 4));
    for (let k = 0; k < f; k++) { out[a + k] *= k / f; out[b - 1 - k] *= k / f; }
  }
  return out;
}
const fmtMs = t => { const ms = Math.round(t * 1000), s = ms % 60000; return `${Math.floor(ms / 60000)}:${(s / 1000).toFixed(3).padStart(6, "0")}`; };

// waveform mouse + touch (pointer events cover both)
const wave = $("#wave");
const nearMarker = (x, slop = 6) => bench.markers.findIndex(m => Math.abs(bench.t2x(bench.shown(m)) - x) < slop);
const dropMarker = mi => { bench.markers.splice(mi, 1); bench.renderPads(); bench.draw(); hist.commit("remove chop"); };

/* ---- Undo / Redo for everything on the Workbench: region, chop markers, Wrap, and delete/crop of the audio.
   Each action ends with hist.commit(label), which saves how things were before it (if anything changed).
   Older audio is kept by the engine under its rev number (meta.versions). */
const hist = {
  undo: [], redo: [], now: null, label: "", at: 0,
  snap() {
    const b = bench;
    return { region: b.region && [...b.region], markers: [...b.markers], chopEnd: b.chopEnd ?? null, wrap: b.wrap,
      wrapAt: b.rolled() ? b.wrapAt : null, rev: b.meta?.rev || 0, edge: b.edge, view: [b.view0, b.view1] };
  },
  key: ({ edge, view, ...s }) => JSON.stringify(s),   // what counts as a change
  reset(meta) {  // a track was opened: earlier deletes and crops can still be undone
    const cur = meta.rev || 0, name = op => op === "crop" ? "crop" : "delete audio";
    const vs = meta.versions || (meta.undo ? [{ rev: cur - 1, ...meta.undo }] : []), made = meta.made ?? meta.undo?.op;
    const state = v => ({ region: null, markers: v.chop_points || [], chopEnd: v.chop_end ?? null, wrap: false, wrapAt: null, rev: v.rev, edge: 1, view: null });
    const older = vs.filter(v => v.rev < cur), newer = vs.filter(v => v.rev > cur);
    this.undo = older.map((v, i) => ({ state: state(v), label: name(older[i + 1] ? older[i + 1].made : made) }));
    this.redo = newer.map(v => ({ state: state(v), label: name(v.made) })).reverse();
    this.now = this.snap(); this.label = ""; this.ui();
  },
  commit(label, merge = false) {  // merge: quick repeats of the same thing (held arrow key) are one step
    if (!this.now) return;
    const s = this.snap();
    if (this.key(s) === this.key(this.now)) { this.now = s; return; }
    if (!(merge && label === this.label && Date.now() - this.at < 1000)) this.undo.push({ state: this.now, label });
    if (this.undo.length > 200) this.undo.shift();
    this.now = s; this.redo = []; this.label = label; this.at = Date.now();
    this.ui();
  },
  forget(meta) {  // audio the engine no longer keeps can't come back
    const have = new Set([meta.rev || 0, ...(meta.versions || []).map(v => v.rev)]);
    this.undo = this.undo.filter(e => have.has(e.state.rev)); this.ui();
  },
  async step(dir) {
    if (editing || bench.drag || !bench.buf || !this.now) return;
    this.commit("change");
    const [from, to] = dir < 0 ? [this.undo, this.redo] : [this.redo, this.undo], e = from.at(-1);
    if (!e) return toast(dir < 0 ? "Nothing to undo" : "Nothing to redo", 1500);
    editing = true;
    try {
      const s = e.state, was = { ...this.now, view: [bench.view0, bench.view1] };
      if (s.rev !== was.rev) {
        const meta = await engine.restoreAudio(bench.meta.id, { rev: s.rev, markers: was.markers, chop_end: was.chopEnd });
        await bench.open(meta.id, true);
        if (s.view) bench.setView(...s.view);
      }
      from.pop(); to.push({ state: was, label: e.label });
      this.apply(s, was);
      toast(`${dir < 0 ? "Undid" : "Redid"}: ${e.label}`, 1500);
    } catch (err) { toast(`Couldn't ${dir < 0 ? "undo" : "redo"}: ${err.message}`, 6000); }
    editing = false; this.ui();
  },
  apply(s, was) {
    const b = bench;
    b.region = s.region && [...s.region]; b.markers = [...s.markers]; b.chopEnd = s.chopEnd; b.edge = s.edge;
    b.wrap = s.wrap; b.wrapAt = s.wrapAt; $("#t-wrap").checked = s.wrap;
    if (b.playing && b.loopSpan && String([s.region, s.wrapAt]) !== String([was.region, was.wrapAt])) b.region ? b.playRegion(true) : b.stop();
    b.renderPads(); b.draw();
    this.now = this.snap(); this.label = "";
  },
  ui() {
    for (const [id, list, word, keys] of [["#t-undo", this.undo, "Undo", "Ctrl+Z"], ["#t-redo", this.redo, "Redo", "Ctrl+Y"]]) {
      const b = $(id); b.disabled = !list.length;
      b.title = list.length ? `${word}: ${list.at(-1).label} (${keys})` : `Nothing to ${word.toLowerCase()} (${keys})`;
    }
  },
};
// region start/end handles: the tab at the bottom, or the edge line itself
function nearEdge(x, y, touch, onlyTab = false) {
  if (!bench.region) return -1;
  const H = wave.clientHeight, tabW = 14, slop = touch ? 10 : 3, line = touch ? 12 : 4;
  for (const edge of [1, 0]) {
    const ex = bench.t2x(bench.region[edge]);
    const inTab = y >= H - 30 - slop && (edge ? x >= ex - slop && x <= ex + tabW + slop : x >= ex - tabW - slop && x <= ex + slop);
    if (inTab || (!onlyTab && Math.abs(x - ex) <= line)) return edge;
  }
  return -1;
}
// the Wrap tab, halfway down
const nearStart = (x, y, touch) => {
  if (!bench.region || !bench.wrap) return false;
  const s = touch ? 10 : 3, dx = x - bench.t2x(bench.joinT());
  return dx >= -s && dx <= 14 + s && Math.abs(y - wave.clientHeight / 2) <= 15 + s;
};
// hold the middle button and move left/right to scroll the waveform
wave.addEventListener("mousedown", e => { if (e.button === 1) e.preventDefault(); });  // no browser autoscroll
wave.addEventListener("pointerdown", e => {
  if (e.button === 1 && bench.buf) {
    e.preventDefault();
    bench.drag = { pan: true, cx: e.clientX, v0: bench.view0, span: bench.span() };
    wave.setPointerCapture(e.pointerId); wave.style.cursor = "grabbing";
    return;
  }
  if (e.button !== 0 || !bench.buf) return;
  const touch = e.pointerType !== "mouse";
  const x = e.offsetX, mi = nearMarker(x, touch ? 16 : 6);
  if (nearStart(x, e.offsetY, touch) && !e.shiftKey) {
    bench.drag = { start: true, join: bench.joinT(), x0: x, moved: false };
    wave.setPointerCapture(e.pointerId);
    return;
  }
  let edge = nearEdge(x, e.offsetY, touch, true);           // a grab tab wins over everything
  if (edge < 0 && mi < 0) edge = nearEdge(x, e.offsetY, touch);  // then the edge line, if no chop marker is there
  if (edge >= 0 && !e.shiftKey) {
    bench.drag = { edge, x0: x, moved: false }; bench.edge = edge;
    wave.setPointerCapture(e.pointerId); bench.draw();
    return;
  }
  bench.drag = mi >= 0 && !e.shiftKey ? { marker: mi, x0: x } : { x0: x, moved: false };
  bench.drag.add = e.shiftKey || $("#t-tapchop").checked;
  wave.setPointerCapture(e.pointerId);
  if (touch && mi >= 0) {  // hold a marker to remove it
    bench.drag.hold = setTimeout(() => {
      if (bench.drag?.marker === mi && !bench.drag.moved) { bench.drag = null; dropMarker(mi); navigator.vibrate?.(30); }
    }, 550);
  }
});
wave.addEventListener("pointermove", e => {
  const d = bench.drag;
  if (!d) {  // hover cursor (mouse only)
    if (e.pointerType === "mouse" && bench.buf)
      wave.style.cursor = nearStart(e.offsetX, e.offsetY) || nearEdge(e.offsetX, e.offsetY, false) >= 0 ? "ew-resize" : nearMarker(e.offsetX) >= 0 ? "grab" : "";
    return;
  }
  if (d.pan) {  // the waveform follows the mouse
    const a = d.v0 - (e.clientX - d.cx) / wave.clientWidth * d.span;
    bench.setView(a, a + d.span);
    return;
  }
  const r = wave.getBoundingClientRect();
  const x = Math.max(0, Math.min(r.width, e.clientX - r.left));
  if (Math.abs(x - d.x0) > (e.pointerType === "mouse" ? 3 : 8)) { d.moved = true; clearTimeout(d.hold); }
  if (!d.moved) return;
  if (d.start) {
    const [a, b] = bench.region;  // the waveform follows the mouse, round and round
    bench.wrapAt = bench.snapT(wrapLoop(a - (d.join - a) - (bench.x2t(x) - bench.x2t(d.x0)), [a, b]));
  } else if (d.edge !== undefined) {
    const t = bench.snapT(Math.max(0, Math.min(bench.duration, bench.x2t(x))));
    bench.region[d.edge] = t;
    if (bench.region[0] > bench.region[1]) { bench.region.reverse(); d.edge = bench.edge = 1 - d.edge; }  // dragged past the other edge
  } else if (d.marker !== undefined) { bench.markers[d.marker] = bench.snapT(bench.srcT(bench.x2t(x)), false); }
  else { const a = bench.x2t(Math.min(x, d.x0)), b = bench.x2t(Math.max(x, d.x0)); bench.region = [bench.snapT(a), bench.snapT(b)]; bench.wrapAt = null; bench.edge = 1; }
  bench.draw();
});
const endDrag = e => {
  const d = bench.drag; if (!d) return;
  finishDrag(e);
  if (!d.pan) hist.commit(d.start ? "roll" : d.edge !== undefined ? "move region end" : d.marker !== undefined ? "move chop" : d.moved ? "select region" : "add chop");
};
const finishDrag = e => {
  const d = bench.drag; bench.drag = null; clearTimeout(d.hold);
  if (d.pan) { wave.style.cursor = ""; return; }
  if (e.type === "pointercancel") { bench.draw(); return; }
  const r = wave.getBoundingClientRect(), x = e.clientX - r.left;
  if (d.start) {
    if (d.moved && bench.playing && bench.loopSpan) bench.playRegion(true);
    bench.draw(); return;
  }
  if (d.edge !== undefined) {
    if (!d.moved) { bench.draw(); return; }  // just a click: picks this end for the arrow keys
    if (bench.region[1] - bench.region[0] < 0.01) bench.region = null;  // squeezed to nothing
    bench.renderPads(); bench.draw();
    if (bench.playing && bench.loopSpan && bench.region) bench.playRegion(true);  // keep looping the new span
    return;
  }
  if (d.marker !== undefined) {
    bench.markers.sort((a, b) => a - b); bench.renderPads(); bench.draw();
    if (!d.moved) bench.playPad(bench.markers.indexOf(bench.markers[d.marker]));
    return;
  }
  if (!d.moved) {
    const t = bench.srcT(bench.x2t(x));
    if (d.add) { bench.markers.push(bench.snapT(t, false)); bench.markers.sort((a, b) => a - b); bench.renderPads(); bench.draw(); }
    else if (bench.rolled() && t >= bench.region[0] && t < bench.region[1]) { bench.playhead = t; bench.playRegion(false, t); }  // to the end of the rolled sample
    else { bench.playhead = t; bench.play(t); }
  } else {
    if (bench.region && bench.region[1] <= bench.region[0]) bench.region = null;  // both ends snapped to the same spot
    bench.renderPads(); bench.draw();
  }
};
wave.addEventListener("pointerup", endDrag);
wave.addEventListener("pointercancel", endDrag);
wave.addEventListener("contextmenu", e => {
  e.preventDefault();
  const mi = nearMarker(e.offsetX);
  if (mi >= 0 && !bench.drag) dropMarker(mi);
});
window.addEventListener("resize", () => bench.resize());
window.addEventListener("keydown", e => {
  if (!$("#view-bench").classList.contains("active") || ["INPUT", "SELECT"].includes(e.target.tagName)) return;
  if (e.code === "Space") { e.preventDefault(); playStop(); return; }
  if ((e.key === "Delete" || e.key === "Backspace") && bench.region) { e.preventDefault(); editAudio("delete"); return; }
  if ((e.ctrlKey || e.metaKey) && !e.altKey && ["z", "y"].includes(e.key.toLowerCase())) {
    e.preventDefault(); hist.step(e.key.toLowerCase() === "y" || e.shiftKey ? 1 : -1); return;
  }
  if (bench.wrap && bench.buf && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    e.preventDefault(); bench.nudgeWrap((e.key === "ArrowLeft" ? -1 : 1) * (e.shiftKey ? 0.01 : 0.001)); hist.commit("roll", true); return;
  }
  if (bench.region && !e.ctrlKey && !e.metaKey && !e.altKey) {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {  // fine nudge: 1 ms, Shift 10 ms
      e.preventDefault(); bench.nudge((e.key === "ArrowLeft" ? -1 : 1) * (e.shiftKey ? 0.01 : 0.001)); hist.commit(bench.edge ? "nudge region end" : "nudge region start", true); return;
    }
    if (e.key === "[" || e.key === "]") { e.preventDefault(); bench.pickEdge(e.key === "]" ? 1 : 0); return; }
  }
  const i = "1234qwerasdfzxcv".indexOf(e.key.toLowerCase());
  if (i >= 0 && !e.repeat && !e.ctrlKey && !e.metaKey) bench.playPad(i);
});

const playStop = () => bench.playing ? bench.stop() : bench.region ? bench.playRegion(false) : bench.play();
$("#t-play").onclick = playStop;
$("#t-loop").onclick = () => bench.region ? bench.playRegion(true) : toast("Drag on the waveform to select a region first");
$("#t-clear").onclick = () => { bench.region = null; bench.wrapAt = null; bench.draw(); hist.commit("clear region"); };

/* ---- Delete or crop the selected part of the loaded audio (Undo brings it back). The view stays where it was. */
let editing = false;
async function reopenBench(meta, view) {
  await bench.open(meta.id, true);
  if (view) bench.setView(Math.max(0, Math.min(view[0], bench.duration)), Math.min(bench.duration, view[1]));
}
async function editAudio(op) {
  if (editing) return;
  const r = bench.region;
  if (!bench.meta || !r) return toast(`Drag on the waveform to select the part to ${op === "crop" ? "keep" : "delete"}`);
  if (op === "delete" && r[0] <= 0.001 && r[1] >= bench.duration - 0.001) return toast("That's the whole track: select only the part to delete");
  editing = true;
  const view = op === "delete" ? [bench.view0, bench.view1] : null;
  hist.commit("change"); hist.now.view = [bench.view0, bench.view1];
  try {
    const meta = await engine.editAudio(bench.meta.id, { op, start: r[0], end: r[1], markers: bench.markers, chop_end: bench.chopEnd ?? null, ...(op === "crop" ? bench.cutOpts() : {}) });
    await reopenBench(meta, view);
    hist.commit(op === "crop" ? "crop" : "delete audio"); hist.forget(meta);
    toast(op === "crop" ? `Cropped to ${fmtT(meta.duration)}. Undo puts it back.` : `Deleted ${fmtT(r[1] - r[0])}. Undo puts it back.`, 4000);
  } catch (e) { toast("Couldn't edit it: " + e.message, 6000); }
  editing = false;
}
$("#t-del").onclick = () => editAudio("delete");
$("#t-crop").onclick = () => editAudio("crop");
$("#t-undo").onclick = () => hist.step(-1);
$("#t-redo").onclick = () => hist.step(1);
$("#t-zoom").oninput = e => bench.zoomTo(2 ** (+e.target.value / 100));
$("#t-pan").oninput = e => { const sp = bench.span(); const a = (bench.duration - sp) * e.target.value / 1000; bench.setView(a, a + sp); };
// after a mouse/touch use, give the keyboard back to the waveform (else the arrows would move the slider)
for (const id of ["#t-zoom", "#t-pan"]) $(id).addEventListener("pointerup", e => { const el = e.currentTarget; setTimeout(() => el.blur()); });
for (const id of ["#t-follow", "#t-tapchop", "#t-snap", "#t-wrap"]) $(id).addEventListener("click", e => { if (e.detail) e.currentTarget.blur(); });
try { bench.follow = localStorage.getItem("cd.follow") !== "0"; } catch { }
$("#t-follow").checked = bench.follow;
$("#t-follow").onchange = e => { bench.follow = e.target.checked; try { localStorage.setItem("cd.follow", bench.follow ? "1" : "0"); } catch { } };
try { bench.snap = localStorage.getItem("cd.snap") === "1"; } catch { }
$("#t-snap").checked = bench.snap;
try { const f = localStorage.getItem("cd.fade"); if ([...$("#t-fade").options].some(o => o.value === f)) $("#t-fade").value = f; } catch { }
bench.fade = +$("#t-fade").value;
$("#t-fade-l").classList.toggle("hidden", !bench.snap);
$("#t-fade").onchange = e => {
  bench.fade = +e.target.value; e.target.blur();
  try { localStorage.setItem("cd.fade", e.target.value); } catch { }
  bench.retimeLoop();
};
$("#t-wrap").checked = false;
$("#t-wrap").onchange = e => {
  bench.wrap = e.target.checked; bench.wrapAt = null;
  if (bench.wrap && bench.buf && !bench.region) bench.region = [0, bench.duration];  // the whole track is the sample
  bench.draw(); hist.commit(bench.wrap ? "turn Wrap on" : "turn Wrap off");
};
$("#t-snap").onchange = e => {
  bench.snap = e.target.checked;
  $("#t-fade-l").classList.toggle("hidden", !bench.snap);
  try { localStorage.setItem("cd.snap", bench.snap ? "1" : "0"); } catch { }
  if (!bench.snap || !bench.buf) { bench.retimeLoop(); return; }
  if (bench.region) {  // line up what's already there
    const [a, b] = bench.region.map(t => bench.toZero(t));
    if (b > a) { bench.region = [a, b]; bench.retimeLoop(); }
  }
  bench.snapMarkers(); bench.renderPads(); bench.draw(); hist.commit("snap to zero");
};
$("#t-zoomreg").onclick = () => bench.zoomToRegion();
$("#t-zoomall").onclick = () => bench.showAll();
wave.addEventListener("wheel", e => {
  if (!bench.buf) return;
  e.preventDefault();  // the wheel belongs to the waveform, not the page
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {  // trackpad sideways swipe: pan
    const sp = bench.span(), d = (e.deltaX || e.deltaY) / wave.clientWidth * sp;
    bench.setView(bench.view0 + d, bench.view0 + d + sp);
  } else if (e.deltaY) {  // wheel: zoom around the cursor
    const t = bench.x2t(e.offsetX), f = e.deltaY < 0 ? 0.8 : 1.25;
    const a = t - (t - bench.view0) * f, b = t + (bench.view1 - t) * f;
    bench.setView(a, b);
  }
}, { passive: false });
$("#b-open").onclick = () => engine.openFolder(bench.meta.id);

// chop controls
$("#c-mode").onchange = e => {
  $("#c-sens-l").classList.toggle("hidden", e.target.value !== "transients");
  $("#c-bps-l").classList.toggle("hidden", e.target.value !== "beats");
};
// an engine without analysis can only cut equal slices
if (!engine.caps.analyze) {
  $$("#c-mode option").filter(o => o.value !== "equal").forEach(o => o.remove());
  $("#c-mode").value = "equal"; $("#c-mode").onchange({ target: $("#c-mode") });
}
$("#c-detect").onclick = async () => {
  const btn = $("#c-detect"); btn.disabled = true;
  try {
    const n = +$("#c-count").value;
    const r = await engine.detect(bench.meta.id, {
      mode: $("#c-mode").value, sensitivity: +$("#c-sens").value, max_slices: n, count: n,
      beats_per_slice: +$("#c-bps").value, start: bench.region?.[0] ?? null, end: bench.region?.[1] ?? null,
    });
    bench.markers = r.points; bench.chopEnd = r.end; bench.snapMarkers(); bench.renderPads(); bench.draw(); hist.commit("detect chops");
    toast(`${r.points.length} chop points`);
  } catch (e) { toast("Detect failed: " + e.message); }
  btn.disabled = false;
};
$("#c-clear").onclick = () => { bench.markers = []; bench.chopEnd = null; bench.renderPads(); bench.draw(); hist.commit("clear chops"); };
$("#c-export").onclick = async () => {
  if (!bench.markers.length) return toast("No chop points yet - Detect or Shift+click the waveform");
  try {
    const r = await engine.exportChops(bench.meta.id, chopOpts());
    bench.meta = await engine.project(bench.meta.id);
    bench.renderOutputs();
    $("#c-out").insertAdjacentHTML("beforeend", `<div><a href="${esc(r.zip)}" download="${esc(r.zip_name || "")}">Download zip</a>${savedTo(r)}</div>`);
    toast(`Exported ${r.files.length} chops`);
  } catch (e) { toast("Export failed: " + e.message); }
};
function chopOpts() { return { points: bench.markers, end: bench.region?.[1] ?? null, normalize: $("#c-norm").checked }; }
// builds the MPC kit from the markers on screen (chops are always re-exported so they match)
async function buildKit() {
  if (bench.markers.length > 16) toast(`${bench.markers.length} slices: pads past A16 go on banks B and up`);
  await engine.exportChops(bench.meta.id, chopOpts());
  const r = await engine.exportKit(bench.meta.id, { name: $("#c-mpcname").value.trim(), choke: $("#c-choke").checked });
  bench.meta = await engine.project(bench.meta.id);
  bench.renderOutputs();
  return r;
}
$("#c-mpc").onclick = async () => {
  if (!bench.markers.length) return toast("No chop points yet - Detect or Shift+click the waveform");
  const btn = $("#c-mpc"); btn.disabled = true;
  try {
    const r = await buildKit();
    $("#c-out").insertAdjacentHTML("beforeend",
      `<div>MPC kit <b>${esc(r.program)}</b> (${r.pads} pads): <a href="${esc(r.zip_url)}" download="${esc(r.zip_name || "")}">Download zip</a>.${savedTo(r)} ${r.saved ? "Copy that" : "Unzip it, copy the"} <span class="mono">${esc(r.program)}</span> folder to the MPC and load <span class="mono">${esc(r.xpm)}</span>${engine.caps.sendToMpc ? ", or use Send Kit to MPC" : ""}.</div>`);
    toast(`MPC kit ready: ${r.program}`);
  } catch (e) { toast("MPC export failed: " + e.message, 6000); }
  btn.disabled = false;
};
/* ---- send to MPC: every send is logged in the project (meta.sent), and the buttons and the
   "On the MPC" list show what is already there */
const SEND_BTNS = { selection: "#c-send-sel", full: "#c-send-all", mp3: "#c-send-mp3", kit: "#c-send-kit" };
const sameNum = (a, b) => Math.abs(a - b) < 0.005;
function sentMatch(kind) {
  const sent = (bench.meta?.sent || []).filter(s => s.kind === kind);
  if (kind === "selection") return bench.region ? sent.filter(s => sameNum(s.start, bench.region[0]) && sameNum(s.end, bench.region[1]) && Math.abs((s.wrap || 0) - bench.cutOpts().wrap) < 0.0005).pop() : null;
  if (kind === "kit") return sent.filter(s => s.points?.length === bench.markers.length && s.points.every((p, i) => sameNum(p, bench.markers[i]))).pop();
  return sent.pop();
}
function ago(t) {
  const s = Date.now() / 1000 - t;
  return s < 60 ? "just now" : s < 3600 ? `${Math.round(s / 60)} min ago` : s < 86400 ? `${Math.round(s / 3600)} h ago` : new Date(t * 1000).toLocaleDateString();
}
function updateSentUI() {
  if (!bench.meta) return;
  for (const [kind, sel] of Object.entries(SEND_BTNS)) {
    const b = $(sel), m = sentMatch(kind);
    if (!b || b.disabled) continue;
    b.classList.toggle("sent", !!m);
    b.title = (b.dataset.tip ||= b.title) + (m ? `\n\nAlready on the MPC (sent ${ago(m.at)}): ${m.path}` : "");
  }
}
function renderSent() {
  const sent = bench.meta?.sent || [], box = $("#sent-out");
  if (!sent.length) { box.innerHTML = ""; return; }
  const label = { selection: "Selection", full: "Whole file", mp3: "MP3", kit: "Kit" };
  box.innerHTML = `<h3>On the MPC</h3>` + sent.slice().reverse().map(s =>
    `<div class="line"><span class="sent-tick">&#10003;</span><span class="n"><b>${label[s.kind] || s.kind}</b> <span class="mono small">${esc(s.path.replace(/^.*?\/(Samples|CrateDiggerKits)\//, "$1/"))}</span></span><span class="muted small">${ago(s.at)}</span></div>`).join("");
  updateSentUI();
}
async function sendToMpc(kind, busyText, body, before) {
  const btn = $(SEND_BTNS[kind]), label = btn.innerHTML;
  btn.disabled = true; btn.classList.remove("sent"); btn.textContent = busyText;
  try {
    if (before) await before();
    const r = await engine.sendToMpc(bench.meta.id, kind, body?.());
    bench.meta.sent = r.sent;
    toast(`✓ Sent to MPC: ${r.path.replace(/^.*?\/(Samples|CrateDiggerKits)\//, "$1/")}` + (r.encoded ? " (made from the WAV at 320k)" : ""), 5000);
  } catch (e) { toast("Send to MPC failed: " + e.message, 8000); }
  btn.disabled = false; btn.innerHTML = label;
  renderSent();
}
$("#c-send-kit").onclick = () => {
  if (!bench.markers.length) return toast("No chop points yet - Detect or Shift+click the waveform");
  sendToMpc("kit", "Sending kit…", () => ({ points: bench.markers }), buildKit);
};
$("#c-send-sel").onclick = () => {
  if (!bench.region) return toast("Select a region first (drag on the waveform)");
  sendToMpc("selection", "Sending…", () => ({ start: bench.region[0], end: bench.region[1], ...bench.cutOpts() }));
};
$("#c-send-all").onclick = () => sendToMpc("full", "Sending whole file…");
$("#c-send-mp3").onclick = () => sendToMpc("mp3", "Sending MP3…");
$("#c-loop").onclick = async () => {
  if (!bench.region) return toast("Select a region first");
  const r = await engine.exportLoop(bench.meta.id, bench.region[0], bench.region[1], bench.cutOpts());
  $("#c-out").insertAdjacentHTML("beforeend", `<div>Loop: <a href="${esc(r.url)}" download="${esc(r.name)}">${esc(r.name)}</a>${savedTo(r)}</div>`);
};

function jobUI(box, j) {
  box.innerHTML = `${esc(j.message || j.status)}<div class="bar"><div style="width:${Math.round(j.progress * 100)}%"></div></div>`;
}
// remember the stem model between visits
try {
  const m = localStorage.getItem("cd.stemModel");
  if (m && [...$("#s-model").options].some(o => o.value === m)) $("#s-model").value = m;
} catch { }
$("#s-model").onchange = e => { try { localStorage.setItem("cd.stemModel", e.target.value); } catch { } };
$("#s-run").onclick = async () => {
  const btn = $("#s-run"), box = $("#s-job"); btn.disabled = true;
  const useRegion = $("#s-region").checked && bench.region;
  try {
    await engine.stems(bench.meta.id, {
      model: $("#s-model").value, start: useRegion ? bench.region[0] : null, end: useRegion ? bench.region[1] : null, normalize: $("#s-norm").checked
    }, j => jobUI(box, j));
    box.textContent = "Done.";
    bench.meta = await engine.project(bench.meta.id); bench.renderOutputs();
  } catch (e) { box.textContent = "Failed: " + e.message; }
  btn.disabled = false;
  window.stemModelUi?.();
};
$("#m-run").onclick = async () => {
  const btn = $("#m-run"), box = $("#m-job"); btn.disabled = true;
  const useRegion = $("#m-region").checked && bench.region && $("#m-source").value === "mix";
  try {
    const r = await engine.midi(bench.meta.id, {
      source: $("#m-source").value, start: useRegion ? bench.region[0] : null, end: useRegion ? bench.region[1] : null,
      onset: +$("#m-onset").value, frame: +$("#m-frame").value, min_note_ms: +$("#m-min").value, use_bpm: $("#m-bpm").checked,
    }, j => jobUI(box, j));
    box.textContent = `Done: ${r.notes} notes.`;
    bench.meta = await engine.project(bench.meta.id); bench.renderOutputs();
  } catch (e) { box.textContent = "Failed: " + e.message; }
  btn.disabled = false;
};

/* ------------------------------------------------------------ library */
async function renderLibrary() {
  const box = $("#library");
  const list = await engine.projects();
  if (!list.length) { box.innerHTML = `<div class="empty">Nothing dug up yet.</div>`; return; }
  box.innerHTML = "";
  for (const p of list) {
    const el = document.createElement("div");
    el.className = "lib";
    el.innerHTML = `<div class="t" style="font-weight:600">${esc(p.track || p.title)}</div>
      <div class="muted small">${esc(p.creator)} ${p.year ? "&middot; " + esc(p.year) : ""}</div>
      <div class="badges" style="margin-top:6px"><span class="badge bpm">${p.bpm ? Math.round(p.bpm) + " BPM" : "?"}</span><span class="badge key">${esc(p.key || "?")}</span>
      <span class="badge">${p.chops?.length || 0} chops</span><span class="badge">${Object.keys(p.stems || {}).length} stem sets</span><span class="badge">${p.midi?.length || 0} midi</span>
      ${p.license ? `<span class="badge lic">${esc(p.license)}</span>` : `<span class="badge nolic">rights unclear</span>`}
      ${p.sent?.length ? `<span class="badge onmpc" title="${p.sent.length} send(s) to the MPC">&#10003; On MPC (${p.sent.length})</span>` : ""}</div>
      <div class="row"><button class="primary op">Open</button><button class="fo pc-only" data-cap="openFolder">Folder</button><button class="del">Delete</button></div>`;
    $(".op", el).onclick = async () => { await bench.open(p.id); showView("bench"); };
    $(".fo", el).onclick = () => engine.openFolder(p.id);
    $(".del", el).onclick = async () => {
      if (!confirm(`Delete "${p.track || p.title}" and all its chops, stems and MIDI?`)) return;
      await engine.deleteProject(p.id); renderLibrary();
    };
    box.appendChild(el);
  }
}

/* ------------------------------------------------------------ saved for later */
const saved = { list: [], ids: new Set() };
function setSaved(list) {
  saved.list = list; saved.ids = new Set(list.map(s => s.item.id));
  $("#saved-count").textContent = list.length ? `(${list.length})` : "";
}
async function loadSaved() {
  try { setSaved(await engine.savedList()); } catch (e) { toast("Could not load saved items: " + e.message); }
}
function updateSaveBtn(entry, el = entry.el) {
  const on = saved.ids.has(entry.doc.id), b = $(".sv", el);
  b.innerHTML = entry.saved ? "Remove" : on ? "&#9733; Saved" : "&#9734; Save";
  b.classList.toggle("on", on && !entry.saved);
  b.title = on ? "Remove from Saved" : "Save this record to browse later (no download)";
}
async function toggleSave(entry) {
  const id = entry.doc.id;
  try {
    if (saved.ids.has(id)) {
      await engine.savedRemove(id);
      setSaved(saved.list.filter(s => s.item.id !== id));
      if (entry.saved) entry.el.remove();
      toast("Removed from Saved");
    } else {
      await engine.savedPut(entry.doc);
      setSaved([{ item: entry.doc, note: "", saved: Date.now() / 1000 }, ...saved.list]);
      toast("Saved for later");
    }
  } catch (e) { toast("Failed: " + e.message); return; }
  // keep the matching Dig card's button in step
  dig.items.filter(i => i.doc.id === id).forEach(i => updateSaveBtn(i));
  if (entry.saved && !saved.list.length) renderSaved();
}
function renderSaved() {
  const box = $("#saved-list"), q = $("#saved-filter").value.trim().toLowerCase();
  box.innerHTML = "";
  const list = saved.list.filter(s => !q || JSON.stringify([s.item.title, s.item.creator, s.item.year, s.item.subjects, s.item.coverage, s.note]).toLowerCase().includes(q));
  if (!saved.list.length) { box.innerHTML = `<div class="empty">Nothing saved yet. Use &#9734; Save on any record in the Dig tab.</div>`; return; }
  if (!list.length) { box.innerHTML = `<div class="empty">No saved records match "${esc(q)}".</div>`; return; }
  for (const s of list) {
    const entry = { doc: s.item, tracks: null, saved: true, note: s.note };
    renderCard(entry, box);
    $(".card-top > div", entry.el).insertAdjacentHTML("beforeend", `<div class="c">saved ${new Date(s.saved * 1000).toLocaleDateString()}</div>`);
    loadTracks(entry);
  }
}
$("#saved-filter").addEventListener("input", () => renderSaved());
loadSaved();

// ticking/unticking "One random track" re-deals the cards already on screen
$("#f-onetrack").addEventListener("change", () => dig.items.forEach(e => { if (e.allTracks) { e.showAll = false; retrack(e); } }));

/* ---- Genre and Country lists: our own drop-down instead of the browser's datalist, which hides
   every option that doesn't match what's already in the box. Opening the list (click, ▾, Alt+↓)
   shows everything; typing filters it. Genres takes several, comma-separated: picking one
   replaces the genre after the last comma, and genres already chosen are left out of the list. */
const GENRES = $$("#genres option").map(o => ({ value: o.value, label: o.label, n: o.dataset.n }));
const COUNTRIES = $$("#countries option").map(o => ({ value: o.value, label: "" }));
const comboMenu = Object.assign(document.createElement("div"), { className: "combo-menu", hidden: true });
document.body.appendChild(comboMenu);
let comboOpen = null;   // the combo whose list is showing
function combo(input, options, multi) {
  const label = input.closest("label");
  label.classList.add("combo");
  const arrow = Object.assign(document.createElement("button"), { type: "button", className: "combo-arrow", textContent: "▾", tabIndex: -1, title: "Show the list" });
  input.after(arrow);
  input.removeAttribute("list");
  const self = { input, filtering: false, active: -1, items: [] };
  const token = () => multi ? input.value.slice(input.value.lastIndexOf(",") + 1).trim() : input.value.trim();
  const render = () => {
    const have = multi ? new Set(input.value.split(",").map(x => x.trim().toLowerCase()).filter(Boolean)) : new Set();
    const t = token().toLowerCase(), cur = input.value.trim().toLowerCase();
    let items = options.filter(o => !(multi && have.has(o.value.toLowerCase()) && o.value.toLowerCase() !== t));
    if (self.filtering && t) {
      const starts = items.filter(o => o.value.toLowerCase().startsWith(t));
      const inside = items.filter(o => !o.value.toLowerCase().startsWith(t) && o.value.toLowerCase().includes(t));
      items = starts.concat(inside);
    }
    self.items = items;
    if (self.active >= items.length) self.active = items.length - 1;
    comboMenu.innerHTML = items.length ? items.map((o, i) =>
      `<div class="combo-opt${i === self.active ? " on" : ""}${o.value.toLowerCase() === (multi ? t : cur) ? " chosen" : ""}" data-i="${i}"><span>${esc(o.value)}</span>${o.label ? `<small>${esc(o.label)}</small>` : ""}</div>`).join("")
      : `<div class="combo-none">Nothing in the list matches. You can still search for it.</div>`;
    const r = input.getBoundingClientRect(), below = innerHeight - r.bottom - 8, above = r.top - 8;
    comboMenu.style.left = r.left + "px"; comboMenu.style.width = Math.max(r.width, 220) + "px";
    comboMenu.style.maxHeight = Math.min(320, Math.max(below, above)) + "px";
    if (below >= Math.min(320, comboMenu.scrollHeight) || below >= above) { comboMenu.style.top = r.bottom + 2 + "px"; comboMenu.style.bottom = ""; }
    else { comboMenu.style.top = ""; comboMenu.style.bottom = innerHeight - r.top + 2 + "px"; }
    comboMenu.querySelector(".on")?.scrollIntoView({ block: "nearest" });
  };
  self.open = filtering => {
    if (comboOpen && comboOpen !== self) comboOpen.close();
    comboOpen = self; self.filtering = filtering; if (!filtering) self.active = -1;
    comboMenu.hidden = false; render();
    if (!filtering) comboMenu.scrollTop = 0;
  };
  self.close = () => { if (comboOpen === self) { comboOpen = null; comboMenu.hidden = true; } };
  self.pick = i => {
    const o = self.items[i]; if (!o) return;
    if (multi) {
      const cut = input.value.lastIndexOf(",");
      input.value = (cut >= 0 ? input.value.slice(0, cut + 1).replace(/\s*$/, " ") : "") + o.value;
    } else input.value = o.value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    self.close();
  };
  input.addEventListener("mousedown", () => { if (comboOpen !== self) setTimeout(() => self.open(false)); });
  input.addEventListener("focus", () => { if (comboOpen !== self) self.open(false); });
  input.addEventListener("input", e => { if (e.isTrusted) { self.active = -1; self.open(true); } });
  input.addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== input) self.close(); }, 120));
  arrow.addEventListener("mousedown", e => e.preventDefault());   // keep focus in the box
  arrow.addEventListener("click", () => { if (comboOpen === self) self.close(); else { input.focus(); self.open(false); } });
  input.addEventListener("keydown", e => {
    const showing = comboOpen === self;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!showing) return self.open(false);
      const n = self.items.length; if (!n) return;
      self.active = e.key === "ArrowDown" ? (self.active + 1) % n : (self.active <= 0 ? n - 1 : self.active - 1);
      render();
    } else if (e.key === "Enter" && showing && self.active >= 0) { e.preventDefault(); e.stopPropagation(); self.pick(self.active); }
    else if (e.key === "Escape" && showing) { e.preventDefault(); e.stopPropagation(); self.close(); }
    else if (e.key === "Tab") self.close();
  });
  return self;
}
comboMenu.addEventListener("mousedown", e => {
  e.preventDefault();   // don't take focus from the box
  const el = e.target.closest(".combo-opt"); if (el && comboOpen) comboOpen.pick(+el.dataset.i);
});
document.addEventListener("mousedown", e => { if (comboOpen && !comboMenu.contains(e.target) && !e.target.closest(".combo")) comboOpen.close(); });
document.addEventListener("scroll", e => { if (comboOpen && !comboMenu.contains(e.target)) comboOpen.close(); }, true);
addEventListener("resize", () => comboOpen?.close());
combo($("#f-genre"), GENRES, true);
combo($("#f-country"), COUNTRIES, false);

/* ---- web: a folder on this computer to save exports in (Chrome/Edge on a computer) */
function savedTo(r) { return r.saved ? ` <span class="saved-to small">&#10003; saved in <span class="mono">${esc(r.saved)}</span></span>` : ""; }
if (engine.folder) {
  const btn = $("#btn-folder"), modal = $("#folder-modal"), body = $("#folder-body");
  btn.classList.remove("hidden");
  async function folderUi() {
    const f = await engine.folder.info();
    $("#folder-label").textContent = f.name ? f.name : "Save to\u2026";
    btn.title = f.name ? `Exports are saved in the folder "${f.name}" (and offered as downloads)` : "Choose a folder on this computer to save exports in";
    $("#folder-choose").classList.toggle("hidden", !f.supported);
    $("#folder-choose").textContent = f.name ? "Choose another folder\u2026" : "Choose folder\u2026";
    $("#folder-forget").classList.toggle("hidden", !f.name);
    body.innerHTML = !f.supported
      ? `<p>This browser can't save into a folder you choose (that needs Chrome or Edge on a computer). Exports download to your browser's Downloads folder instead; you can change that folder in the browser's settings.</p>`
      : f.name
        ? `<p>Exports are saved in <b class="mono">${esc(f.name)}</b>, and still offered as downloads:</p>
           <ul><li><span class="mono">&lt;track&gt;/chops/</span>: the chop WAVs</li><li><span class="mono">&lt;track&gt;/mpc/&lt;kit&gt;/</span>: the MPC kit, unzipped, ready to copy to the MPC</li><li><span class="mono">&lt;track&gt;/loops/</span>: exported loops</li></ul>
           ${f.ready ? "" : `<p class="muted">After a reload the browser asks once more for permission, on your next export.</p>`}`
        : `<p>Pick a folder on this computer and CrateDigger saves exports straight into it: chops, loops and MPC kits (unzipped, ready to copy to the MPC). Without one, exports download to your Downloads folder.</p>
           <p class="muted">The tracks themselves stay in this browser's storage (the Library).</p>`;
  }
  btn.onclick = () => { modal.classList.remove("hidden"); folderUi(); };
  $("#folder-close").onclick = () => modal.classList.add("hidden");
  modal.onclick = e => { if (e.target === modal) modal.classList.add("hidden"); };
  $("#folder-choose").onclick = async () => {
    try { const n = await engine.folder.choose(); toast(`Saving exports in "${n}"`); }
    catch (e) { if (e.name !== "AbortError") toast("Couldn't use that folder: " + e.message, 6000); }
    folderUi();
  };
  $("#folder-forget").onclick = async () => { await engine.folder.forget(); toast("Exports will download instead"); folderUi(); };
  folderUi();
}
/* web: About & rights, and an offline copy of the page itself (sw.js) */
if (engine.name === "web") {
  const about = $("#about-modal");
  const showAbout = () => about.classList.remove("hidden");
  $("#about-link").onclick = e => { e.preventDefault(); showAbout(); };
  $("#about-close").onclick = () => about.classList.add("hidden");
  about.onclick = e => { if (e.target === about) about.classList.add("hidden"); };
  // first visit: show it once, so everyone sees the rights note
  try { if (!localStorage.getItem("cd.web.aboutSeen")) { localStorage.setItem("cd.web.aboutSeen", "1"); showAbout(); } } catch { }
  if ("serviceWorker" in navigator && location.protocol !== "file:")
    navigator.serviceWorker.register("sw.js").catch(e => console.warn("offline copy unavailable", e));
}
/* web: say up front if this browser has no WebGPU at all */
if ($("#gpu-check")) $("#gpu-check").textContent = engine.name === "web" && !navigator.gpu ? "This browser doesn't offer WebGPU, so stems would run on the CPU: very slow." : "";
// an engine can offer fewer stem models than the desktop
if (engine.stemModels) $$("#s-model option").filter(o => !engine.stemModels.includes(o.value)).forEach(o => o.remove());
/* web: each stem model is a download, the first time it's used. Say how big, and which are here already. */
if (engine.stemModelInfo) {
  const sel = $("#s-model"), note = $("#s-model-note");
  $$("#s-model option").forEach(o => o.dataset.label ||= o.textContent);
  window.stemModelUi = async () => {
    let info = {};
    try { info = await engine.stemModelInfo(); } catch { }
    let any = false;
    $$("#s-model option").forEach(o => {
      const i = info[o.value];
      o.disabled = i === null;
      o.textContent = o.dataset.label + (i === null ? " (not on this site)" : i ? (i.downloaded ? " \u2713 downloaded" : ` \u00b7 ${i.mb} MB download`) : "");
      if (i?.downloaded) any = true;
    });
    const i = info[sel.value];
    note.innerHTML = (i && !i.downloaded ? `This model downloads (${i.mb} MB) the first time you use it, then stays in this browser. ` : "")
      + (any ? `<a href="#" id="s-forget">Delete downloaded models</a> to free the space.` : "");
    $("#s-forget")?.addEventListener("click", async e => {
      e.preventDefault();
      if (!confirm("Delete the stem models saved in this browser? They download again the next time you split stems.")) return;
      await engine.forgetStemModels(); toast("Stem models deleted"); stemModelUi();
    });
  };
  sel.addEventListener("change", stemModelUi);
  stemModelUi();
}
/* ---- Drag and drop a sound file anywhere on the page (or "Open a sound file") to work on it
   in the Workbench, like a record from archive.org. */
const SOUND_EXT = /\.(wav|wave|aif|aiff|aifc|flac|mp3|ogg|oga|opus|m4a|aac|mp4|wma|alac|caf|shn|ape|wv|webm)$/i;
const isSound = f => f && (f.type.startsWith("audio/") || SOUND_EXT.test(f.name));
const importAudio = (file, onProgress) => engine.importFile(file, onProgress);
let importing = false;
async function openSoundFile(file) {
  if (!isSound(file)) return toast(`${file?.name || "That"} isn't a sound file CrateDigger can open`, 5000);
  if (importing) return toast("Still opening the last file\u2026");
  importing = true;
  toast(`Opening ${file.name}\u2026`, 2000);
  try {
    const meta = await importAudio(file, j => toast(j.message || "Opening\u2026", 2000));
    await bench.open(meta.id);
    showView("bench");
    toast("Ready on the Workbench: " + (meta.track || meta.title));
  } catch (e) { toast("Couldn't open it: " + e.message, 6000); }
  importing = false;
}
(() => {
  const veil = Object.assign(document.createElement("div"), { id: "drop-veil", className: "hidden",
    innerHTML: "<div>&#127925; Drop a sound file to open it on the Workbench</div>" });
  document.body.appendChild(veil);
  let depth = 0;
  const hasFiles = e => [...(e.dataTransfer?.types || [])].includes("Files");
  addEventListener("dragenter", e => { if (!hasFiles(e)) return; e.preventDefault(); depth++; veil.classList.remove("hidden"); });
  addEventListener("dragover", e => { if (!hasFiles(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = "copy"; });
  addEventListener("dragleave", e => { if (!hasFiles(e)) return; if (--depth <= 0) { depth = 0; veil.classList.add("hidden"); } });
  addEventListener("drop", e => {
    if (!hasFiles(e)) return;
    e.preventDefault(); depth = 0; veil.classList.add("hidden");
    const files = [...e.dataTransfer.files], f = files.find(isSound) || files[0];
    if (files.length > 1 && f) toast("One file at a time: opening " + f.name, 4000);
    openSoundFile(f);
  });
  const pick = Object.assign(document.createElement("input"), { type: "file", accept: "audio/*,.wav,.aif,.aiff,.flac,.mp3,.ogg,.m4a" });
  pick.onchange = () => { if (pick.files[0]) openSoundFile(pick.files[0]); pick.value = ""; };
  $$(".open-file").forEach(b => b.onclick = () => pick.click());
})();

// changing the length range re-checks the cards on screen (records with nothing left drop out)
["#f-len-min", "#f-len-max"].forEach(sel => $(sel).addEventListener("change", () => {
  const el = $(sel);
  if (el.value.trim() && parseLen(el.value) == null) { toast("Length: use minutes (3) or minutes:seconds (2:30)", 5000); return; }
  for (const e of [...dig.items]) {
    if (!e.rawTracks) continue;
    applyLength(e); e.showAll = false;
    pickOneTrack(e); renderTracks(e);
  }
  updateStatus();
}));

/* ---- Record mode: record what the computer is playing (screen-share audio: Chrome / Edge on
   Windows can share the whole system's sound) or a mic / line in, straight to 16-bit WAV, and open
   it on the Workbench like a dropped file, ready to trim and chop. Nothing leaves the computer. */
const rec = {
  MAX_SEC: 20 * 60,
  stream: null, ctx: null, node: null, chunks: [], frames: 0, peak: 0, clip: false, rate: 48000, timer: 0, busy: false,
  hint() {
    const desk = $("#rec-src").value === "desktop";
    $("#rec-hint").innerHTML = desk
      ? "Your browser asks what to share: pick <b>Entire screen</b> and tick <b>Also share system audio</b>. " +
        "Only the sound is kept. Works in Chrome and Edge on Windows. Up to 20 minutes."
      : "Your browser asks to use the microphone. For a turntable, tape deck or mixer, plug it into your line in " +
        "and pick that as the input in your sound settings. Up to 20 minutes.";
  },
  open() {
    if (this.busy) return;
    $("#rec-modal").classList.remove("hidden");
    this.hint(); this.ui(false);
    $("#rec-time").textContent = "0:00"; $("#rec-level").style.width = "0"; $("#rec-clip").classList.add("hidden");
  },
  ui(on) {
    $("#rec-go").classList.toggle("hidden", on); $("#rec-stop").classList.toggle("hidden", !on);
    $("#rec-src").disabled = on; $("#rec-dot").classList.toggle("on", on);
  },
  async start() {
    const raw = { echoCancellation: false, noiseSuppression: false, autoGainControl: false };
    let stream;
    try {
      if ($("#rec-src").value === "desktop") {
        if (!navigator.mediaDevices?.getDisplayMedia) throw new Error("This browser can't record desktop audio. Try Chrome or Edge.");
        stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: { ...raw, channelCount: 2 }, systemAudio: "include", windowAudio: "system" });
        stream.getVideoTracks().forEach(t => t.stop());   // only the sound is kept
        if (!stream.getAudioTracks().length)
          throw new Error("No sound was shared. Pick Entire screen and tick \"Also share system audio\".");
      } else {
        stream = await navigator.mediaDevices.getUserMedia({ audio: { ...raw, channelCount: 2 } });
      }
    } catch (e) {
      stream?.getTracks().forEach(t => t.stop());
      if (e.name === "NotAllowedError") return toast("Recording was cancelled", 3000);
      return toast(e.message || String(e), 7000);
    }
    this.stream = stream; this.chunks = []; this.frames = 0; this.peak = 0; this.clip = false; this.busy = true;
    const ctx = this.ctx = new AudioContext();
    this.rate = ctx.sampleRate;
    const code = `class Rec extends AudioWorkletProcessor {
      constructor() { super(); this.l = new Float32Array(4096); this.r = new Float32Array(4096); this.n = 0; }
      process(inputs) {
        const i = inputs[0];
        if (i && i.length) {
          const L = i[0], R = i[1] || i[0];
          for (let k = 0; k < L.length; k++) {
            this.l[this.n] = L[k]; this.r[this.n] = R[k];
            if (++this.n === 4096) { this.port.postMessage([this.l, this.r], [this.l.buffer, this.r.buffer]);
              this.l = new Float32Array(4096); this.r = new Float32Array(4096); this.n = 0; }
          }
        }
        return true;
      }
    }
    registerProcessor("cd-rec", Rec);`;
    const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
    try { await ctx.audioWorklet.addModule(url); } finally { URL.revokeObjectURL(url); }
    const src = ctx.createMediaStreamSource(stream);
    const node = this.node = new AudioWorkletNode(ctx, "cd-rec", { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 2, channelCountMode: "explicit" });
    const mute = ctx.createGain(); mute.gain.value = 0;   // keeps the node running without playing the sound twice
    src.connect(node); node.connect(mute); mute.connect(ctx.destination);
    node.port.onmessage = e => this.take(e.data[0], e.data[1]);
    // the share bar's "Stop sharing" (or unplugging the input) stops the recording too
    stream.getAudioTracks()[0].onended = () => this.busy && this.stop(true);
    this.ui(true);
    const t0 = performance.now();
    this.timer = setInterval(() => {
      const sec = this.frames / this.rate;
      $("#rec-time").textContent = `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
      $("#rec-level").style.width = Math.min(100, 100 * Math.max(0, 1 + Math.log10(this.peak + 1e-9) / 3)) + "%";  // -60..0 dB
      this.peak *= 0.6;
      if (this.clip) $("#rec-clip").classList.remove("hidden");
      if (sec >= this.MAX_SEC) { toast("20 minutes is the limit: stopped there", 5000); this.stop(true); }
    }, 80);
  },
  take(L, R) {
    const n = L.length, pcm = new Int16Array(n * 2);
    let pk = this.peak;
    for (let k = 0; k < n; k++) {
      const a = Math.max(-1, Math.min(1, L[k])), b = Math.max(-1, Math.min(1, R[k]));
      pk = Math.max(pk, Math.abs(a), Math.abs(b));
      pcm[2 * k] = a < 0 ? a * 32768 : a * 32767; pcm[2 * k + 1] = b < 0 ? b * 32768 : b * 32767;
    }
    if (pk >= 0.999) this.clip = true;
    this.peak = pk; this.chunks.push(pcm); this.frames += n;
  },
  release() {
    clearInterval(this.timer);
    this.stream?.getTracks().forEach(t => { t.onended = null; t.stop(); });
    this.node?.port && (this.node.port.onmessage = null);
    this.ctx?.close().catch(() => { });
    this.stream = this.ctx = this.node = null; this.busy = false; this.ui(false);
  },
  cancel() { this.release(); this.chunks = []; $("#rec-modal").classList.add("hidden"); },
  /** the recording as a WAV File, with the silence at either end cut if asked */
  wav() {
    let a = 0, b = this.frames;   // frame range kept
    if ($("#rec-trim").checked) {
      const TH = 33, pad = Math.round(this.rate * 0.01);   // about -60 dB, 10 ms kept either side
      const all = this.chunks; let first = -1, last = -1, off = 0;
      for (const c of all) {
        for (let k = 0; k < c.length; k++) if (c[k] > TH || c[k] < -TH) { if (first < 0) first = off + (k >> 1); last = off + (k >> 1); }
        off += c.length >> 1;
      }
      if (first < 0) return null;   // nothing but silence
      a = Math.max(0, first - pad); b = Math.min(this.frames, last + 1 + pad);
    }
    const parts = []; let off = 0;
    for (const c of this.chunks) {
      const n = c.length >> 1, s = Math.max(a, off), e = Math.min(b, off + n);
      if (e > s) parts.push(c.subarray((s - off) * 2, (e - off) * 2));
      off += n;
    }
    const bytes = (b - a) * 4, h = new DataView(new ArrayBuffer(44)), str = (o, t) => [...t].forEach((ch, i) => h.setUint8(o + i, ch.charCodeAt(0)));
    str(0, "RIFF"); h.setUint32(4, 36 + bytes, true); str(8, "WAVE"); str(12, "fmt "); h.setUint32(16, 16, true);
    h.setUint16(20, 1, true); h.setUint16(22, 2, true); h.setUint32(24, this.rate, true); h.setUint32(28, this.rate * 4, true);
    h.setUint16(32, 4, true); h.setUint16(34, 16, true); str(36, "data"); h.setUint32(40, bytes, true);
    const d = new Date(), p = x => String(x).padStart(2, "0");
    const name = `Recording ${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}.wav`;
    return new File([h, ...parts], name, { type: "audio/wav" });
  },
  async stop() {
    if (!this.busy) return;
    this.release();
    $("#rec-modal").classList.add("hidden");
    if (this.frames < this.rate * 0.1) { this.chunks = []; return toast("Nothing was recorded", 4000); }
    const file = this.wav();
    this.chunks = [];
    if (!file) return toast("The recording was silent: is the right sound being shared?", 6000);
    openSoundFile(file);
  },
};
$$(".rec-open").forEach(b => b.onclick = () => rec.open());
$("#rec-src").onchange = () => rec.hint();
$("#rec-go").onclick = () => rec.start();
$("#rec-stop").onclick = () => rec.stop();
$("#rec-cancel").onclick = () => rec.cancel();

