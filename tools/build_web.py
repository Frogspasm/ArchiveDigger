"""Build CrateDigger Web: a static site in dist/ that runs with no server.

    python tools/build_web.py

What it does:
- copies static/ into dist/ (except engine.js, the desktop engine),
- makes index.html load engine-web.js instead of engine.js,
- turns every /static/... path into a relative one (so the site works from any folder,
  e.g. a GitHub Pages project URL), with ?v=<content hash> so browsers fetch new versions,
- fixes manifest.json paths the same way.

dist/ is the whole site: upload its contents to any static host. Try it locally with
    python -m http.server 8767 --directory dist
"""
from __future__ import annotations

import hashlib
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "static"
DIST = ROOT / "dist"
SKIP = {"engine.js"}  # desktop engine: talks to the FastAPI server
# the web version's public name (the desktop app, and the shared source files, say CrateDigger)
WEB_NAME = "ArchiveDigger"
NAME_RE = re.compile(r"\bCrateDigger\b")  # whole word: leaves the MPC's CrateDiggerKits folder alone
# sw.js is web-only (the desktop app never registers it)


def short_hash(p: Path) -> str:
    return hashlib.sha1(p.read_bytes()).hexdigest()[:10]


def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    for f in SRC.iterdir():
        if f.is_file() and f.name not in SKIP:
            shutil.copy2(f, DIST / f.name)
    # stem models (models/*_web.onnx, made by make_stem_model.py; not in git): 20 MB parts + a
    # manifest each, because static hosts cap file sizes (Cloudflare Pages: 25 MiB)
    models = sorted((SRC.parent / "models").glob("*_web.onnx"))
    if models:
        (DIST / "models").mkdir()
    for model in models:
        data, part, parts, stem = model.read_bytes(), 20 * 1024 * 1024, [], model.stem
        for i in range(0, len(data), part):
            name = f"{stem}.onnx.{i // part:02d}"
            (DIST / "models" / name).write_bytes(data[i:i + part]); parts.append(name)
        (DIST / "models" / f"{stem}.json").write_text(json.dumps(
            {"size": len(data), "sha1": hashlib.sha1(data).hexdigest()[:16], "parts": parts}), "utf-8")
    if not any(m.stem == "htdemucs_web" for m in models):
        print("note: models/htdemucs_web.onnx is missing (tools/make_stem_model.py), so stems won't work")
    # third-party code and models (Basic Pitch, ...), loaded only when a feature needs them
    if (SRC / "vendor").is_dir():
        shutil.copytree(SRC / "vendor", DIST / "vendor")

    # the analysis worker isn't named in index.html: stamp its version into the files that load it
    av = hashlib.sha1((SRC / "analysis.js").read_bytes() + (SRC / "analysis-worker.js").read_bytes() + (SRC / "stems-worker.js").read_bytes()).hexdigest()[:10]
    vh = hashlib.sha1()
    for f in sorted((SRC / "vendor").rglob("*")) if (SRC / "vendor").is_dir() else []:
        if f.is_file():
            vh.update(f.name.encode()); vh.update(f.read_bytes())
    vv = vh.hexdigest()[:10]
    for name in ("engine-web.js", "analysis-worker.js"):
        f = DIST / name
        f.write_text(f.read_text("utf-8").replace("__ANALYSIS_V__", av).replace("__VENDOR_V__", vv), "utf-8")
    f = DIST / "app.js"  # its messages name the app (before index.html stamps its version)
    f.write_text(NAME_RE.sub(WEB_NAME, f.read_text("utf-8")), "utf-8")

    html =(SRC / "index.html").read_text("utf-8")
    html = html.replace('"/static/engine.js"', '"/static/engine-web.js"')

    def rel(m: re.Match) -> str:
        name = m.group(1)
        f = DIST / name
        if not f.exists():
            raise SystemExit(f"index.html points at a missing file: {name}")
        return f'"{name}?v={short_hash(f)}"' if f.suffix in (".js", ".css") else f'"{name}"'

    html = re.sub(r'"/static/([^"?#]+)"', rel, html)
    if "/static/" in html or "/api/" in html:
        raise SystemExit("index.html still has a server path in it")
    html = NAME_RE.sub(WEB_NAME, html)
    (DIST / "index.html").write_text(html, "utf-8")

    man = json.loads((SRC / "manifest.json").read_text("utf-8"))
    man["start_url"] = "./"
    man["scope"] = "./"
    for icon in man.get("icons", []):
        icon["src"] = icon["src"].replace("/static/", "")
    man["name"] = man["short_name"] = WEB_NAME
    (DIST / "manifest.json").write_text(json.dumps(man, indent=1), "utf-8")

    for js in DIST.glob("*.js"):  # our own scripts (vendor/ is third-party)
        if re.search(r"""["'`]/(api|library)/""", js.read_text("utf-8")) and js.name != "engine-web.js":
            raise SystemExit(f"{js.name} still calls the desktop server")
    files = sorted(p.name for p in DIST.iterdir() if p.is_file()) + [p.name + "/" for p in DIST.iterdir() if p.is_dir()]
    print(f"built {DIST} ({len(files)} files): {', '.join(files)}")


if __name__ == "__main__":
    main()
