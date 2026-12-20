/* CrateDigger web: runs analysis.js off the page's main thread, so digging stays smooth.
   Messages: {id, op, args} -> {id, result} or {id, error}. */
importScripts("analysis.js?v=__ANALYSIS_V__");
const A = self.CDAnalysis;
const ops = {
  /** channels at sr -> analyze_file() result (BPM, key) */
  analyze: (chs, sr, opts) => A.analyze(A.toMono22k(chs, sr), opts),
  /** transient chop points (seconds, from the clip start) */
  onsets: (chs, sr, opts) => A.onsetTimes(A.toMono22k(chs, sr), opts),
  /** beat grid for the whole track: {bpm, beats} */
  beats: (chs, sr) => A.beatTrack(A.toMono22k(chs, sr)),
  /** channels at sr -> mono 22050 Hz (Basic Pitch input) */
  mono: (chs, sr) => A.toMono22k(chs, sr),
};
self.onmessage = e => {
  const { id, op, args } = e.data;
  try { self.postMessage({ id, result: ops[op](...args) }); }
  catch (err) { self.postMessage({ id, error: String(err && err.message || err) }); }
};
