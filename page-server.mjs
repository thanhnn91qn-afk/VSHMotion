/**
 * A static server for "page" scenes. ES modules (three.js, core/lib.js) do not
 * load over file://, so these pages are served from the repo root on 127.0.0.1:
 * /pages/<name>/index.html, /core/..., /node_modules/three/..., /assets/...
 *
 * Adapted from lemo-opuscar core/render/serve.mjs (MIT, 2026 Lemomo (LemoLab)).
 */
import http from "node:http";
import { readFile } from "node:fs";
import { resolve, sep, extname } from "node:path";

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif",
  ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".otf": "font/otf",
  ".gltf": "model/gltf+json", ".glb": "model/gltf-binary", ".bin": "application/octet-stream",
  ".hdr": "application/octet-stream", ".wasm": "application/wasm", ".txt": "text/plain; charset=utf-8",
};

/** URL path -> file under root, or null when it escapes the root. */
export function resolveRequest(root, url) {
  let u;
  try { u = decodeURIComponent(url.split("?")[0].split("#")[0]); } catch { return null; }
  if (u.includes("\0")) return null;
  const p = resolve(root, "." + sep + u.replace(/^\/+/, ""));
  return p === root || p.startsWith(root + sep) ? p : null;
}

export function serve(root) {
  return new Promise((done) => {
    const server = http.createServer((q, r) => {
      const send = (code, body) => { r.writeHead(code, { "Content-Type": "text/plain" }); r.end(body); };
      if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(q.headers.host || "")) return send(403, "bad host");
      const p = resolveRequest(root, q.url);
      if (!p) return send(403, "outside root");
      readFile(p, (e, d) => {
        if (e) return send(404, "not found");
        r.writeHead(200, { "Content-Type": TYPES[extname(p).toLowerCase()] || "application/octet-stream" });
        r.end(d);
      });
    });
    server.listen(0, "127.0.0.1", () => done({ server, port: server.address().port }));
  });
}
