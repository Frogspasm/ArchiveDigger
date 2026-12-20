/* CrateDigger web: tempo, key, onsets and beats in plain JavaScript.
   A port of app/analysis.py, which uses librosa 0.11. Tempo, onsets and beats follow librosa's
   code step by step (onset_strength, tempo/tempogram, onset_detect/peak_pick/backtrack,
   beat_track). Key uses the same Krumhansl-Kessler correlation, but on a chroma made from a long
   STFT with tuning correction instead of librosa's constant-Q transform (too slow to copy in a
   browser); it was checked against librosa's chroma on real records.
   Everything works on mono 22050 Hz Float32Arrays. Runs in a Web Worker, the page, or Node. */
(function (root) {
  "use strict";
  const SR = 22050, HOP = 512, NFFT = 2048, TINY = 1.1754944e-38;

  // ---------------------------------------------------------------- FFT (radix 2, in place)
  const fftCache = new Map();
  function fftPlan(n) {
    if (fftCache.has(n)) return fftCache.get(n);
    const rev = new Uint32Array(n), bits = Math.log2(n);
    for (let i = 0; i < n; i++) { let r = 0; for (let b = 0; b < bits; b++) r |= ((i >> b) & 1) << (bits - 1 - b); rev[i] = r; }
    const cos = new Float64Array(n / 2), sin = new Float64Array(n / 2);
    for (let i = 0; i < n / 2; i++) { cos[i] = Math.cos(2 * Math.PI * i / n); sin[i] = -Math.sin(2 * Math.PI * i / n); }
    const p = { rev, cos, sin, re: new Float64Array(n), im: new Float64Array(n) };
    fftCache.set(n, p);
    return p;
  }
  /** power spectrum |X|^2 of a real frame (length n, a power of 2) into out (n/2+1) */
  function powerSpectrum(frame, n, out) {
    const { rev, cos, sin, re, im } = fftPlan(n);
    for (let i = 0; i < n; i++) { re[rev[i]] = frame[i]; im[rev[i]] = 0; }
    for (let size = 2; size <= n; size <<= 1) {
      const half = size >> 1, step = n / size;
      for (let s = 0; s < n; s += size) for (let k = 0; k < half; k++) {
        const c = cos[k * step], si = sin[k * step], a = s + k, b = a + half;
        const tr = re[b] * c - im[b] * si, ti = re[b] * si + im[b] * c;
        re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
      }
    }
    for (let k = 0; k <= n / 2; k++) out[k] = re[k] * re[k] + im[k] * im[k];
    return out;
  }
  const hann = n => { const w = new Float64Array(n); for (let i = 0; i < n; i++) w[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n); return w; };  // periodic

  /** librosa.stft(center=True, pad_mode="constant") power frames, as an array of Float64Array(n/2+1) */
  function stftPower(y, n = NFFT, hop = HOP) {
    const w = hann(n), half = n / 2, frames = 1 + Math.floor(y.length / hop), out = [], buf = new Float64Array(n);
    for (let t = 0; t < frames; t++) {
      const s = t * hop - half;
      for (let i = 0; i < n; i++) { const j = s + i; buf[i] = j >= 0 && j < y.length ? y[j] * w[i] : 0; }
      out.push(powerSpectrum(buf, n, new Float64Array(half + 1)));
    }
    return out;
  }

  // ---------------------------------------------------------------- mel (librosa.filters.mel, slaney)
  const F_SP = 200 / 3, MIN_LOG_HZ = 1000, MIN_LOG_MEL = MIN_LOG_HZ / F_SP, LOGSTEP = Math.log(6.4) / 27;
  const hzToMel = f => f >= MIN_LOG_HZ ? MIN_LOG_MEL + Math.log(f / MIN_LOG_HZ) / LOGSTEP : f / F_SP;
  const melToHz = m => m >= MIN_LOG_MEL ? MIN_LOG_HZ * Math.exp(LOGSTEP * (m - MIN_LOG_MEL)) : F_SP * m;
  let melCache = null;
  function melBank(sr = SR, n = NFFT, nMels = 128) {
    if (melCache) return melCache;
    const nb = n / 2 + 1, fft = Float64Array.from({ length: nb }, (_, i) => i * sr / n);
    const lo = hzToMel(0), hi = hzToMel(sr / 2);
    const mf = Float64Array.from({ length: nMels + 2 }, (_, i) => melToHz(lo + (hi - lo) * i / (nMels + 1)));
    const bank = [];
    for (let m = 0; m < nMels; m++) {
      const w = new Float64Array(nb), d0 = mf[m + 1] - mf[m], d1 = mf[m + 2] - mf[m + 1], norm = 2 / (mf[m + 2] - mf[m]);
      let a = nb, b = 0;
      for (let k = 0; k < nb; k++) {
        const lower = (fft[k] - mf[m]) / d0, upper = (mf[m + 2] - fft[k]) / d1, v = Math.max(0, Math.min(lower, upper));
        if (v > 0) { w[k] = v * norm; a = Math.min(a, k); b = k; }
      }
      bank.push({ w, a, b });
    }
    return melCache = bank;
  }

  const median = arr => { const s = Float64Array.from(arr).sort(), n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : NaN; };
  const mean = arr => { let s = 0; for (const x of arr) s += x; return s / arr.length; };

  // ---------------------------------------------------------------- onset strength
  /** librosa.onset.onset_strength(y, sr) with aggregate "mean" (default) or "median" */
  function onsetStrength(y, { aggregate = "mean", spec = null } = {}) {
    const S = spec || stftPower(y), bank = melBank(), T = S.length, M = bank.length;
    const db = Array.from({ length: T }, () => new Float64Array(M));
    let top = -Infinity;
    for (let t = 0; t < T; t++) for (let m = 0; m < M; m++) {
      const { w, a, b } = bank[m]; let v = 0;
      for (let k = a; k <= b; k++) v += w[k] * S[t][k];
      const d = 10 * Math.log10(Math.max(1e-10, v));
      db[t][m] = d; if (d > top) top = d;
    }
    const floor = top - 80;
    for (let t = 0; t < T; t++) for (let m = 0; m < M; m++) if (db[t][m] < floor) db[t][m] = floor;
    const env = new Float64Array(T), pad = 1 + NFFT / (2 * HOP), diff = new Float64Array(M);
    for (let t = 1; t < T && t - 1 + pad < T; t++) {
      for (let m = 0; m < M; m++) diff[m] = Math.max(0, db[t][m] - db[t - 1][m]);
      env[t - 1 + pad] = aggregate === "median" ? median(diff) : mean(diff);
    }
    return env;
  }

  // ---------------------------------------------------------------- tempo
  /** librosa.feature.tempo(onset_envelope, aggregate) -> bpm */
  function tempo(env, { aggregate = "mean", startBpm = 120, maxTempo = 320 } = {}) {
    const win = Math.floor(8.0 * SR / HOP), n = env.length, half = Math.floor(win / 2);
    // linear-ramp padding to centre the frames
    const padded = new Float64Array(n + 2 * half);
    for (let i = 0; i < half; i++) { padded[i] = env[0] * i / half; padded[n + 2 * half - 1 - i] = env[n - 1] * i / half; }
    padded.set(env, half);
    const w = hann(win), frame = new Float64Array(win), cols = Array.from({ length: win }, () => new Float64Array(n));
    for (let t = 0; t < n; t++) {
      for (let i = 0; i < win; i++) frame[i] = padded[t + i] * w[i];
      let mx = 0;
      const ac = new Float64Array(win);
      for (let k = 0; k < win; k++) { let s = 0; for (let i = 0; i + k < win; i++) s += frame[i] * frame[i + k]; ac[k] = s; if (Math.abs(s) > mx) mx = Math.abs(s); }
      const d = mx < TINY ? 1 : mx;
      for (let k = 0; k < win; k++) cols[k][t] = ac[k] / d;
    }
    const tg = cols.map(c => aggregate === "median" ? median(c) : mean(c));
    let best = -Infinity, bi = 0;
    for (let k = 1; k < win; k++) {
      const bpm = 60 * SR / (HOP * k);
      if (bpm >= maxTempo) continue;
      const prior = -0.5 * (Math.log2(bpm) - Math.log2(startBpm)) ** 2;
      const v = Math.log1p(1e6 * tg[k]) + prior;
      if (v > best) { best = v; bi = k; }
    }
    return 60 * SR / (HOP * bi);
  }

  // ---------------------------------------------------------------- onsets (librosa.onset.onset_detect, backtrack)
  function peakPick(x, preMax, postMax, preAvg, postAvg, delta, wait) {
    const n = x.length, peaks = [];
    const maxOf = (a, b) => { let m = -Infinity; for (let i = a; i < b; i++) if (x[i] > m) m = x[i]; return m; };
    const meanOf = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += x[i]; return s / (b - a); };
    let i = 1;
    if (x[0] >= maxOf(0, Math.min(postMax, n)) && x[0] >= meanOf(0, Math.min(postAvg, n)) + delta) { peaks.push(0); i = wait + 1; }
    while (i < n) {
      if (x[i] !== maxOf(Math.max(0, i - preMax), Math.min(i + postMax, n))) { i++; continue; }
      if (!(x[i] >= meanOf(Math.max(0, i - preAvg), Math.min(i + postAvg, n)) + delta)) { i++; continue; }
      peaks.push(i); i += wait + 1;
    }
    return peaks;
  }
  function backtrack(events, energy) {
    const minima = [0];
    for (let i = 1; i < energy.length - 1; i++) if (energy[i] <= energy[i - 1] && energy[i] < energy[i + 1]) minima.push(i);
    return events.map(e => { let best = 0; for (const m of minima) { if (m <= e) best = m; else break; } return best; });
  }
  function onsetFrames(env, delta) {
    let mn = Infinity, mx = -Infinity;
    for (const v of env) { if (v < mn) mn = v; }
    const x = Float64Array.from(env, v => v - mn);
    for (const v of x) if (v > mx) mx = v;
    for (let i = 0; i < x.length; i++) x[i] /= mx + TINY;
    if (!(mx > 0)) return [];
    const pre = Math.floor(0.03 * SR / HOP), avgPre = Math.floor(0.10 * SR / HOP);
    return backtrack(peakPick(x, pre, 1, avgPre, avgPre + 1, delta, pre), x);
  }
  /** app/analysis.py onset_times() on already-cut audio; times are relative to the clip start */
  function onsetTimes(y, { sensitivity = 0.5, maxSlices = 64, minGap = 0.08, env = null } = {}) {
    env = env || onsetStrength(y);
    const s = Math.min(1, Math.max(0, sensitivity)), delta = 0.5 + (0.02 - 0.5) * s;
    let pts = [];
    for (const f of onsetFrames(env, delta)) {
      const t = f * HOP / SR;
      if (pts.length && t - pts[pts.length - 1][0] < minGap) continue;
      pts.push([t, env[Math.min(Math.max(f, 0), env.length - 1)]]);
    }
    if (pts.length > maxSlices) pts = pts.map((p, i) => [...p, i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).slice(0, maxSlices).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const out = pts.map(p => p[0]);
    if (out.length && out[0] < 0.15) out[0] = 0;
    else if (!out.length || out[0] > 0) out.unshift(0);
    return out;
  }

  // ---------------------------------------------------------------- beats (librosa.beat.beat_track, 0.11)
  const roundEven = x => { const r = Math.round(x); return Math.abs(x % 1) === 0.5 && r % 2 ? r - 1 : r; };
  function beatTrack(y, { envMedian = null } = {}) {
    const env = envMedian || onsetStrength(y, { aggregate: "median" });
    if (!env.some(v => v)) return { bpm: 0, beats: [] };
    const bpm = tempo(env), fpb = roundEven((SR / HOP) * 60 / bpm), N = env.length;
    // normalise by the std (ddof=1)
    const m = mean(env); let v = 0; for (const x of env) v += (x - m) ** 2;
    const sd = Math.sqrt(v / (N - 1)), on = Float64Array.from(env, x => x / (sd + TINY));
    // local score: gaussian window, "same" convolution
    const K = 2 * fpb + 1, win = Float64Array.from({ length: K }, (_, i) => Math.exp(-0.5 * ((i - fpb) * 32 / fpb) ** 2));
    const ls = new Float64Array(N), h = Math.floor(K / 2);
    for (let i = 0; i < N; i++) { let s = 0; for (let k = Math.max(0, i + h - N + 1); k < Math.min(i + h, K); k++) s += win[k] * on[i + h - k]; ls[i] = s; }
    // dynamic program
    let lsMax = -Infinity; for (const x of ls) if (x > lsMax) lsMax = x;
    const thresh = 0.01 * lsMax, back = new Int32Array(N), cum = new Float64Array(N), tight = 100, lf = Math.log(fpb);
    let first = true;
    back[0] = -1; cum[0] = ls[0];
    for (let i = 0; i < N; i++) {
      let best = -Infinity, loc = -1;
      for (let l = i - roundEven(fpb / 2); l > i - 2 * fpb - 1; l--) {
        if (l < 0) break;
        const sc = cum[l] - tight * (Math.log(i - l) - lf) ** 2;
        if (sc > best) { best = sc; loc = l; }
      }
      cum[i] = loc >= 0 ? ls[i] + best : ls[i];
      if (first && ls[i] < thresh) back[i] = -1; else { back[i] = loc; first = false; }
    }
    // last beat: last local max of cum at or above half the median of the local maxima
    const isMax = i => i === 0 ? false : i === N - 1 ? cum[i] > cum[i - 1] : cum[i] > cum[i - 1] && cum[i] >= cum[i + 1];
    const maxima = []; for (let i = 0; i < N; i++) if (isMax(i)) maxima.push(cum[i]);
    const thr = 0.5 * median(maxima);
    let tail = N - 1; for (let n = N - 1; n >= 0; n--) if (isMax(n) && cum[n] >= thr) { tail = n; break; }
    const beat = new Uint8Array(N);
    for (let n = tail; n >= 0; n = back[n]) beat[n] = 1;
    // trim weak leading/trailing frames (librosa 0.11 compares the local score itself)
    const bs = []; for (let i = 0; i < N; i++) if (beat[i]) bs.push(ls[i]);
    const hw = [0, 0.5, 1, 0.5, 0], full = new Float64Array(bs.length + 4);
    for (let i = 0; i < bs.length; i++) for (let k = 0; k < 5; k++) full[i + k] += bs[i] * hw[k];
    const smooth = full.slice(2, Math.min(full.length, N + 2));
    let sq = 0; for (const x of smooth) sq += x * x;
    const cut = 0.5 * Math.sqrt(sq / smooth.length);
    for (let n = 0; n < N && ls[n] <= cut; n++) beat[n] = 0;
    for (let n = N - 1; n >= 0 && ls[n] <= cut; n--) beat[n] = 0;
    const beats = []; for (let i = 0; i < N; i++) if (beat[i]) beats.push(i * HOP / SR);
    return { bpm, beats };
  }

  // ---------------------------------------------------------------- key
  const KEYS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const MAJOR = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
  const MINOR = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  function corr(a, b) {
    const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0;
    for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; }
    return n / Math.sqrt(da * db);
  }
  /** librosa.estimate_tuning: piptrack peaks (150-4000 Hz) -> histogram of the offset from the A440 grid */
  function estimateTuning(spec) {
    const n = NFFT, freqs = [], mags = [];
    const lo = Math.ceil(150 * n / SR), hi = Math.floor(4000 * n / SR);
    for (const P of spec) {
      const S = P.map(Math.sqrt);
      let mx = 0; for (let k = 0; k < S.length; k++) if (S[k] > mx) mx = S[k];
      const ref = 0.1 * mx;
      for (let k = Math.max(1, lo); k < Math.min(hi, S.length - 1); k++) {
        if (S[k] > S[k - 1] && S[k] >= S[k + 1] && S[k] > ref) {
          const a = S[k - 1], b = S[k], c = S[k + 1], den = 2 * b - a - c;
          const shift = den === 0 ? 0 : 0.5 * (c - a) / den;
          freqs.push((k + shift) * SR / n); mags.push(b + 0.25 * (c - a) * shift);
        }
      }
    }
    if (!freqs.length) return 0;
    const thr = median(mags), counts = new Float64Array(101);
    for (let i = 0; i < freqs.length; i++) {
      if (mags[i] < thr) continue;
      let r = (12 * Math.log2(freqs[i] / 27.5)) % 1; if (r < 0) r += 1; if (r >= 0.5) r -= 1;
      counts[Math.min(99, Math.floor((r + 0.5) * 100))]++;
    }
    let bi = 0; for (let i = 1; i < 100; i++) if (counts[i] > counts[bi]) bi = i;
    return -0.5 + bi / 100;
  }
  /** a chroma profile like librosa's chroma_cqt(...).mean(axis=1): 7 octaves from C1, tuned,
      each frame normalised to its loudest pitch class, then averaged */
  function chromaProfile(y, tuning, { n = 16384, hop = 2048 } = {}) {
    const tilt = KEY_TILT;
    const S = stftPower(y, n, hop), nb = n / 2 + 1, df = SR / n;
    const f0 = 32.70319566257483 * 2 ** (tuning / 12), bands = [];
    for (let p = 0; p < 84; p++) {
      const fc = f0 * 2 ** (p / 12), a = fc * 2 ** (-1 / 24), b = fc * 2 ** (1 / 24);
      const ws = [];
      for (let k = Math.max(1, Math.floor(a / df)); k <= Math.min(nb - 1, Math.ceil(b / df)); k++) {
        const d = 12 * Math.log2(k * df / fc);  // semitones from the centre
        const w = Math.max(0, 1 - Math.abs(d) / KEY_WIDTH);  // triangle, zero KEY_WIDTH semitones away
        if (w > 0) ws.push([k, w]);
      }
      bands.push({ ws, gain: fc ** tilt });
    }
    const prof = new Float64Array(12);
    let frames = 0;
    for (const P of S) {
      const c = new Float64Array(12);
      for (let p = 0; p < 84; p++) {
        let e = 0, ws = 0;
        for (const [k, w] of bands[p].ws) { e += w * P[k]; ws += w; }
        if (ws) c[p % 12] += Math.sqrt(e / ws) * bands[p].gain;
      }
      let mx = 0; for (const v of c) if (v > mx) mx = v;
      if (mx > 0) { for (let i = 0; i < 12; i++) prof[i] += c[i] / mx; }
      frames++;
    }
    for (let i = 0; i < 12; i++) prof[i] /= Math.max(1, frames);
    return Array.from(prof);
  }
  let KEY_TILT = 0, KEY_WIDTH = 0.5;
  function detectKey(y, { spec = null } = {}) {
    const tuning = estimateTuning(spec || stftPower(y));
    const prof = chromaProfile(y, tuning);
    if (!(prof.reduce((a, b) => a + b, 0) > 0)) return { key: "", confidence: 0, tuning, prof };
    let best = "", br = -2;
    for (let i = 0; i < 12; i++) for (const [name, t] of [["", MAJOR], ["m", MINOR]]) {
      const rolled = t.map((_, j) => t[(j - i + 12) % 12]);
      const r = corr(prof, rolled);
      if (r > br) { br = r; best = KEYS[i] + name; }
    }
    return { key: best, confidence: br, tuning, prof };
  }

  // ---------------------------------------------------------------- resampling and the analyse step
  /** 44.1 kHz channels -> mono 22050 Hz (mean of channels, then a windowed-sinc half-band low-pass) */
  let halfband = null;
  function toMono22k(chs, sr = 44100) {
    const n = chs[0].length, mono = new Float32Array(n);
    for (const c of chs) for (let i = 0; i < n; i++) mono[i] += c[i] / chs.length;
    if (sr === SR) return mono;
    if (sr !== 44100) throw new Error("toMono22k expects 44.1 kHz audio");
    if (!halfband) {  // 255 taps, Kaiser window, cutoff 10.6 kHz (just under the new Nyquist, 11.025 kHz)
      const L = 255, M = (L - 1) / 2, fc = 0.2405, beta = 9, I0 = x => { let s = 1, t = 1; for (let k = 1; k < 30; k++) { t *= (x / 2 / k) ** 2; s += t; } return s; };
      halfband = new Float64Array(L); let sum = 0;
      for (let i = 0; i < L; i++) {
        const m = i - M, sinc = m === 0 ? 2 * fc : Math.sin(2 * Math.PI * fc * m) / (Math.PI * m);
        halfband[i] = sinc * I0(beta * Math.sqrt(1 - (m / M) ** 2)) / I0(beta); sum += halfband[i];
      }
      for (let i = 0; i < L; i++) halfband[i] /= sum;
    }
    const L = halfband.length, M = (L - 1) / 2, out = new Float32Array(Math.ceil(n / 2));
    for (let j = 0; j < out.length; j++) {
      const c = 2 * j; let s = 0;
      for (let k = 0; k < L; k++) { const i = c + k - M; if (i >= 0 && i < n) s += halfband[k] * mono[i]; }
      out[j] = s;
    }
    return out;
  }
  /** app/analysis.py analyze_file() on audio already loaded: skips 5 s of lead-in on longer clips */
  function analyze(y, { maxSeconds = 60, offset = 5 } = {}) {
    const dur = y.length / SR, off = dur > offset + 20 ? offset : 0;
    const clip = y.subarray(Math.round(off * SR), Math.round(off * SR) + Math.round(maxSeconds * SR));
    if (clip.length < SR * 2) return { bpm: null, key: "", key_confidence: 0, duration: Math.round(dur * 100) / 100 };
    const spec = stftPower(clip);
    const bpm = tempo(onsetStrength(clip, { spec }), { aggregate: "median" });
    const k = detectKey(clip, { spec });
    return { bpm: Math.round(bpm * 10) / 10, key: k.key, key_confidence: Math.round(k.confidence * 100) / 100, duration: Math.round(dur * 100) / 100 };
  }

  const api = {
    SR, analyze, onsetStrength, tempo, onsetTimes, beatTrack, detectKey, estimateTuning, chromaProfile, toMono22k, stftPower,
    _setTilt: t => { KEY_TILT = t; }, _setWidth: w => { KEY_WIDTH = w; },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CDAnalysis = api;
})(typeof self !== "undefined" ? self : this);
