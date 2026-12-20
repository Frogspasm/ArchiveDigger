"""Build the stem models the web version loads, into models/ (not in git).

    python tools/make_stem_model.py            # all three
    python tools/make_stem_model.py htdemucs_6s

Downloads StemSplitio's ONNX exports of Meta's HT-Demucs (MIT) from Hugging Face, the half-size
"fp16weights" files, and switches the float64 parts of each graph (the iSTFT overlap-add) to
float32, because onnxruntime-web has no float64 kernels for them. Output matches the original
within ~1e-7.

    htdemucs      1 file  -> models/htdemucs_web.onnx                 (4 stems)
    htdemucs_ft   4 files -> models/htdemucs_ft_<stem>_web.onnx       (one specialist per stem)
    htdemucs_6s   1 file  -> models/htdemucs_6s_web.onnx              (6 stems: + guitar, piano)

Needs: pip install onnx numpy (any Python; not the app's venv). build_web.py then splits each file
into 20 MB parts in dist/models/ (static hosts limit file sizes)."""
import sys, urllib.request
from pathlib import Path
import numpy as np, onnx
from onnx import numpy_helper, TensorProto

HF = "https://huggingface.co/StemSplitio/{repo}/resolve/main/{file}"
MODELS = {
    "htdemucs": [("htdemucs-onnx", "htdemucs_fp16weights.onnx", "htdemucs_web.onnx")],
    "htdemucs_ft": [("htdemucs-ft-onnx", f"htdemucs_ft_{s}_fp16weights.onnx", f"htdemucs_ft_{s}_web.onnx")
                    for s in ("drums", "bass", "other", "vocals")],
    "htdemucs_6s": [("htdemucs-6s-onnx", "htdemucs_6s_fp16weights.onnx", "htdemucs_6s_web.onnx")],
}
OUT = Path(__file__).resolve().parent.parent / "models"


def to_float32(src: Path, dst: Path):
    m = onnx.load(str(src))
    n = 0
    for node in m.graph.node:
        for a in node.attribute:
            if node.op_type == "Cast" and a.name == "to" and a.i == TensorProto.DOUBLE:
                a.i = TensorProto.FLOAT; n += 1
            if a.type == onnx.AttributeProto.TENSOR and a.t.data_type == TensorProto.DOUBLE:
                a.t.CopyFrom(numpy_helper.from_array(numpy_helper.to_array(a.t).astype(np.float32), a.t.name)); n += 1
    for i, t in enumerate(m.graph.initializer):
        if t.data_type == TensorProto.DOUBLE:
            m.graph.initializer[i].CopyFrom(numpy_helper.from_array(numpy_helper.to_array(t).astype(np.float32), t.name)); n += 1
    for vi in list(m.graph.value_info) + list(m.graph.input) + list(m.graph.output):
        if vi.type.tensor_type.elem_type == TensorProto.DOUBLE:
            vi.type.tensor_type.elem_type = TensorProto.FLOAT
    onnx.checker.check_model(m)
    onnx.save(m, str(dst))
    print(f"  switched {n} float64 items to float32 -> {dst.name} ({dst.stat().st_size / 1e6:.0f} MB)")


def main(names):
    OUT.mkdir(exist_ok=True)
    for name in names:
        print(name)
        for repo, file, out in MODELS[name]:
            src = OUT / "src" / file
            src.parent.mkdir(exist_ok=True)
            if not src.exists():
                print("  downloading", file)
                urllib.request.urlretrieve(HF.format(repo=repo, file=file), src)
            to_float32(src, OUT / out)


if __name__ == "__main__":
    main(sys.argv[1:] or list(MODELS))
