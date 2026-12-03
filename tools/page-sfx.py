"""Synthesise the sound effects a "page" scene asks for, on the exact frame.

    python tools/page-sfx.py <out.wav> <dur_seconds> <events.json>

events.json: [{"t": 1.25, "sfx": "click", "gain": 0.8, "pan": -0.3, "d": 0.4}, ...]
(t in seconds from the scene start; gain, pan and d optional). The page lists
them as window.EV. Sounds come from core/audio/sfx.py (lemo-opuscar, MIT).
Writes a 48 kHz mono 16-bit wav as long as the scene.
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "core" / "audio"))
import sfx  # noqa: E402

# name -> how to make it; d is the length for the sounds that take one
MAKERS = {
    "click": lambda g, d: sfx.click(v=g),
    "clack": lambda g, d: sfx.clack(v=g),
    "crash": lambda g, d: sfx.crash(v=g),
    "whoosh": lambda g, d: sfx.whoosh(d=d or 0.35, v=g),
    "creak": lambda g, d: sfx.creak(v=g),
    "thump": lambda g, d: sfx.thump(v=g),
    "step": lambda g, d: sfx.step(v=g),
    "ding": lambda g, d: sfx.ding(v=g),
    "pop": lambda g, d: sfx.pop(v=g),
    "rumble": lambda g, d: sfx.rumble(d=d or 1.5, v=g),
    "heartbeat": lambda g, d: sfx.heartbeat(v=g),
}


def main():
    out, dur, events = sys.argv[1], float(sys.argv[2]), json.loads(Path(sys.argv[3]).read_text("utf-8"))
    n = int(round(dur * sfx.SR))
    buf = np.zeros((n, 2), np.float32)
    for e in events:
        make = MAKERS.get(e.get("sfx"))
        if not make:
            sys.exit(f"page-sfx: khong co tieng '{e.get('sfx')}'. Co: {', '.join(MAKERS)}")
        x = make(float(e.get("gain", 1.0)), e.get("d"))
        sfx.add(buf, x, float(e["t"]), 1.0, float(e.get("pan", 0.0)))
    mono = buf.mean(axis=1)
    peak = float(np.abs(mono).max()) if len(mono) else 0.0
    if peak > 0.95:
        mono *= 0.95 / peak
    pcm = (np.clip(mono, -1, 1) * 32767).astype("<i2")
    with wave.open(out, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sfx.SR)
        w.writeframes(pcm.tobytes())


if __name__ == "__main__":
    main()
