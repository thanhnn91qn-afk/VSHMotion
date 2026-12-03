/**
 * Shared helpers for "page" scenes (Canvas / WebGL / three.js).
 *
 * Contract (the same as lemo-opuscar's pages, so their demos read across):
 *   window.READY = true        once fonts and images are loaded
 *   window.render(t)           draws the frame at t seconds - a pure function of t:
 *                              no Date.now(), no unseeded Math.random(), no state
 *                              carried from the previous frame
 *   window.TEXTS(t) (optional) [{id, text, x0, y0, x1, y1}] for the reading-time check
 *
 * The pipeline sets window.VSH (pageData in pipeline.mjs) before the page runs.
 * Opened on its own in a browser the page falls back to DEMO below, so a page
 * can be worked on without a build.
 */
const DEMO = {
  id: "demo", dur: 10, w: 1920, h: 1080, portrait: false,
  kicker: "VSHMotion", headline: "Trang thử nghiệm", sub: "",
  lines: [], chart: [], stat: null, value: null, voice: "", cues: null,
  params: {}, logo: "/assets/logo.png", photo: null,
};

export const V = Object.assign({}, DEMO, window.VSH || {});

/** Second at which item i (a line, a chart bar) is spoken; spread evenly when the TTS gave no cue. */
export function cue(i, n = V.lines.length || V.chart.length || 1, start = 1.0) {
  const c = V.cues && V.cues[i];
  if (c != null) return c;
  const step = Math.max(0.9, (V.dur - start - 1.2) / Math.max(1, n));
  return start + i * step;
}

/** Hospital palette, matching build-16x9.mjs. */
export const C = {
  navy: "#071e33", deep: "#0e3557", mint: "#7ff0c8", green: "#12a37a",
  red: "#d64545", ink: "#173247", paper: "#f6f3ea", white: "#ffffff",
};

const FONT_DIR = "/node_modules/@fontsource/be-vietnam-pro/files/";
/** Be Vietnam Pro (Latin + Vietnamese subsets) as "BVP", weights 500/700/800. */
export async function loadFonts() {
  const faces = [];
  for (const w of [500, 700, 800]) for (const sub of ["latin", "vietnamese"]) {
    const range = sub === "latin"
      ? "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
      : "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB";
    const f = new FontFace("BVP", `url(${FONT_DIR}be-vietnam-pro-${sub}-${w}-normal.woff2)`, { weight: String(w), unicodeRange: range });
    faces.push(f.load().then((x) => document.fonts.add(x)));
  }
  await Promise.all(faces);
}

export function loadImage(src) {
  return new Promise((ok, bad) => {
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = () => bad(new Error("khong tai duoc anh " + src));
    im.src = src;
  });
}

/** Word-wrap for canvas text: returns the lines that fit in maxW. */
export function wrap(ctx, text, maxW) {
  const out = [];
  let line = "";
  for (const word of String(text).split(/\s+/)) {
    const t = line ? line + " " + word : word;
    if (ctx.measureText(t).width > maxW && line) { out.push(line); line = word; } else line = t;
  }
  if (line) out.push(line);
  return out;
}
