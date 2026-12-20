/* CrateDigger web: HTDemucs stem separation in a Web Worker (onnxruntime-web, WebGPU first).
   Models are tools/make_stem_model.py's float32-only copies of StemSplitio's HT-Demucs ONNX exports
   (MIT): input "mix" [1, 2, 343980] at 44.1 kHz, output "stems" [1, S, 2, 343980]
   (S = 4: drums, bass, other, vocals; S = 6 adds guitar, piano).
   Long audio is cut into overlapping 7.8 s chunks and stitched as Demucs itself does.
   Only one model is loaded at a time (the fine-tuned set runs its 4 models one after another),
   so a smaller GPU isn't asked to hold them all.
   Messages:
     {id, op: "audio", chs}               keep the audio to separate          -> {id, result: true}
     {id, op: "init", key, model}         load a model (ArrayBuffer) as key   -> {id, result: {ep}}
     {id, op: "has", key}                 is that model loaded already?       -> {id, result: bool}
     {id, op: "separate", rows}           run the loaded model on the audio, progress messages
                                          {id, progress}, then {id, result: [rows][2 channels]} */
const ORT = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/";
importScripts(ORT + "ort.webgpu.min.js");
ort.env.wasm.wasmPaths = ORT;
const N = 343980, STRIDE = Math.floor(0.75 * N);   // 7.8 s chunks, 25% overlap
let sess = null, sessKey = "", ep = "", audio = null;

async function init(key, model) {
  if (sess && sessKey === key) return { ep };
  if (sess) { await sess.release?.(); sess = null; sessKey = ""; }
  if (self.navigator.gpu) {
    try { sess = await ort.InferenceSession.create(model, { executionProviders: ["webgpu"], graphOptimizationLevel: "all" }); ep = "webgpu"; }
    catch (e) { console.warn("WebGPU session failed, using the CPU", e); }
  }
  if (!sess) { sess = await ort.InferenceSession.create(model, { executionProviders: ["wasm"], graphOptimizationLevel: "all" }); ep = "wasm"; }
  sessKey = key;
  return { ep };
}

async function separate(id, rows) {
  const chs = audio, total = chs[0].length, L = chs[0], R = chs[1] || chs[0];
  // stitched exactly as Demucs' apply_model does: triangle weights over each 7.8 s chunk, and a
  // short last chunk is centred in the window with the audio before it as context (zero-padding
  // it instead, as StemSplitio's example does, changes the end of every track a lot)
  const win = new Float32Array(N);
  for (let i = 0; i < N / 2; i++) { win[i] = (i + 1) / (N / 2); win[N - 1 - i] = (i + 1) / (N / 2); }
  const out = rows.map(() => [new Float32Array(total), new Float32Array(total)]);
  const weight = new Float32Array(total), x = new Float32Array(2 * N);
  const chunks = Math.max(1, Math.ceil(total / STRIDE));
  for (let c = 0; c < chunks; c++) {
    const start = c * STRIDE, len = Math.min(N, total - start), delta = N - len;
    const from = start - Math.floor(delta / 2), a = Math.max(0, from), b = Math.min(total, from + N);
    x.fill(0); x.set(L.subarray(a, b), a - from); x.set(R.subarray(a, b), N + a - from);
    const res = await sess.run({ mix: new ort.Tensor("float32", x, [1, 2, N]) });
    const y = res.stems.data, skip = Math.floor(delta / 2);
    rows.forEach((s, k) => {
      for (let ch = 0; ch < 2; ch++) {
        const o = out[k][ch], base = (s * 2 + ch) * N + skip;
        for (let i = 0; i < len; i++) o[start + i] += y[base + i] * win[i];
      }
    });
    for (let i = 0; i < len; i++) weight[start + i] += win[i];
    res.stems.dispose?.();
    self.postMessage({ id, progress: (c + 1) / chunks });
  }
  for (const st of out) for (const o of st) for (let i = 0; i < total; i++) o[i] /= Math.max(weight[i], 1e-8);
  return out;
}

self.onmessage = async e => {
  const { id, op } = e.data;
  try {
    if (op === "audio") { audio = e.data.chs; self.postMessage({ id, result: true }); }
    else if (op === "has") self.postMessage({ id, result: !!sess && sessKey === e.data.key });
    else if (op === "init") self.postMessage({ id, result: await init(e.data.key, e.data.model) });
    else if (op === "separate") {
      const r = await separate(id, e.data.rows);
      self.postMessage({ id, result: r }, r.flat().map(a => a.buffer));
    }
  } catch (err) { self.postMessage({ id, error: String(err && err.message || err) }); }
};
