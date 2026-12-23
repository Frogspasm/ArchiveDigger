"use strict";
/* CrateDigger WEB engine: same methods as engine.js, but no server. The visitor's browser
   talks to archive.org directly (its search, metadata and download endpoints all allow
   cross-origin requests), and Saved records live in this browser's localStorage.

   This is a JavaScript port of app/archive.py. Keep the two in step: query building,
   the random-window dig, and the track listing must give the same results.

   Phases 2-3 of WEB_PLAN.md: Dig and the Workbench. Analysis, stems and MIDI come later;
   caps marks them off so the page hides them. */

const engine = (() => {
const SCRIPT_URL = document.currentScript?.src || location.href;  // the worker sits next to this file
const SEARCH_URL = "https://archive.org/advancedsearch.php";
const META_URL = id => `https://archive.org/metadata/${encodeURIComponent(id)}`;
const DOWNLOAD_URL = (id, name) => `https://archive.org/download/${encodeURIComponent(id)}/${encodeURIComponent(name).replace(/%2F/g, "/")}`;
const CORS_URL = (id, name) => `https://archive.org/cors/${encodeURIComponent(id)}/${encodeURIComponent(name).replace(/%2F/g, "/")}`;
const THUMB_URL = id => `https://archive.org/services/img/${encodeURIComponent(id)}`;

// ---------------------------------------------------------------- query building (archive.py)
const COLLECTIONS = {
  "78s": "collection:78rpm",
  georgeblood: "collection:georgeblood",
  georgeblood_pd: "(collection:georgeblood AND year:[* TO 1922])",
  unlocked: "collection:unlockedrecordings",
  lps: "(collection:album_recordings OR collection:unlockedrecordings)",
  etree: "collection:etree",
  cratediggers: "collection:cratediggers",
  all: "(collection:78rpm OR collection:album_recordings OR collection:unlockedrecordings OR collection:audio_music OR collection:etree)",
  any: "",
};
const LP_SUBJ = 'subject:(LP OR "LP record" OR "33 rpm" OR "33 1/3 rpm" OR "12 inch")';
const MEDIA = {
  "78": `((collection:78rpm AND NOT ${LP_SUBJ} AND NOT subject:("45 rpm" OR 45rpm)) OR subject:("78 rpm" OR 78rpm))`,
  lp: `(collection:(album_recordings OR unlockedrecordings OR the-vinyl-box) OR ${LP_SUBJ})`,
  "45": '(subject:("45 rpm" OR 45rpm OR "45 rpm single" OR "7 inch" OR "7-inch" OR "7 inch single") OR title:"45 rpm")',
  vinyl: "subject:vinyl",
  cylinder: '(collection:cylindertransfer OR subject:(cylinder OR "cylinder recording" OR "wax cylinder"))',
  cassette: '(collection:(cassettetapes OR cassettetaperecordings) OR subject:(cassette OR cassettes OR "cassette tape"))',
  reel: 'subject:("reel to reel" OR "reel-to-reel" OR "open reel" OR "reel tape")',
  cd: 'subject:("compact disc" OR "CD rip")',
  live: "collection:etree",
};
const FORMAT_GROUPS = {
  flac: ["Flac", "24bit Flac", "Shorten"],
  wav: ["WAVE", "AIFF"],
  mp3: ["MP3", "VBR MP3", "128Kbps MP3", "64Kbps MP3"],
};
const FORMAT_LABELS = { flac: "FLAC", wav: "WAV", mp3: "MP3" };
const fmtClause = names => "format:(" + names.map(n => n.includes(" ") ? `"${n}"` : n).join(" OR ") + ")";
const LOSSLESS_CLAUSE = fmtClause([...FORMAT_GROUPS.flac, ...FORMAT_GROUPS.wav]);
const AUDIO_FILTER = fmtClause([...FORMAT_GROUPS.flac, ...FORMAT_GROUPS.wav, ...FORMAT_GROUPS.mp3]);

function formatFilter(formats) {
  const sel = (formats || []).filter(f => f in FORMAT_GROUPS);
  if (!sel.length || sel.length === 3) return AUDIO_FILTER;
  const ors = ["flac", "wav"].filter(f => sel.includes(f)).map(f => fmtClause(FORMAT_GROUPS[f]));
  if (sel.includes("mp3")) ors.push(`(${fmtClause(FORMAT_GROUPS.mp3)} AND NOT ${LOSSLESS_CLAUSE})`);
  return "(" + ors.join(" OR ") + ")";
}
const asList = v => v == null ? [] : Array.isArray(v) ? v : [v];
const first = v => Array.isArray(v) ? (v[0] ?? "") : (v || "");
const quote = v => `"${String(v).replace(/"/g, "").trim()}"`;
const words = t => String(t || "").replace(/[\\:(){}\[\]^"~*?!+\-/&|]/g, " ").split(/\s+/)
  .filter(w => w && !["AND", "OR", "NOT"].includes(w.toUpperCase()));

function buildQuery(c) {
  const parts = ["mediatype:(audio OR etree)", formatFilter(c.formats), "NOT access-restricted-item:true"];
  const coll = c.collection in COLLECTIONS ? COLLECTIONS[c.collection] : COLLECTIONS["78s"];
  if (coll) parts.push(coll);
  if (c.medium in MEDIA) parts.push(MEDIA[c.medium]);
  // several genres, comma-separated: a record matching any of them counts
  const genres = String(c.genre || "").split(",").map(g => g.trim()).filter(Boolean);
  if (genres.length) parts.push("(" + genres.map(g => `subject:${quote(g)} OR genre:${quote(g)}`).join(" OR ") + ")");
  if ((c.country || "").trim()) {
    const k = quote(c.country);
    parts.push(`(coverage:${k} OR subject:${k} OR description:${k} OR title:${k} OR publisher:${k})`);
  }
  const lo = parseInt(c.year_from) || 0, hi = parseInt(c.year_to) || 0;
  if (lo || hi) parts.push(`year:[${lo || 1000} TO ${hi || 2100}]`);
  if ((c.q || "").trim()) {
    const kw = c.q.replace(/[\\:(){}\[\]^"~*?!]/g, " ").trim();
    if (kw) parts.push(`(${kw})`);
  }
  for (const [field, text] of [["title", c.title], ["creator", c.artist]]) {
    const w = words(text);
    if (w.length) parts.push(`${field}:(${w.join(" AND ")})`);
  }
  if (c.licensed_only === true || c.licensed_only === "true") parts.push("licenseurl:*");
  return parts.join(" AND ");
}

function fileTypes(formats) {
  const have = asList(formats).join(" | ").toLowerCase(), out = [];
  if (have.includes("flac") || have.includes("shorten")) out.push("flac");
  if (have.includes("wave") || have.includes("aiff")) out.push("wav");
  if (!out.length && have.includes("mp3")) out.push("mp3");
  return out;
}
function licenseLabel(url) {
  if (!url) return "";
  const u = url.toLowerCase();
  if (u.includes("publicdomain/mark") || u.includes("publicdomain/zero")) return u.includes("mark") ? "Public Domain" : "CC0";
  const m = u.match(/licenses\/([a-z\-]+)\//);
  return m ? "CC " + m[1].toUpperCase() : "Licensed";
}
function cleanDoc(d) {
  const id = d.identifier;
  const desc = String(first(d.description)).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const types = fileTypes(d.format), fmtLow = asList(d.format).join(" ").toLowerCase();
  return {
    id, title: first(d.title) || id,
    creator: asList(d.creator).join(", ").slice(0, 200),
    year: d.year || (d.date ? String(d.date).slice(0, 4) : ""),
    subjects: asList(d.subject).filter(s => s && s.toLowerCase() !== "78rpm").slice(0, 8),
    coverage: asList(d.coverage).join(", ").slice(0, 120),
    language: asList(d.language).join(", "),
    license: licenseLabel(d.licenseurl || ""), license_url: d.licenseurl || "",
    collections: asList(d.collection),
    types, type_names: types.map(t => t === "flac" && !fmtLow.includes("flac") ? "SHN" : FORMAT_LABELS[t]),
    description: desc.slice(0, 400),
    thumb: THUMB_URL(id), url: `https://archive.org/details/${id}`,
  };
}

// ---------------------------------------------------------------- archive.org requests
const FIELDS = ["identifier", "title", "creator", "year", "date", "subject",
  "coverage", "language", "licenseurl", "collection", "description", "format"];
const DEEP_PAGING_LIMIT = 10000, WINDOW_TARGET = 4000, POOL_MAX = 48, CACHE_TTL = 7 * 86400e3;

// archive.org rate-limits search bursts, so at most 2 search requests in flight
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
const searchSlot = limiter(2);

async function getJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`archive.org answered ${r.status}`);
  return r.json();
}
function query(q, rows, { page = 1, fields = FIELDS, sort = null } = {}) {
  const p = new URLSearchParams([["q", q], ["rows", rows], ["page", page], ["output", "json"]]);
  if (sort) p.append("sort[]", sort);
  for (const f of fields) p.append("fl[]", f);
  return searchSlot(async () => {
    const data = await getJSON(SEARCH_URL + "?" + p);
    if (data.error) throw new Error(data.error);
    return data.response;
  });
}

// small cache kept in this browser: counts, upload bounds, pool of good random windows
const CACHE_KEY = "cd.web.searchCache";
let cache = (() => {
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (c && Date.now() - c.created < CACHE_TTL) return c;
  } catch { }
  return { created: Date.now(), counts: {}, bounds: {}, pool: {} };
})();
let saveTimer = null;
function saveCacheSoon() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); }
    catch { cache = { created: Date.now(), counts: {}, bounds: {}, pool: {} }; }  // full: start over
  }, 2000);
}

async function count(q, ttl = 1800e3) {
  const hit = cache.counts[q];
  if (hit && Date.now() - hit[1] < ttl) return hit[0];
  const n = (await query(q, 0, { fields: ["identifier"] })).numFound;
  cache.counts[q] = [n, Date.now()];
  const keys = Object.keys(cache.counts);
  if (keys.length > 600) keys.sort((a, b) => cache.counts[a][1] - cache.counts[b][1]).slice(0, 300).forEach(k => delete cache.counts[k]);
  saveCacheSoon();
  return n;
}

const iso = t => new Date(t).toISOString().replace(/\.\d+Z$/, "Z");
const boundsPending = {};
function uploadBounds(q) {
  if (cache.bounds[q]) return Promise.resolve(cache.bounds[q]);
  return boundsPending[q] ||= (async () => {
    const one = async dir => Date.parse((await query(q, 1, { fields: ["publicdate"], sort: `publicdate ${dir}` })).docs[0].publicdate);
    const b = [await one("asc"), await one("desc")];
    cache.bounds[q] = b; saveCacheSoon();
    return b;
  })().finally(() => delete boundsPending[q]);
}
function poolAdd(base, q, n) {
  const pool = cache.pool[base] ||= [];
  if (!pool.some(w => w[0] === q)) { pool.push([q, n]); pool.splice(0, Math.max(0, pool.length - POOL_MAX)); saveCacheSoon(); }
}
const pick = a => a[Math.floor(Math.random() * a.length)];
function weightedPick(pool) {
  let r = Math.random() * pool.reduce((s, w) => s + w[1], 0);
  for (const w of pool) if ((r -= w[1]) <= 0) return w;
  return pool[pool.length - 1];
}

/* archive.org has no random sort and caps paging at 10k results, so pick a random window
   of upload dates small enough to page through (see archive.py _random_slice). */
async function randomSlice(base, total) {
  if (total <= DEEP_PAGING_LIMIT) return [base, total];
  const pool = cache.pool[base] || [];
  if (pool.length && Math.random() < Math.min(0.85, pool.length / 6)) return weightedPick(pool);
  let lo, hi;
  try { [lo, hi] = await uploadBounds(base); } catch { return [base, DEEP_PAGING_LIMIT]; }
  const span = Math.max(hi - lo, 1000);
  let width = Math.max(60e3, span * WINDOW_TARGET / total);
  for (let i = 0; i < 4; i++) {
    width = Math.min(width, span);
    const start = span > width ? lo + Math.random() * (hi - width - lo) : lo;
    const q = `${base} AND publicdate:[${iso(start)} TO ${iso(start + width)}]`;
    const n = await count(q, CACHE_TTL);
    if (n > 0 && n <= DEEP_PAGING_LIMIT) { poolAdd(base, q, n); return [q, n]; }
    width *= n ? Math.min(8, Math.max(0.125, WINDOW_TARGET / n)) : 4;
  }
  const p2 = cache.pool[base] || [];
  return p2.length ? pick(p2) : [base, DEEP_PAGING_LIMIT];
}
const SORTS = ["downloads asc", "downloads desc", "publicdate asc", "publicdate desc",
  "titleSorter asc", "titleSorter desc", "identifier desc"];
async function randomChunk(base, total, rows) {
  const [q, n] = await randomSlice(base, total);
  if (!n) return [];
  const pages = Math.max(1, Math.floor(Math.min(n, DEEP_PAGING_LIMIT) / rows));
  return (await query(q, rows, { page: 1 + Math.floor(Math.random() * pages), sort: pick(SORTS) })).docs;
}
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

async function search(c) {
  const q = buildQuery({ ...c, formats: String(c.formats || "").split(",").map(s => s.trim().toLowerCase()).filter(Boolean) });
  const rows = Math.min(parseInt(c.rows) || 24, 100), page = parseInt(c.page) || 1;
  let docs, total;
  if (!c.random || c.random === "false") {
    const r = await query(q, rows, { page });
    docs = r.docs; total = r.numFound;
  } else {
    total = await count(q);
    if (!total) docs = [];
    else if (total <= rows) docs = (await query(q, rows)).docs;
    else {
      const chunks = rows >= 12 && total > rows * 8 ? 2 : 1, per = Math.ceil(rows / chunks);
      const results = await Promise.allSettled(Array.from({ length: chunks }, () => randomChunk(q, total, per)));
      const seen = new Set(); docs = [];
      for (const r of results) if (r.status === "fulfilled") for (const d of r.value) if (!seen.has(d.identifier)) { seen.add(d.identifier); docs.push(d); }
      if (!docs.length && results.every(r => r.status === "rejected")) throw results[0].reason;
      docs = shuffle(docs).slice(0, rows);
    }
  }
  return { total, query: q, items: docs.map(cleanDoc) };
}

// ---------------------------------------------------------------- track listing (archive.py item_tracks)
const isMp3 = f => { f = (f || "").toLowerCase(); return f.includes("mp3") && !f.includes("zip") && !f.includes("m3u"); };
const isLossless = f => /flac|wav|aiff|shorten/i.test(f || "");
const isPublic = f => !!f && String(f.private || "").toLowerCase() !== "true";
function lengthSeconds(v) {
  if (v == null || v === "") return null;
  const s = String(v);
  if (s.includes(":")) { let t = 0; for (const p of s.split(":")) { const x = parseFloat(p); if (isNaN(x)) return null; t = t * 60 + x; } return t; }
  const x = parseFloat(s); return isNaN(x) ? null : x;
}
function parseSegments(xml) {
  const out = {};
  let doc;
  try { doc = new DOMParser().parseFromString(xml, "application/xml"); } catch { return out; }
  if (doc.querySelector("parsererror")) return out;
  for (const t of doc.getElementsByTagName("track")) {
    const s = lengthSeconds(t.getAttribute("start")), e = lengthSeconds(t.getAttribute("end")), target = t.getAttribute("target");
    if (target && s != null && e != null && e > s) out[target.replace(/_+$/, "")] = [s, e];
  }
  return out;
}
const stem = n => n.replace(/^.*\//, "").replace(/\.[^.]+$/, "");
const itemCache = new Map();
const filesCache = new Map();  // id -> {file name: archive.org file info}, for sizes when a track is used

async function tracks(id) {
  if (itemCache.has(id)) return itemCache.get(id);
  const meta = await getJSON(META_URL(id));
  const files = meta.files || [];
  const segments = {};
  const segFiles = new Set(files.filter(f => isMp3(f.format) && String(f.original || "").endsWith("_segments.xml")).map(f => f.original));
  for (const sf of segFiles) {
    // XML downloads don't allow cross-origin reads (audio files do); archive.org's /cors/ route does
    try { const r = await fetch(CORS_URL(id, sf)); if (r.ok) Object.assign(segments, parseSegments(await r.text())); } catch { }
  }
  const byName = Object.fromEntries(files.map(f => [f.name, f]));
  filesCache.set(id, byName);
  let album = null;
  if (Object.keys(segments).length) {
    for (const f of files) {
      if (!isLossless(f.format) || !isPublic(f)) continue;
      const k = [f.source === "original" ? 1 : 0, parseInt(f.size) || 0];
      if (!album || k[0] > album.k[0] || (k[0] === album.k[0] && k[1] > album.k[1])) album = { f, k };
    }
    album = album?.f || null;
  }
  const out = [], seen = new Set();
  for (const f of files) {
    if (!isMp3(f.format) || !isPublic(f)) continue;
    let src = f.name;
    let orig = byName[f.original || ""];
    if (!isPublic(orig)) orig = null;
    const seg = album ? segments[f.name.replace(/\.[^.]+$/, "").replace(/_+$/, "")] : undefined;
    if (orig && isLossless(orig.format)) src = orig.name;
    else if (seg || (album && stem(f.name) === stem(album.name))) src = album.name;
    const key = src + "|" + (seg ? seg.join(",") : "");
    if (seen.has(key)) continue;
    seen.add(key);
    const t = {
      name: f.title || orig?.title || f.name.replace(/\.[^.]+$/, ""),
      track: f.track || orig?.track || "",
      preview_file: f.name, preview_url: DOWNLOAD_URL(id, f.name),
      source_file: src, source_format: byName[src]?.format || "",
      length: lengthSeconds(f.length || orig?.length),
    };
    if (seg && album && src === album.name) [t.source_start, t.source_end] = seg;
    out.push(t);
  }
  if (!out.length) {
    for (const f of files) if (isLossless(f.format) && isPublic(f)) out.push({
      name: f.title || f.name, track: f.track || "", preview_file: f.name, preview_url: DOWNLOAD_URL(id, f.name),
      source_file: f.name, source_format: f.format || "", length: lengthSeconds(f.length),
    });
  }
  const tn = t => { const n = parseInt(String(t.track).split("/")[0]); return isNaN(n) ? null : n; };
  out.sort((a, b) => {
    const x = tn(a), y = tn(b);
    if ((x == null) !== (y == null)) return x == null ? 1 : -1;
    return (x ?? 0) - (y ?? 0) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
  });
  const md = meta.metadata || {};
  const res = { id, title: first(md.title) || id, creator: asList(md.creator).join(", "), tracks: out };
  itemCache.set(id, res);
  if (itemCache.size > 300) itemCache.delete(itemCache.keys().next().value);
  return res;
}

// ---------------------------------------------------------------- workbench (processing.py + mpc.py)
/* Projects live in this browser's IndexedDB: "projects" holds each project's meta (the same
   fields as the desktop project.json), "audio" holds {wav, peaks, duration}: the track as a
   44.1 kHz 16-bit stereo WAV, like the desktop's source.wav. Exports are built in memory and
   handed back as blob: URLs to download. */
const SR = 44100;
const LOSSLESS_MAX = 150e6;  // bigger lossless files: use the MP3 (too much memory for a phone)
const ALBUM_MAX = 80e6;      // album files a track is cut from: use the track's own MP3 above this
const KEEP_ON_REPICK = ["chops", "chop_points", "chop_end", "chop_normalize", "mpc"];

const slug = (s, n = 60) => String(s).replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase().slice(0, n) || "untitled";

const idb = (() => {
  let dbp;
  const open = () => dbp ||= new Promise((res, rej) => {
    const r = indexedDB.open("cratedigger", 3);
    r.onupgradeneeded = () => {  // v1: projects, audio; v2: settings (the save folder); v3: files (MIDI, stems)
      for (const st of ["projects", "audio", "settings", "files"]) if (!r.result.objectStoreNames.contains(st)) r.result.createObjectStore(st);
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  const run = async (store, mode, fn) => {
    const db = await open();
    return new Promise((res, rej) => {
      const t = db.transaction(store, mode), req = fn(t.objectStore(store));
      t.oncomplete = () => res(req?.result);
      t.onerror = t.onabort = () => rej(t.error || new Error("browser storage failed"));
    });
  };
  return {
    get: (s, k) => run(s, "readonly", st => st.get(k)),
    put: (s, k, v) => run(s, "readwrite", st => st.put(v, k)),
    del: (s, k) => run(s, "readwrite", st => st.delete(k)),
    all: s => run(s, "readonly", st => st.getAll()),
    keys: (s, pre) => run(s, "readonly", st => st.getAllKeys(IDBKeyRange.bound(pre, pre + "\uffff"))),
    delPrefix: (s, pre) => run(s, "readwrite", st => st.delete(IDBKeyRange.bound(pre, pre + "\uffff"))),
  };
})();

async function loadMeta(pid) {
  const m = await idb.get("projects", pid);
  if (!m) throw new Error("project not found");
  return m;
}
const saveMeta = meta => idb.put("projects", meta.id, { ...meta, modified: Date.now() / 1000 });

/* Delete the selected part of a track (op "delete") or keep only it ("crop"); chop marks move with
   the audio. The audio before the edit is kept for Undo and Redo as "<pid>#v<rev>". A rev
   always means the same audio (rev_max only grows) and lower revs are older; meta.versions lists the kept
   ones that aren't loaded. Same scheme as the desktop's processing.py. */
const VERSIONS_MAX = 10, VERSIONS_BYTES = 600e6;
const verKey = (pid, rev) => `${pid}#v${rev}`;
async function versionsOf(pid, meta) {
  if (!meta.versions) {
    meta.versions = [];
    const old = meta.undo, prev = old && await idb.get("audio", pid + "#undo");  // the single undo of earlier versions
    if (prev) {
      const rev = (meta.rev || 1) - 1;
      await idb.put("audio", verKey(pid, rev), prev);
      await idb.del("audio", pid + "#undo");
      meta.made = old.op;
      meta.versions.push({ rev, made: null, chop_points: old.chop_points, chop_end: old.chop_end, duration: old.duration, bytes: prev.wav.byteLength || prev.wav.size || 0 });
    }
    delete meta.undo;
  }
  return meta.versions;
}
async function shelve(pid, meta, stored, markers, chop_end) {  // keep the loaded audio as a version
  const rev = meta.rev || 0;
  await idb.put("audio", verKey(pid, rev), stored);
  meta.versions.push({ rev, made: meta.made ?? null, chop_points: [...markers], chop_end, duration: meta.duration, bytes: stored.wav.byteLength || stored.wav.size || 0 });
  meta.versions.sort((a, b) => a.rev - b.rev);
}
async function dropVersions(pid, meta, gone) {
  for (const v of meta.versions.filter(gone)) await idb.del("audio", verKey(pid, v.rev));
  meta.versions = meta.versions.filter(v => !gone(v));
}
async function freshAudio(pid, meta, old) {  // loaded again from the source: the edit history starts over
  await idb.delPrefix("audio", pid + "#");
  if (old.rev) meta.rev = meta.rev_max = Math.max(old.rev, old.rev_max || 0) + 1;
}
/* Undo/Redo: load another version of the audio. The one that's loaded now is kept, with its marks. */
async function restoreAudio(pid, { rev, markers = [], chop_end = null }) {
  const meta = await loadMeta(pid), v = (await versionsOf(pid, meta)).find(v => v.rev === rev);
  const prev = v && await idb.get("audio", verKey(pid, rev)), cur = await idb.get("audio", pid);
  if (!prev || !cur) throw new Error("that version of the audio isn't kept any more");
  await shelve(pid, meta, cur, markers, chop_end);
  await idb.put("audio", pid, prev);
  meta.versions = meta.versions.filter(x => x.rev !== rev);
  meta.rev_max = Math.max(meta.rev || 0, meta.rev_max || 0);
  meta.rev = rev; meta.made = v.made ?? null;
  meta.chop_points = v.chop_points; meta.chop_end = v.chop_end;
  if (v.duration != null) meta.duration = v.duration;
  delete meta.beats; delete meta.beat_bpm;
  await saveMeta(meta);
  await idb.del("audio", verKey(pid, rev));
  return withUrls(meta);
}
/* Roll one channel of a cut sample so it starts `off` samples in (the front goes to the back), then
   fade both ends and the join by `fade` samples. Same as wrap_fade in the desktop's processing.py. */
function rollFade(ch, off, fade) {
  const n = ch.length, out = new Float32Array(n);
  off = n ? off % n : 0;
  out.set(ch.subarray(off)); out.set(ch.subarray(0, off), n - off);
  const cuts = off ? [0, n - off, n] : [0, n];
  for (let c = 0; c + 1 < cuts.length; c++) {
    const a = cuts[c], b = cuts[c + 1], f = Math.min(fade, Math.floor((b - a) / 4));
    for (let k = 0; k < f; k++) { out[a + k] *= k / f; out[b - 1 - k] *= k / f; }
  }
  return out;
}
async function editAudio(pid, { op, start, end, markers = [], chop_end = null, wrap = 0, fade_ms = 0 }) {
  const stored = await idb.get("audio", pid);
  if (!stored) throw new Error("audio not found");
  const { sr, chs, n } = decodeWav(stored.wav);
  const [a, b] = [Math.max(0, Math.round(start * sr)), Math.min(n, Math.round(end * sr))].sort((x, y) => x - y);
  if (b - a < sr * 0.005) throw new Error("select a longer part first");
  let out, move;
  const A = a / sr, B = b / sr;
  if (op === "delete") {
    if (a === 0 && b === n) throw new Error("that's the whole track: select only the part to delete");
    out = chs.map(c => { const o = new Float32Array(n - (b - a)); o.set(c.subarray(0, a)); o.set(c.subarray(b), a); return o; });
    const cut = B - A;
    move = t => t < A ? t : t > B ? t - cut : null;
  } else if (op === "crop") {
    const off = Math.round(wrap * sr) % (b - a), W = off / sr, len = B - A;
    out = chs.map(c => rollFade(c.subarray(a, b), off, Math.round(sr * fade_ms / 1000)));
    move = t => t < A || t > B ? null : W ? (t - A - W + len) % len : t - A;
  } else throw new Error("unknown edit " + op);
  const meta = await loadMeta(pid);
  await versionsOf(pid, meta);
  const rev = meta.rev || 0;
  await dropVersions(pid, meta, v => v.rev > rev);   // a new edit ends what could be redone
  await shelve(pid, meta, stored, markers, chop_end);
  let room = VERSIONS_BYTES;  // the newest 10, and not too much browser storage (always at least one)
  const keep = new Set(meta.versions.slice(-VERSIONS_MAX).reverse().filter((v, i) => (room -= v.bytes || 0) >= 0 || !i).map(v => v.rev));
  await dropVersions(pid, meta, v => !keep.has(v.rev));
  const len = out[0].length / sr;
  meta.chop_points = markers.map(move).filter(t => t != null && t > 0 && t < len).sort((x, y) => x - y).map(t => Math.round(t * 1e5) / 1e5);
  const ce = chop_end != null ? move(chop_end) : null;
  meta.chop_end = ce != null ? Math.round(ce * 1e5) / 1e5 : null;
  meta.duration = Math.round(len * 100) / 100;
  meta.edited = true;
  meta.made = op;
  meta.rev = meta.rev_max = Math.max(rev, meta.rev_max || 0) + 1;
  delete meta.beats; delete meta.beat_bpm;   // beat positions of the old audio
  await idb.put("audio", pid, { wav: encodeWav(out, sr), peaks: makePeaks(out), duration: len });
  await saveMeta(meta);
  return withUrls(meta);
}
// ---- audio helpers
function encodeWav(chs, sr = SR) {
  const n = chs[0].length, nc = chs.length, buf = new ArrayBuffer(44 + n * nc * 2), v = new DataView(buf);
  const str = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, "RIFF"); v.setUint32(4, 36 + n * nc * 2, true); str(8, "WAVE"); str(12, "fmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, nc, true); v.setUint32(24, sr, true);
  v.setUint32(28, sr * nc * 2, true); v.setUint16(32, nc * 2, true); v.setUint16(34, 16, true);
  str(36, "data"); v.setUint32(40, n * nc * 2, true);
  const out = new Int16Array(buf, 44);
  for (let i = 0, k = 0; i < n; i++) for (let c = 0; c < nc; c++, k++) {
    const x = Math.max(-1, Math.min(1, chs[c][i]));
    out[k] = Math.round(x * 32767);
  }
  return buf;
}
/** our own 16-bit PCM WAVs back to float channels */
function decodeWav(buf) {
  const v = new DataView(buf);
  let p = 12, nc = 2, sr = SR, data = null;
  while (p + 8 <= v.byteLength) {
    const id = String.fromCharCode(v.getUint8(p), v.getUint8(p + 1), v.getUint8(p + 2), v.getUint8(p + 3)), size = v.getUint32(p + 4, true);
    if (id === "fmt ") { nc = v.getUint16(p + 10, true); sr = v.getUint32(p + 12, true); }
    if (id === "data") { data = [p + 8, size]; break; }
    p += 8 + size + (size & 1);
  }
  if (!data) throw new Error("bad wav");
  const n = Math.floor(data[1] / (2 * nc)), pcm = new Int16Array(buf, data[0], n * nc);
  const chs = Array.from({ length: nc }, () => new Float32Array(n));
  for (let i = 0, k = 0; i < n; i++) for (let c = 0; c < nc; c++, k++) chs[c][i] = pcm[k] / 32768;
  return { sr, chs, n };
}
async function sourceData(pid) {
  const a = await idb.get("audio", pid);
  if (!a) throw new Error("audio not found");
  return decodeWav(a.wav);
}
function makePeaks(chs, points = 4000) {
  const n = chs[0].length, step = Math.max(1, Math.floor(n / points)), m = Math.floor(n / step), out = new Array(m);
  for (let j = 0; j < m; j++) {
    let pk = 0;
    for (let i = j * step, e = i + step; i < e; i++) for (const ch of chs) { const x = Math.abs(ch[i]); if (x > pk) pk = x; }
    out[j] = Math.round(pk * 1e4) / 1e4;
  }
  return out;
}

async function download(url, onProgress, weight) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`archive.org answered ${r.status}`);
  const total = +r.headers.get("content-length") || 0;
  if (!r.body) return r.arrayBuffer();
  const reader = r.body.getReader(), parts = [];
  let got = 0;
  for (; ;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value); got += value.length;
    if (total) onProgress?.({ status: "running", progress: weight * got / total, message: `downloading ${(got / 1e6).toFixed(1)} / ${(total / 1e6).toFixed(1)} MB` });
  }
  const out = new Uint8Array(got);
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out.buffer;
}
/** any audio file the browser can decode, as 44.1 kHz stereo float channels */
async function decodeAudio(buf) {
  const ctx = new OfflineAudioContext(2, 1, SR);  // decodeAudioData resamples to the context's rate
  const ab = await ctx.decodeAudioData(buf);
  const l = ab.getChannelData(0), r = ab.numberOfChannels > 1 ? ab.getChannelData(1) : l;
  return [new Float32Array(l), r === l ? new Float32Array(l) : new Float32Array(r)];
}

async function itemFiles(id) {
  if (filesCache.has(id)) return filesCache.get(id);
  const meta = await getJSON(META_URL(id));
  const by = Object.fromEntries((meta.files || []).map(f => [f.name, f]));
  filesCache.set(id, by);
  return by;
}

async function pickTrack(item, track, onProgress) {
  const id = item.id, pid = slug(`${id}-${track.name || ""}`, 90);
  const step = (progress, message) => onProgress?.({ status: "running", progress, message });
  step(0.02, "checking the files");
  const files = await itemFiles(id);
  let src = track.source_file, seg = track.source_start != null && track.source_end != null ? [+track.source_start, +track.source_end] : null, note = "";
  const fmt = files[src]?.format || track.source_format || "", size = +(files[src]?.size || 0);
  const useMp3 = why => { src = track.preview_file; seg = null; note = why; };
  if (/shorten/i.test(fmt)) useMp3("MP3: browsers can't play the Shorten (.shn) original");
  else if (seg && size > ALBUM_MAX) useMp3(`MP3: the album's ${fmt} file (${Math.round(size / 1e6)} MB) is too big to cut in a browser`);
  else if (!seg && size > LOSSLESS_MAX) useMp3(`MP3: the ${fmt} file (${Math.round(size / 1e6)} MB) is too big for a browser`);
  let chs;
  try {
    chs = await decodeAudio(await download(DOWNLOAD_URL(id, src), onProgress, 0.8));
  } catch (e) {
    if (src === track.preview_file) throw e;
    useMp3(`MP3: this browser couldn't decode the ${fmt} original`);
    chs = await decodeAudio(await download(DOWNLOAD_URL(id, src), onProgress, 0.8));
  }
  if (seg) {
    const a = Math.min(chs[0].length, Math.round(seg[0] * SR)), b = Math.min(chs[0].length, Math.round(seg[1] * SR));
    chs = chs.map(c => c.slice(a, b));
  }
  const duration = chs[0].length / SR;
  // tempo and key on up to 2 minutes, skipping the lead-in (as the desktop's create_project does)
  step(0.85, "analysing tempo/key");
  let info = { bpm: null, key: "", key_confidence: 0 };
  try {
    const off = duration > 25 ? 5 : 0, a = Math.round(off * SR), b = Math.min(chs[0].length, a + 120 * SR);
    info = await analysis("analyze", [chs.map(c => c.slice(a, b)), SR, { maxSeconds: 120, offset: 0 }], true);
  } catch (e) { console.warn("tempo/key failed", e); }
  step(0.92, "saving in this browser");
  const old = await idb.get("projects", pid).catch(() => null) || {};
  const meta = {
    id: pid, item: id, track: track.name || "",
    title: item.title || "", creator: item.creator || "", year: item.year || "",
    license: item.license || "", license_url: item.license_url || "",
    url: `https://archive.org/details/${id}`, source_file: src,
    bpm: info.bpm, key: info.key, key_confidence: info.key_confidence, duration: Math.round(duration * 100) / 100,
    created: Date.now() / 1000,
    ...(seg ? { source_segment: seg } : {}), ...(note ? { source_note: note } : {}),
    chops: [], stems: {}, midi: [],
  };
  for (const k of KEEP_ON_REPICK) if (old[k] && (!Array.isArray(old[k]) || old[k].length) && !(old.edited && k.startsWith("chop_"))) meta[k] = old[k];
  navigator.storage?.persist?.().catch(() => { });  // ask the browser not to clear the library under storage pressure
  await freshAudio(pid, meta, old);
  await idb.put("audio", pid, { wav: encodeWav(chs), peaks: makePeaks(chs), duration });
  await saveMeta(meta);
  step(1, "ready");
  return meta;
}

/** a sound file dropped onto the page: decoded to 44.1k stereo by the browser, analysed, kept in
    IndexedDB like a record (the desktop's import_file). WAV, MP3, FLAC, OGG and M4A/AAC decode in
    Chrome and Edge; AIFF doesn't in Chrome. */
const LOCAL_MAX = 1024 * 1024 * 1024;
async function importFile(file, onProgress) {
  const step = (progress, message) => onProgress?.({ status: "running", progress, message });
  if (file.size > LOCAL_MAX) throw new Error(`${file.name} is ${Math.round(file.size / 1e6)} MB: too big to open in a browser`);
  const pid = slug("file-" + file.name.replace(/\.[^.]+$/, ""), 90);
  step(0.05, "reading the file");
  let chs;
  try { chs = await decodeAudio(await file.arrayBuffer()); }
  catch { throw new Error(`this browser can't decode ${file.name}` + (/\.aiff?$/i.test(file.name) ? " (AIFF: try WAV or FLAC)" : "")); }
  const duration = chs[0].length / SR;
  step(0.6, "analysing tempo/key");
  let info = { bpm: null, key: "", key_confidence: 0 };
  try {
    const off = duration > 25 ? 5 : 0, a = Math.round(off * SR), b = Math.min(chs[0].length, a + 120 * SR);
    info = await analysis("analyze", [chs.map(c => c.slice(a, b)), SR, { maxSeconds: 120, offset: 0 }], true);
  } catch (e) { console.warn("tempo/key failed", e); }
  step(0.92, "saving in this browser");
  const old = await idb.get("projects", pid).catch(() => null) || {};
  const meta = {
    id: pid, item: "", local: true, track: file.name.replace(/\.[^.]+$/, ""), title: file.name,
    creator: "", year: "", license: "", license_url: "", url: "", source_file: file.name,
    bpm: info.bpm, key: info.key, key_confidence: info.key_confidence, duration: Math.round(duration * 100) / 100,
    created: Date.now() / 1000, chops: [], stems: {}, midi: [],
  };
  for (const k of KEEP_ON_REPICK) if (old[k] && (!Array.isArray(old[k]) || old[k].length) && !(old.edited && k.startsWith("chop_"))) meta[k] = old[k];
  navigator.storage?.persist?.().catch(() => { });
  await freshAudio(pid, meta, old);
  await idb.put("audio", pid, { wav: encodeWav(chs), peaks: makePeaks(chs), duration });
  await saveMeta(meta);
  step(1, "ready");
  return meta;
}

// ---- a folder on the computer to save exports in (File System Access API: Chrome and Edge on a computer)
/* The chosen folder's handle is kept in IndexedDB, so it's remembered between visits. The browser
   asks again for permission after a reload; that has to happen on a click, so every export asks
   first thing. Layout: <folder>/<project>/chops/*.wav, mpc/<Kit>/ (unzipped), loops/*.wav. */
const folder = (() => {
  const isSupported = () => typeof window !== "undefined" && "showDirectoryPicker" in window && !/Android|iPhone|iPad/i.test(navigator.userAgent);
  let handle = null, loaded = null;
  const load = () => loaded ||= idb.get("settings", "folder").then(h => { handle = h || null; }).catch(() => { });
  async function permitted(ask) {
    await load();
    if (!handle) return false;
    const opts = { mode: "readwrite" };
    let p = await handle.queryPermission(opts);
    if (p === "prompt" && ask) { try { p = await handle.requestPermission(opts); } catch { /* no click to ask on */ } }
    return p === "granted";
  }
  async function dir(parts) {
    let d = handle;
    for (const p of parts) d = await d.getDirectoryHandle(p, { create: true });
    return d;
  }
  async function write(parts, name, data) {
    const f = await (await dir(parts)).getFileHandle(name, { create: true });
    const w = await f.createWritable();
    await w.write(data); await w.close();
  }
  async function clear(parts) {
    const d = await dir(parts);
    for await (const [name, h] of d.entries()) if (h.kind === "file") await d.removeEntry(name);
  }
  return {
    get supported() { return isSupported(); },
    async info() { await load(); const supported = isSupported(); return { supported, name: handle?.name || "", ready: handle ? await permitted(false) : false }; },
    async choose() {
      const h = await window.showDirectoryPicker({ id: "cratedigger", mode: "readwrite", startIn: "music" });
      handle = h; loaded = Promise.resolve();
      await idb.put("settings", "folder", h);
      return h.name;
    },
    async forget() { handle = null; loaded = Promise.resolve(); await idb.del("settings", "folder"); },
    /** call at the start of an export (it's a click): asks for permission again if the browser wants it */
    async ready() { return isSupported() && await permitted(true); },
    /** write files [{name, data}] into <folder>/<parts...>; returns the path shown to the user */
    async save(parts, files, { replace = false } = {}) {
      if (replace) await clear(parts);
      for (const f of files) await write(parts, f.name, f.data);
      return [handle.name, ...parts].join("/");
    },
  };
})();

// ---- chops, loop, kit
const blobUrls = [];
const blobUrl = (blob) => { const u = URL.createObjectURL(blob); blobUrls.push(u); if (blobUrls.length > 40) URL.revokeObjectURL(blobUrls.shift()); return u; };

function cutChops(src, meta, points, end, normalize, prefix = "", fadeMs = 3) {
  const { chs, sr, n } = src, dur = n / sr;
  const pts = [...new Set(points.map(p => Math.round(+p * 1e6) / 1e6))].filter(p => p >= 0 && p < dur).sort((a, b) => a - b);
  const stop = end ? Math.min(end, dur) : dur;
  const base = prefix || slug(meta.track || meta.title, 24), fade = Math.floor(sr * fadeMs / 1000), files = [];
  pts.forEach((t0, i) => {
    const t1 = i + 1 < pts.length ? pts[i + 1] : stop;
    if (t1 <= t0) return;
    const a = Math.floor(t0 * sr), b = Math.floor(t1 * sr);
    const seg = chs.map(c => c.slice(a, Math.min(b, n)));
    const len = seg[0].length;
    if (len < 32) return;
    const f = Math.min(fade, Math.floor(len / 4));
    if (f > 0) for (const c of seg) for (let k = 0; k < f; k++) { const g = f > 1 ? k / (f - 1) : 1; c[k] *= g; c[len - 1 - k] *= g; }
    if (normalize) {
      let pk = 0; for (const c of seg) for (let k = 0; k < len; k++) pk = Math.max(pk, Math.abs(c[k]));
      if (pk > 0) for (const c of seg) for (let k = 0; k < len; k++) c[k] *= 0.98 / pk;
    }
    files.push({ name: `${base}_${String(files.length + 1).padStart(2, "0")}.wav`, start: t0, end: t1, wav: encodeWav(seg, sr) });
  });
  return { pts, stop, base, files };
}

async function exportChops(pid, { points, end = null, normalize = false, prefix = "" }) {
  const toFolder = await folder.ready();  // first, while the click still counts
  const meta = await loadMeta(pid), src = await sourceData(pid);
  const { pts, stop, base, files } = cutChops(src, meta, points, end, normalize, prefix);
  const zipName = `${base}_chops.zip`;
  const zip = makeZip(files.map(f => ({ name: f.name, data: f.wav })));
  const list = files.map(f => ({ name: f.name, start: f.start, end: f.end, url: blobUrl(new Blob([f.wav], { type: "audio/wav" })) }));
  meta.chops = list.map(({ url, ...rest }) => rest);
  meta.chop_points = pts; meta.chop_end = stop; meta.chop_normalize = !!normalize;
  await saveMeta(meta);
  const saved = toFolder ? await folder.save([pid, "chops"], files.map(f => ({ name: f.name, data: f.wav })), { replace: true }) : "";
  return { files: list, zip: blobUrl(zip), zip_name: zipName, saved };
}

async function exportLoop(pid, start, end, { wrap = 0, fade_ms = 0 } = {}) {
  const toFolder = await folder.ready();
  const meta = await loadMeta(pid), { chs, sr, n } = await sourceData(pid);
  const a = Math.max(0, Math.round(start * sr)), b = Math.min(n, Math.round(end * sr));
  const name = `${slug(meta.track || meta.title, 24)}_loop_${start.toFixed(2)}-${end.toFixed(2)}${wrap > 0 ? `_wrap${wrap.toFixed(3)}` : ""}.wav`;
  const wav = encodeWav(chs.map(c => rollFade(c.subarray(a, b), Math.round(wrap * sr), Math.round(sr * fade_ms / 1000))), sr);
  const saved = toFolder ? await folder.save([pid, "loops"], [{ name, data: wav }]) : "";
  return { name, url: blobUrl(new Blob([wav], { type: "audio/wav" })), saved };
}

/** chop points: transients, the beat grid, or equal slices (the desktop's /detect route) */
async function detect(pid, { mode, sensitivity = 0.5, max_slices = 64, count = 16, beats_per_slice = 1, start = null, end = null }) {
  const meta = await loadMeta(pid);
  const s = start || 0, e = end || meta.duration;
  if (mode === "transients") {
    const { chs, sr, n } = await sourceData(pid);
    const a = Math.max(0, Math.floor(s * sr)), b = Math.min(n, Math.ceil(e * sr));
    const pts = await analysis("onsets", [chs.map(c => c.slice(a, b)), sr, { sensitivity, maxSlices: max_slices }], true);
    return { points: pts.map(t => s + t), end: e };
  }
  if (mode === "beats") {
    if (!meta.beats) {
      const { chs, sr } = await sourceData(pid);
      const r = await analysis("beats", [chs, sr], true);
      meta.beat_bpm = r.bpm; meta.beats = r.beats;
      await saveMeta(meta);
    }
    const nb = Math.max(1, beats_per_slice | 0);
    const pts = meta.beats.filter(t => t >= s && t < e).filter((_, i) => i % nb === 0).slice(0, max_slices);
    return { points: pts, end: e };
  }
  const k = Math.max(1, count | 0), stepT = (e - s) / k;
  return { points: Array.from({ length: k }, (_, i) => s + i * stepT), end: e };
}

// ---- MIDI (Basic Pitch, as the desktop's to_midi)
/* The model and TensorFlow.js (vendor/basic-pitch.js, ~0.9 MB + a 0.9 MB model) load on first use.
   Notes are made with the desktop's settings; the file is written the way basic-pitch's
   note_events_to_midi + pretty_midi write it. Files are kept in IndexedDB ("files" store). */
let bpLib = null;
function loadBasicPitch() {
  return bpLib ||= new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = new URL("vendor/basic-pitch.js?v=__VENDOR_V__", SCRIPT_URL).href;
    s.onload = () => self.BasicPitchLib ? res(self.BasicPitchLib) : rej(new Error("Basic Pitch didn't load"));
    s.onerror = () => { bpLib = null; rej(new Error("couldn't load Basic Pitch")); };
    document.head.appendChild(s);
  });
}
const roundHalfEven = x => { const r = Math.round(x); return Math.abs(x % 1) === 0.5 && r % 2 ? r - 1 : r; };

/** a format-1 MIDI file like pretty_midi's: tempo track + one Electric Piano track, 220 ticks/beat */
function writeMidi(notes, bpm = 120) {
  const PPQ = 220, tick = t => Math.round(t * bpm / 60 * PPQ);
  const vlq = n => { const b = [n & 0x7f]; while ((n >>= 7)) b.unshift((n & 0x7f) | 0x80); return b; };
  const track = events => {  // events: [tick, order, bytes]
    events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const out = []; let last = 0;
    for (const [t, , bytes] of events) { out.push(...vlq(t - last), ...bytes); last = t; }
    out.push(0, 0xff, 0x2f, 0);
    return [0x4d, 0x54, 0x72, 0x6b, (out.length >>> 24) & 255, (out.length >>> 16) & 255, (out.length >>> 8) & 255, out.length & 255, ...out];
  };
  const us = Math.round(60e6 / bpm);
  const t0 = track([[0, 0, [0xff, 0x51, 3, (us >> 16) & 255, (us >> 8) & 255, us & 255]]]);
  const ev = [[0, 0, [0xff, 0x03, 0]], [0, 1, [0xc0, 4]]];  // empty track name, program 4 = Electric Piano 1
  for (const n of notes) {
    ev.push([tick(n.start), 3, [0x90, n.pitch, n.velocity]], [tick(n.end), 2, [0x80, n.pitch, 0]]);
    for (const [t, v] of n.bends || []) { const x = v + 8192; ev.push([tick(t), 1, [0xe0, x & 0x7f, (x >> 7) & 0x7f]]); }
  }
  const head = [0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 1, 0, 2, (PPQ >> 8) & 255, PPQ & 255];
  return new Uint8Array([...head, ...t0, ...track(ev)]);
}
/** basic-pitch note events (seconds) -> notes with velocity and pitch-bend events, overlapping bends dropped */
function midiNotes(events) {
  const ns = events.map(e => ({ start: e.startTimeSeconds, end: e.startTimeSeconds + e.durationSeconds, pitch: e.pitchMidi, amp: e.amplitude, pb: e.pitchBends || null }))
    .sort((a, b) => a.start - b.start || a.end - b.end || a.pitch - b.pitch || a.amp - b.amp);
  for (let i = 0; i < ns.length - 1; i++) for (let j = i + 1; j < ns.length; j++) {
    if (ns[j].start >= ns[i].end) break;
    ns[i].pb = null; ns[j].pb = null;
  }
  return ns.map(n => {
    const bends = !n.pb?.length ? [] : n.pb.map((b, k) => [n.pb.length > 1 ? n.start + (n.end - n.start) * k / (n.pb.length - 1) : n.start,
      Math.max(-8192, Math.min(8191, Math.round(b * 4096 / 3)))]);
    return { start: n.start, end: n.end, pitch: n.pitch, velocity: Math.round(127 * n.amp), bends };
  });
}

async function makeMidi(pid, { source = "mix", start = null, end = null, onset = 0.5, frame = 0.3, min_note_ms = 80, use_bpm = true }, onProgress) {
  const toFolder = await folder.ready();
  const step = (progress, message) => onProgress?.({ status: "running", progress, message });
  const meta = await loadMeta(pid);
  let chs, sr, label, name;
  if (source === "mix") {
    const src = await sourceData(pid);
    ({ sr } = src);
    const region = start != null && end != null && end - start > 0;
    const a = region ? Math.max(0, Math.floor(start * sr)) : 0, b = region ? Math.min(src.n, Math.floor(end * sr)) : src.n;
    chs = src.chs.map(c => c.slice(a, b));
    label = region ? `mix_${start.toFixed(3)}-${end.toFixed(3)}` : "mix";
    name = `${slug(meta.track || pid, 24)}_${label}.mid`;
  } else {
    const key = fileKeyFor(source);
    if (!key) throw new Error("that stem isn't in this browser any more");
    const d = decodeWav(await idb.get("files", key));
    chs = d.chs; sr = d.sr;
    const stem = key.split("/").pop().replace(/\.wav$/i, "");
    label = stem; name = `${stem}.mid`;
  }
  step(0.05, "loading Basic Pitch");
  const [lib, mono] = await Promise.all([loadBasicPitch(), analysis("mono", [chs, sr], true)]);
  step(0.1, `transcribing ${label}`);
  const bp = new lib.BasicPitch(new URL("vendor/basic-pitch-model/model.json?v=__VENDOR_V__", SCRIPT_URL).href);
  const frames = [], onsets = [], contours = [];
  await bp.evaluateModel(mono, (f, o, c) => { frames.push(...f); onsets.push(...o); contours.push(...c); },
    p => step(0.1 + 0.8 * p, `transcribing ${label}`));
  const minLen = roundHalfEven(min_note_ms / 1000 * (22050 / 256));
  const events = lib.noteFramesToTime(lib.addPitchBendsToNoteEvents(contours, lib.outputToNotesPoly(frames, onsets, onset, frame, minLen)));
  const notes = midiNotes(events);
  const bytes = writeMidi(notes, use_bpm && meta.bpm ? +meta.bpm : 120);
  await idb.put("files", `${pid}/midi/${name}`, bytes.buffer);
  const entry = { name, source: label, notes: notes.length };
  meta.midi = [...(meta.midi || []).filter(m => m.name !== name), entry];
  await saveMeta(meta);
  const saved = toFolder ? await folder.save([pid, "midi"], [{ name, data: bytes }]) : "";
  step(1, "done");
  return { ...entry, url: blobUrl(new Blob([bytes], { type: "audio/midi" })), saved };
}

// ---- stems (HTDemucs on WebGPU, stems-worker.js)
/* Each model downloads once, in 20 MB parts, and is kept in the browser's Cache Storage.
   files: the model files it needs; runs: which file gives which stems (output rows). */
const STEM_SETS = {
  htdemucs: { sources: ["drums", "bass", "other", "vocals"], runs: [{ file: "htdemucs_web", rows: [0, 1, 2, 3] }] },
  htdemucs_ft: {   // four specialists: each one is kept only for its own stem, as Demucs' "bag" does
    sources: ["drums", "bass", "other", "vocals"],
    runs: ["drums", "bass", "other", "vocals"].map((s, i) => ({ file: `htdemucs_ft_${s}_web`, rows: [i] })),
  },
  htdemucs_6s: { sources: ["drums", "bass", "other", "vocals", "guitar", "piano"], runs: [{ file: "htdemucs_6s_web", rows: [0, 1, 2, 3, 4, 5] }] },
};
const stemWorker = (() => {
  let w = null, seq = 0;
  const pending = new Map();
  function worker() {
    if (w) return w;
    w = new Worker(new URL("stems-worker.js?v=__ANALYSIS_V__", SCRIPT_URL));
    w.onmessage = e => {
      const p = pending.get(e.data.id); if (!p) return;
      if (e.data.progress != null) return p.onProgress?.(e.data.progress);
      pending.delete(e.data.id);
      e.data.error ? p.rej(new Error(e.data.error)) : p.res(e.data.result);
    };
    w.onerror = e => { e.preventDefault?.(); for (const p of pending.values()) p.rej(new Error("the stem worker failed")); pending.clear(); w = null; };
    return w;
  }
  return (msg, transfer = [], onProgress) => new Promise((res, rej) => {
    const id = ++seq; pending.set(id, { res, rej, onProgress });
    worker().postMessage({ id, ...msg }, transfer);
  });
})();
const MODEL_CACHE = "cratedigger-models";
const modelBase = () => new URL("models/", SCRIPT_URL);
const manifests = {};
async function modelManifest(file) {
  return manifests[file] ||= fetch(new URL(`${file}.json`, modelBase()), { cache: "no-cache" })
    .then(r => { if (!r.ok) throw new Error(`this site has no ${file} model`); return r.json(); })
    .catch(e => { delete manifests[file]; throw e; });
}
const modelKey = (file, man) => new URL(`${file}.onnx?v=${man.sha1}`, modelBase()).href;
/** one model file: from the cache, or downloaded (progress as bytes) and cached */
async function modelFile(file, onBytes) {
  const man = await modelManifest(file), key = modelKey(file, man);
  const cache = await caches.open(MODEL_CACHE);
  const hit = await cache.match(key);
  if (hit) return hit.arrayBuffer();
  const out = new Uint8Array(man.size); let got = 0;
  for (const part of man.parts) {
    const r = await fetch(new URL(part, modelBase()));
    if (!r.ok) throw new Error(`stem model download failed (${r.status})`);
    const reader = r.body.getReader();
    for (; ;) {
      const { done, value } = await reader.read(); if (done) break;
      out.set(value, got); got += value.length; onBytes?.(value.length);
    }
  }
  // drop older versions of this file, keep the other models
  for (const k of await cache.keys()) { const u = new URL(k.url); if (u.pathname.endsWith(`/${file}.onnx`) && k.url !== key) await cache.delete(k); }
  await cache.put(key, new Response(out, { headers: { "content-type": "application/octet-stream" } })).catch(() => { });
  return out.buffer;
}
/** for the model menu: {model: {mb, downloaded}} */
async function stemModelInfo() {
  const cache = await caches.open(MODEL_CACHE), info = {};
  for (const [name, set] of Object.entries(STEM_SETS)) {
    try {
      let size = 0, have = 0;
      for (const { file } of set.runs) {
        const man = await modelManifest(file); size += man.size;
        if (await cache.match(modelKey(file, man))) have += man.size;
      }
      info[name] = { mb: Math.round(size / 1e6), downloaded: have === size };
    } catch { info[name] = null; }   // not on this site
  }
  return info;
}
async function forgetStemModels() {
  await caches.delete(MODEL_CACHE);
  return stemModelInfo();
}

async function makeStems(pid, { model = "htdemucs", start = null, end = null, normalize = false }, onProgress) {
  const set = STEM_SETS[model]; if (!set) throw new Error("unknown model");
  const toFolder = await folder.ready();
  const step = (progress, message) => onProgress?.({ status: "running", progress, message });
  const meta = await loadMeta(pid), src = await sourceData(pid);
  const region = start != null && end != null && end - start > 0;
  const a = region ? Math.max(0, Math.floor(start * src.sr)) : 0, b = region ? Math.min(src.n, Math.floor(end * src.sr)) : src.n;
  await stemWorker({ op: "audio", chs: src.chs.map(c => c.slice(a, b)) });
  // download what's missing first (progress 0-30%), so a failed download doesn't waste a separation
  const cache = await caches.open(MODEL_CACHE);
  let need = 0, got = 0;
  for (const { file } of set.runs) { const man = await modelManifest(file); if (!(await cache.match(modelKey(file, man)))) need += man.size; }
  const runs = set.runs.length, out = new Array(set.sources.length);
  const share = need ? 0.3 : 0.05;
  for (let r = 0; r < runs; r++) {
    const { file, rows } = set.runs[r];
    const part = runs > 1 ? ` (model ${r + 1} of ${runs}: ${set.sources[rows[0]]})` : "";
    let how = "";
    if (!(await stemWorker({ op: "has", key: file }))) {
      const buf = await modelFile(file, n => {
        got += n;
        step(share * got / need, `downloading the ${model} model (once): ${(got / 1e6).toFixed(0)} / ${(need / 1e6).toFixed(0)} MB`);
      });
      step(share + (1 - share - 0.05) * r / runs, `starting the stem model${part}`);
      how = (await stemWorker({ op: "init", key: file, model: buf }, [buf])).ep;
    } else how = (await stemWorker({ op: "init", key: file })).ep;
    const where = how === "webgpu" ? "on the GPU" : "on the CPU (no WebGPU here: this is slow)";
    const base = share + (1 - share - 0.05) * r / runs, span = (1 - share - 0.05) / runs;
    step(base, `separating ${where}${part}`);
    const res = await stemWorker({ op: "separate", rows }, [], p => step(base + span * p, `separating ${where}${part}: ${Math.round(p * 100)}%`));
    rows.forEach((row, k) => out[row] = res[k]);
  }
  // name the set and files like the desktop: <model>_<full|start-end>_<nnn>/<title>_<stem>_<nnn>.wav
  const keys = await idb.keys("files", `${pid}/stems/`);
  const used = keys.map(k => k.match(/_(\d{3,})(?:\.wav)?$/)).filter(Boolean).map(m => +m[1]);
  Object.keys(meta.stems || {}).forEach(s => { const m = s.match(/_(\d{3,})$/); if (m) used.push(+m[1]); });
  const num = String(Math.max(0, ...used) + 1).padStart(3, "0");
  const setName = `${model}_${region ? `${start.toFixed(3)}-${end.toFixed(3)}` : "full"}_${num}`;
  const title = slug(meta.track || meta.title || pid, 48), files = [], stems = {};
  set.sources.map((s, i) => [s, out[i]]).sort((x, y) => x[0] < y[0] ? -1 : 1).forEach(([s, pair]) => {
    const name = `${title}_${s}_${num}.wav`, wav = encodeWav(pair);
    stems[s] = name; files.push({ name, data: wav });
  });
  for (const f of files) await idb.put("files", `${pid}/stems/${setName}/${f.name}`, f.data);
  const m2 = await loadMeta(pid);
  (m2.stems ||= {})[setName] = stems;
  await saveMeta(m2);
  let saved = "";
  if (normalize) { step(0.97, "normalising stems"); await normalizeStemSet(pid, setName, false); }
  if (toFolder) {
    const fresh = [];
    for (const f of files) fresh.push({ name: f.name, data: await idb.get("files", `${pid}/stems/${setName}/${f.name}`) });
    saved = await folder.save([pid, "stems", setName], fresh);
  }
  step(1, "done");
  return { set: setName, stems, saved };
}

/** desktop normalize_stem_set: each stem peaks at 0.98 on its own; near-silent ones are left alone */
async function normalizeStemSet(pid, set, toFolder = true) {
  toFolder = toFolder && await folder.ready();
  const meta = await loadMeta(pid);
  if (!meta.stems?.[set]) throw new Error("unknown stem set");
  const gains = {}, files = [];
  for (const [kind, name] of Object.entries(meta.stems[set])) {
    const key = `${pid}/stems/${set}/${name}`, d = decodeWav(await idb.get("files", key));
    let pk = 0; for (const c of d.chs) for (let i = 0; i < c.length; i++) pk = Math.max(pk, Math.abs(c[i]));
    if (pk < 10 ** (-60 / 20)) { gains[kind] = null; continue; }
    const g = 0.98 / pk;
    for (const c of d.chs) for (let i = 0; i < c.length; i++) c[i] *= g;
    const wav = encodeWav(d.chs, d.sr);
    await idb.put("files", key, wav); files.push({ name, data: wav });
    gains[kind] = Math.round(20 * Math.log10(g) * 10) / 10;
  }
  const m2 = await loadMeta(pid);
  (m2.stems_norm ||= {})[set] = gains;
  await saveMeta(m2);
  if (toFolder && files.length) await folder.save([pid, "stems", set], files);
  return { set, gains_db: gains, meta: await withUrls(await loadMeta(pid)) };
}

// ---- stored files (MIDI, stems): blob: URLs for the page, and back again
const urlToKey = new Map();
function fileKeyFor(url) { return urlToKey.get(url) || null; }
async function fileUrl(key, type) {
  const data = await idb.get("files", key);
  if (!data) return "";
  const u = blobUrl(new Blob([data], { type }));
  urlToKey.set(u, key);
  return u;
}
/** meta as the page wants it: MIDI and stem entries get blob: URLs */
async function withUrls(meta) {
  const m = structuredClone(meta);
  for (const mi of m.midi || []) mi.url = await fileUrl(`${m.id}/midi/${mi.name}`, "audio/midi");
  m.stem_files = {};
  for (const [set, stems] of Object.entries(m.stems || {})) {
    m.stem_files[set] = { ...stems };
    for (const name of Object.keys(stems)) stems[name] = await fileUrl(`${m.id}/stems/${set}/${stems[name]}`, "audio/wav");
  }
  return m;
}

// ---- analysis (analysis.js in a Web Worker)
const analysis = (() => {
  let w = null, seq = 0;
  const pending = new Map();
  const fail = err => { for (const p of pending.values()) p.rej(err); pending.clear(); w = null; };
  function worker() {
    if (w) return w;
    w = new Worker(new URL("analysis-worker.js?v=__ANALYSIS_V__", SCRIPT_URL));
    w.onmessage = e => { const p = pending.get(e.data.id); if (!p) return; pending.delete(e.data.id); e.data.error ? p.rej(new Error(e.data.error)) : p.res(e.data.result); };
    w.onerror = e => { e.preventDefault?.(); fail(new Error("the analysis worker failed" + (e.message ? `: ${e.message}` : ""))); };
    return w;
  }
  /** run an op; with transfer, the channel buffers in args[0] move to the worker (don't reuse them) */
  return (op, args, transfer = false) => new Promise((res, rej) => {
    const id = ++seq;
    pending.set(id, { res, rej });
    worker().postMessage({ id, op, args }, transfer ? args[0].map(c => c.buffer) : []);
  });
})();

/** Analyse on a dig card: tempo and key from the track's MP3 preview (60 s, like the desktop) */
const ANALYSIS_KEY = "cd.web.analysis";
const analysisLimit = limiter(2);
function analysisCache() { try { return JSON.parse(localStorage.getItem(ANALYSIS_KEY)) || {}; } catch { return {}; } }
async function analyzeTrack(id, file) {
  const key = `${id}/${file}`, cached = analysisCache()[key];
  if (cached) return cached;
  const res = await analysisLimit(async () => {
    const chs = await decodeAudio(await download(DOWNLOAD_URL(id, file)));
    return analysis("analyze", [chs, SR, { maxSeconds: 60, offset: 5 }], true);
  });
  const all = analysisCache(); all[key] = res;
  const keys = Object.keys(all);
  if (keys.length > 3000) keys.slice(0, keys.length - 3000).forEach(k => delete all[k]);  // oldest first
  try { localStorage.setItem(ANALYSIS_KEY, JSON.stringify(all)); } catch { }
  return res;
}

const mpcName = (s, n = 24) => (String(s).replace(/[^A-Za-z0-9 _-]+/g, "").trim().replace(/ /g, "_").slice(0, n) || "Chops").replace(/[_-]+$/, "");
const fl = x => x.toFixed(6);
/** the same .xpm the desktop's mpc.py writes, byte for byte */
function buildXpm(name, samples, choke = true, oneShot = true) {
  const out = ['<?xml version="1.0" encoding="UTF-8"?>'];
  let d = 0;
  const pad = () => "  ".repeat(d);
  const attr = a => a ? Object.entries(a).map(([k, v]) => ` ${k}="${v}"`).join("") : "";
  const leaf = (tag, text, a) => out.push(text === "" ? `${pad()}<${tag}${attr(a)} />` : `${pad()}<${tag}${attr(a)}>${text}</${tag}>`);
  const open = (tag, a) => { out.push(`${pad()}<${tag}${attr(a)}>`); d++; };
  const close = tag => { d--; out.push(`${pad()}</${tag}>`); };
  const route = r => { open("AudioRoute"); leaf("AudioRoute", r); leaf("AudioRouteSubIndex", 0); leaf("AudioRouteChannelBitmap", 3); leaf("InsertsEnabled", "True"); close("AudioRoute"); };
  const layer = (num, sample) => {
    open("Layer", { number: num });
    for (const [t, v] of [["Active", "True"], ["Volume", fl(1)], ["Pan", fl(0.5)], ["Pitch", fl(0)],
    ["TuneCoarse", 0], ["TuneFine", 0], ["VelStart", 0], ["VelEnd", 127], ["SampleStart", 0], ["SampleEnd", 0],
    ["Loop", "False"], ["LoopStart", 0], ["LoopEnd", 0], ["LoopTune", 0], ["Mute", "False"], ["RootNote", 0], ["KeyTrack", "False"],
    ["SampleName", sample ? sample.replace(/\.[^.]+$/, "") : ""], ["SampleFile", sample || ""],
    ["SliceIndex", 128], ["Direction", 0], ["Offset", 0], ["SliceStart", 0], ["SliceEnd", 0], ["SliceLoopStart", 0], ["SliceLoop", 0]]) leaf(t, v);
    close("Layer");
  };
  open("MPCVObject");
  open("Version"); leaf("File_Version", "2.1"); leaf("Application", "MPC-V"); leaf("Application_Version", "2.10.0.0"); leaf("Platform", "Linux"); close("Version");
  open("Program", { type: "Drum" });
  leaf("ProgramName", name); route(2);
  for (let i = 1; i <= 4; i++) leaf(`Send${i}`, fl(0));
  for (const [t, v] of [["Volume", fl(0.707946)], ["Mute", "False"], ["Solo", "False"], ["Pan", fl(0.5)], ["AutomationFilter", 1],
  ["Pitch", fl(0)], ["TuneCoarse", 0], ["TuneFine", 0], ["Mono", "False"], ["Program_Polyphony", 0]]) leaf(t, v);
  open("Instruments");
  for (let p = 1; p <= 128; p++) {
    const sample = p <= samples.length ? samples[p - 1] : null;
    open("Instrument", { number: p }); route(0);
    for (let i = 1; i <= 4; i++) leaf(`Send${i}`, fl(0));
    for (const [t, v] of [["Volume", fl(0.707946)], ["Mute", "False"], ["Solo", "False"], ["Pan", fl(0.5)], ["AutomationFilter", 1],
    ["TuneCoarse", 0], ["TuneFine", 0], ["Mono", "True"], ["Polyphony", 1], ["FilterKeytrack", fl(0)], ["LowNote", 0], ["HighNote", 127],
    ["IgnoreBaseNote", "False"], ["ZonePlay", 1], ["MuteGroup", choke && sample ? 1 : 0]]) leaf(t, v);
    for (let i = 1; i <= 4; i++) leaf(`MuteTarget${i}`, 0);
    for (let i = 1; i <= 4; i++) leaf(`SimultTarget${i}`, 0);
    for (const [t, v] of [["LfoPitch", fl(0)], ["LfoCutoff", fl(0)], ["LfoVolume", fl(0)], ["LfoPan", fl(0)],
    ["OneShot", oneShot ? "True" : "False"], ["FilterType", 0], ["Cutoff", fl(1)], ["Resonance", fl(0)], ["FilterEnvAmt", fl(0)],
    ["AfterTouchToFilter", fl(0)], ["VelocityToStart", fl(0)], ["VelocityToFilterAttack", fl(0)], ["VelocityToFilter", fl(0)],
    ["VelocityToFilterEnvelope", fl(0)], ["FilterAttack", fl(0)], ["FilterDecay", fl(0.047244)], ["FilterSustain", fl(1)],
    ["FilterRelease", fl(0)], ["FilterHold", fl(0)], ["FilterDecayType", "True"], ["FilterADEnvelope", "True"], ["VolumeHold", fl(0)],
    ["VolumeDecayType", "True"], ["VolumeADEnvelope", "True"], ["VolumeAttack", fl(0)], ["VolumeDecay", fl(0.047244)],
    ["VolumeSustain", fl(1)], ["VolumeRelease", fl(0.02)], ["VelocityToPitch", fl(0)], ["VelocityToVolumeAttack", fl(0)],
    ["VelocitySensitivity", fl(1)], ["VelocityToPan", fl(0)]]) leaf(t, v);
    open("LFO"); leaf("Type", "Sine"); leaf("Rate", fl(0.5)); leaf("Sync", 0); leaf("Reset", "False"); close("LFO");
    open("Layers"); for (let n = 1; n <= 4; n++) layer(n, n === 1 ? sample : null); close("Layers");
    close("Instrument");
  }
  close("Instruments");
  open("PadNoteMap"); for (let p = 1; p <= 128; p++) { open("PadNote", { number: p }); leaf("Note", Math.min(127, 35 + p)); close("PadNote"); } close("PadNoteMap");
  open("PadGroupMap"); for (let p = 1; p <= 128; p++) { open("PadGroup", { number: p }); leaf("Group", 0); close("PadGroup"); } close("PadGroupMap");
  close("Program");
  close("MPCVObject");
  return out.join("\n") + "\n";
}

async function exportKit(pid, { name = "", choke = true }) {
  const toFolder = await folder.ready();
  const meta = await loadMeta(pid);
  if (!meta.chops?.length) throw new Error("export chops first");
  // rebuild the chops from the saved points (the same cut as the last chop export)
  const src = await sourceData(pid);
  const { files } = cutChops(src, meta, meta.chop_points, meta.chop_end, meta.chop_normalize);
  const prog = mpcName(name || meta.track || meta.title);
  const samples = files.slice(0, 128).map((f, i) => ({ name: `${prog.slice(0, 20)}_${String(i + 1).padStart(2, "0")}.wav`, data: f.wav }));
  const xpm = `${prog}.xpm`;
  const kitFiles = [...samples, { name: xpm, data: new TextEncoder().encode(buildXpm(prog, samples.map(s => s.name), choke)) }]
    .sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
  const entries = kitFiles.map(e => ({ name: `${prog}/${e.name}`, data: e.data }));
  const zipName = `${prog}_MPC.zip`;
  const res = { program: prog, folder: "", xpm, zip: zipName, pads: samples.length };
  meta.mpc = res;
  await saveMeta(meta);
  const saved = toFolder ? await folder.save([pid, "mpc", prog], kitFiles, { replace: true }) : "";
  return { ...res, zip_url: blobUrl(makeZip(entries)), zip_name: zipName, saved };
}

// ---- a minimal zip writer (stored, no compression: WAVs barely compress anyway)
const CRC_TABLE = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u8) { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC_TABLE[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function makeZip(entries) {
  const enc = new TextEncoder(), parts = [], central = [];
  const now = new Date(), dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  let offset = 0;
  for (const e of entries) {
    const name = enc.encode(e.name), data = e.data instanceof Uint8Array ? e.data : new Uint8Array(e.data), crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
    h.setUint16(10, dosTime, true); h.setUint16(12, dosDate, true); h.setUint32(14, crc, true);
    h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
    parts.push(h.buffer, name, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
    c.setUint16(12, dosTime, true); c.setUint16(14, dosDate, true); c.setUint32(16, crc, true);
    c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true);
    c.setUint32(42, offset, true);
    central.push(c.buffer, name);
    offset += 30 + name.length + data.length;
  }
  const csize = central.reduce((s, p) => s + p.byteLength, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true);
  end.setUint32(12, csize, true); end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, end.buffer], { type: "application/zip" });
}

// ---------------------------------------------------------------- saved records (this browser)
const SAVED_KEY = "cd.web.saved";
const loadSaved = () => { try { return JSON.parse(localStorage.getItem(SAVED_KEY)) || []; } catch { return []; } };
const writeSaved = list => localStorage.setItem(SAVED_KEY, JSON.stringify(list));

const notYet = what => () => Promise.reject(new Error(`${what} isn't in the web version yet`));

return {
  name: "web",
  caps: { workbench: true, analyze: true, sendToMpc: false, openFolder: false, stems: true, midi: true },

  search,
  tracks,
  analyzeTrack,

  async savedList() { return loadSaved(); },
  async savedPut(item, note) {
    if (!item?.id) throw new Error("item needs an id");
    const old = loadSaved().find(s => s.item.id === item.id);
    const list = loadSaved().filter(s => s.item.id !== item.id);
    list.unshift({ item, note: note ?? old?.note ?? "", saved: Date.now() / 1000 });
    writeSaved(list);
    return { ok: true, count: list.length };
  },
  async savedRemove(id) {
    const list = loadSaved().filter(s => s.item.id !== id);
    writeSaved(list);
    return { ok: true, count: list.length };
  },

  // ---- workbench (phase 3)
  pick: pickTrack,
  importFile,
  async projects() { return (await idb.all("projects")).sort((a, b) => (b.modified || 0) - (a.modified || 0)); },
  project: async pid => withUrls(await loadMeta(pid)),
  async deleteProject(pid) {
    await idb.del("audio", pid); await idb.delPrefix("audio", pid + "#"); await idb.del("projects", pid);
    await idb.delPrefix("files", `${pid}/`);
    return { ok: true };
  },
  async peaks(pid) { const a = await idb.get("audio", pid); if (!a) throw new Error("audio not found"); return { duration: a.duration, peaks: a.peaks }; },
  async audio(pid) { const a = await idb.get("audio", pid); if (!a) throw new Error("audio not found"); return a.wav; },
  editAudio, restoreAudio,
  detect, exportChops, exportKit, exportLoop,
  folder,

  // later phases
  openFolder: notYet("Open folder"), stems: makeStems, stemModels: Object.keys(STEM_SETS), stemModelInfo, forgetStemModels,
  normalizeStems: (pid, set) => normalizeStemSet(pid, set), midi: makeMidi, sendToMpc: notYet("Send to MPC"),

  // for tests: the query this engine would send
  _buildQuery: buildQuery, _buildXpm: buildXpm, _makeZip: makeZip, _cutChops: cutChops, _decodeWav: decodeWav, _encodeWav: encodeWav, _idb: idb, _saveMeta: saveMeta, _makePeaks: makePeaks,
};
})();
