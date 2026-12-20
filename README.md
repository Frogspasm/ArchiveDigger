# ArchiveDigger

Dig through old records on the [Internet Archive](https://archive.org) (78s, LPs, tapes, concert
recordings) and turn what you find into samples: chops, loops, MPC drum kits, stems and MIDI.

It runs entirely in your browser. There's no account and no server: your browser fetches the records
straight from archive.org and does the work itself (tempo and key, chopping, stem separation on the
GPU, MIDI). Your library stays in your browser.

**Use it:** https://frogspasm.github.io/ArchiveDigger/ (Chrome or Edge on a computer works best; stem
separation needs a good graphics card).

## Rights

ArchiveDigger is an idea generator, nothing more. A lot of the records marked Public Domain on
archive.org are not. It is your responsibility to make sure the samples you use are truly in the
Public Domain or not.

## Building

    python tools/make_stem_model.py   # once: downloads and converts the stem models (pip install onnx numpy)
    python tools/build_web.py         # writes the site to dist/
    python -m http.server 8767 --directory dist

GitHub Actions does both on every push to `main` and publishes `dist/` on GitHub Pages.

## Credits

Recordings: the Internet Archive and its contributors. Tempo, beats and key: a JavaScript port of
methods from [librosa](https://librosa.org) (ISC). MIDI: [Basic Pitch](https://basicpitch.spotify.com)
by Spotify (Apache-2.0). Stems: [HT-Demucs](https://github.com/facebookresearch/demucs) by Meta (MIT),
as ONNX by StemSplitio (MIT), run with ONNX Runtime Web (MIT). See
`static/vendor/THIRD_PARTY_LICENSES.txt`. ArchiveDigger is not part of or endorsed by the Internet Archive.
