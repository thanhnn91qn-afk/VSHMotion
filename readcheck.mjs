/**
 * Reading time and subtitles.
 *
 * Text a viewer is meant to read has to stay on screen long enough to be read:
 * from the moment a block is fully in frame it must stay there at least
 *   characters / 15 + 1.5 seconds (and never less than 1.5 s).
 * Rule and numbers from lemo-opuscar's core/render/readcheck.mjs (MIT,
 * 2026 Lemomo (LemoLab)); a Vietnamese syllable's letters count as Latin.
 */
const CPS = 15, PAD = 1.5, MIN = 1.5;

export function needSec(text) {
  const n = [...String(text)].filter((c) => !/\s/.test(c)).length;
  return Math.max(MIN, n / CPS + PAD);
}

/**
 * For "page" scenes: feed it window.TEXTS(t) every frame while rendering, then
 * ask for the blocks that left the screen (or the scene ended) too soon.
 * Only the first unbroken stretch on screen counts, as in lemo's check.
 */
export class TextTracker {
  constructor(W, H) { this.W = W; this.H = H; this.seen = new Map(); this.partial = new Map(); }
  add(t, boxes, step) {
    const vis = new Set();
    for (const b of boxes || []) {
      if (b.pass) continue;
      const key = `${b.id}\u0000${b.text}`;
      if (!(b.x0 >= 0 && b.y0 >= 0 && b.x1 <= this.W && b.y1 <= this.H)) {
        if (!this.partial.has(key)) this.partial.set(key, { id: String(b.id), text: b.text, t0: t });
        continue;
      }
      vis.add(key);
      let s = this.seen.get(key);
      if (!s) this.seen.set(key, (s = { id: String(b.id), text: b.text, t0: t, run: 0, done: false }));
      if (!s.done) s.run = t + step - s.t0;
    }
    for (const [k, s] of this.seen) if (!vis.has(k)) s.done = true;
  }
  /** Lines describing each problem; empty when everything was readable. */
  problems() {
    const out = [];
    for (const s of this.seen.values()) {
      const need = needSec(s.text);
      if (s.run + 0.034 < need) out.push(`"${s.text.slice(0, 40)}" o ${s.t0.toFixed(1)}s: can ${need.toFixed(1)}s, chi co ${s.run.toFixed(1)}s`);
    }
    for (const [k, s] of this.partial) if (!this.seen.has(k)) out.push(`"${s.text.slice(0, 40)}" khong bao gio nam tron trong khung hinh`);
    return out;
  }
}

/**
 * For the HTML styles, which reveal everything early and then hold: an estimate
 * from the scene's on-screen text against its length. Returns a warning or null.
 */
export function estimateScene(s, clipDur) {
  const parts = [s.kicker, s.headline, s.sub, ...(s.lines || []), ...((s.chart || []).map((c) => c.label))].filter(Boolean);
  if (!parts.length) return null;
  const need = needSec(parts.join(" "));
  return clipDur + 1e-6 < need
    ? `${s.id}: chu tren man hinh can khoang ${need.toFixed(1)}s de doc, canh chi dai ${clipDur.toFixed(1)}s - bot chu hoac them loi doc`
    : null;
}

const stamp = (t) => {
  const ms = Math.max(0, Math.round(t * 1000));
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};

/** [{t0, t1, text}] on the final timeline -> .srt text. */
export function toSrt(cues) {
  return cues
    .filter((c) => c.t1 > c.t0 && c.text.trim())
    .map((c, i) => `${i + 1}\n${stamp(c.t0)} --> ${stamp(c.t1)}\n${c.text.trim()}\n`)
    .join("\n");
}
