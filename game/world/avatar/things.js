import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./things.js";$run.rule=3;






import { back, by, clamp, formOf, measureOf, mix, roomOf, turned, turnRows } from "./forms.js";
import { hangsDown, roundLimb, roundNeck } from "./rings.js";
import { endsIn, quivered, quiverOf, sheathed, sheathedIn } from "./sheaths.js";
const D = Math.PI / 180;
const deep = (t, k) => t.map((v) => Math.round(clamp(k <= 1 ? v * k : v + (255 - v) * (k - 1), 0, 255))), light = (t) => 0.3 * t[0] + 0.59 * t[1] + 0.11 * t[2];

const beside = (t, k = 0.72) => (light(t) < 46 ? deep(t, 1 + (1 - k) * 0.42) : deep(t, k));

export function board(w, h, r, top = 1, low = r, n = 3) {
  const o = [], at = [[w, -h, low, -90], [w * top, h, r, 0], [-w * top, h, r, 90], [-w, -h, low, 180]]; for (const [x, y, q0, a] of at) { const q = Math.max(0.0008, Math.min(q0, w * Math.min(1, top) * 0.98, h * 0.98)), cx = x - Math.sign(x) * q, cy = y - Math.sign(y) * q; for (let k = 0; k <= n; k++) { const e = (a + (90 * k) / n) * D; o.push(cx + Math.cos(e) * q, cy + Math.sin(e) * q); } } return o;
}

function round(P, n = 4) { const o = [], N = P.length; for (let i = 0; i < N; i++) { const [a, b, c, d] = [P[(i + N - 1) % N], P[i], P[(i + 1) % N], P[(i + 2) % N]]; for (let k = 0; k < n; k++) { const t = k / n; for (const e of [0, 1]) o.push(0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t * t * t)); } } return o; }
const grown = (run, k, y = k) => run.map((v, i) => v * (i % 2 ? y : k));

export function bench(c, yaw, part, tone, matter) {
  const R = turnRows([0, yaw, 0]), at = (p) => by(R, p).map((v, k) => v + c[k]), L = [], straps = [], rings = [], flat = [0, 0, 0];
  const put = (s) => { const o = { tone, matter, print: null, carve: false, mirror: false, eye: false, mouth: false, round: 0.004, part, till: 2, ...s, at: at(s.at ?? flat), turn: s.points ? flat : turned(R, s.turn ?? flat) }; if (s.to) o.to = at(s.to); if (s.points) o.points = s.points.map(at); L.push(o); return o; };
  
  return { L, straps, rings, at, put, far: (at, size, o = {}) => put({ shape: "box", at, size, round: Math.min(...size) * 0.5, since: 3, till: 9, ...o }), slab: (run, z, thick, o = {}) => put({ shape: "slab", runs: Array.isArray(run[0]) ? run : [run], thick, ...o, at: [o.at?.[0] ?? 0, o.at?.[1] ?? 0, z] }), curve: (points, r, o = {}) => put({ shape: "curve", points, r, ends: "round", ...o }) };
}

function over(B, w, h, d, high, { z = 0, ...o }, x = 0) { const n = w > 0.04 ? 8 : 6, run = []; for (let k = 0; k <= n; k++) run.push(Math.cos((k / n) * Math.PI) * d, Math.sin((k / n) * Math.PI) * high); B.slab(run, z, w * 2, { at: [x, h], turn: [0, 90, 0], round: Math.min(0.004, w * 0.4), ...o }); }

function stud(B, x, y, z, r, tone) { B.put({ shape: "lathe", at: [x, y, z], turn: [90, 0, 0], profile: [[r, -r * 0.5], [r, r * 0.12], [r * 0.66, r * 0.46], [0, r * 0.58]], tone, matter: "metal", till: 1 }); }
function buckle(B, x, y, z, w, h, tone, till = 2) { B.slab([board(w, h, w * 0.3, 1, w * 0.3, 1), board(w * 0.54, h * 0.5, w * 0.1, 1, w * 0.1, 1)], z, 0.0055, { at: [x, y], tone, matter: "metal", round: 0.0022, till }); }
const band = (B, x, y0, y1, z, w, tone, o) => B.slab(board(w, (y1 - y0) / 2, w * 0.7, 1, w * 0.7, 2), z, 0.006, { at: [x, (y0 + y1) / 2], tone, round: 0.0022, ...o });

function loops(B, xs, w, y0, d, tone, round = false) { for (const x of xs) B.straps.push({ part: B.L[0].part, from: B.at([x, y0, -d]), wide: w, thick: round ? w * 1.6 : 0.006, tone, matter: round ? "cloth" : "leather" }); }

function pouch(B, w, h, d, T, o) {
  const q = Math.min(w, h), r = q * 0.42, body = board(w, h * 0.97, r * 0.6, 0.94, r, 3), flapLow = o.low ?? -h * 0.12, fh = (h * 0.95 - flapLow) / 2, fy = flapLow + fh, zf = d * 0.98, strap = clamp(w * 0.2, 0.005, 0.0125), wf = w * 0.95;
  B.slab(body, 0, d * 2, { at: [0, -h * 0.03], round: Math.min(d * 0.85, q * 0.5) }); B.slab(grown(body, 1 + 0.003 / w, 1 + 0.003 / h), -d * 0.2, Math.min(0.011, d * 0.5), { at: [0, -h * 0.03], tone: T.deep, round: 0.003, till: 1 });
  
  const flap = board(wf, fh, 0.004, 0.96, Math.min(r * 1.25, fh * 0.9), 3); over(B, w * 0.9, h * 0.86, d * 1.07, h * 0.17, { tone: T.flap, matter: T.flapMatter });
  if (T.trim) B.slab(grown(flap, 1 + 0.0035 / w, 1 + 0.0035 / fh), zf + 0.0015, 0.007, { at: [0, fy - 0.002], turn: [-3, 0, 0], tone: T.trim, matter: T.trimMatter, round: 0.003 });
  B.slab(flap, zf + 0.0035, 0.0095, { at: [0, fy], turn: [-3, 0, 0], tone: T.flap, matter: T.flapMatter, round: 0.004 });
  const zs = zf + 0.0105, two = w > 0.055; for (const x of two ? [-w * 0.5, w * 0.5] : [0]) { band(B, x, flapLow - Math.min(0.018, h * 0.28), h * 0.62, zs, strap, T.deep, { turn: [-2, 0, 0] }); if (!o.studs && (two || q > 0.045)) buckle(B, x, flapLow + 0.009, zs + 0.0025, strap * 1.5, strap * 1.3, T.metal); else stud(B, x, flapLow + 0.009, zs + 0.003, Math.max(0.0055, strap * 0.8), T.metal); }
  B.far([0, -h * 0.02, 0], [w, h * 0.98, d]); B.far([0, (h * 1.03 + flapLow) / 2, 0.003], [w * 0.97, (h * 1.03 - flapLow) / 2, d * 1.03], { tone: T.flap, matter: T.flapMatter });
  if (o.hangs) loops(B, w > 0.03 ? [-w * 0.55, w * 0.55] : [0], clamp(w * 0.2, 0.006, 0.012), h * 0.6, d, T.deep);
}

function holster(B, w, h, d, T, o) {
  const side = o.ahead, P = [[-0.96, 0.62], [-0.9, 0.97], [-0.2, 1], [0.94, 0.76], [1, 0.34], [0.66, 0], [0.46, -0.4], [0.4, -0.88], [0.1, -1], [-0.36, -1], [-0.64, -0.8], [-0.82, -0.1]].map(([x, y]) => [x * w * side, y * h]), body = round(side < 0 ? P.slice().reverse() : P, 2);
  B.slab(body, 0, d * 1.9, { round: d * 0.8 }); B.slab(grown(body, 1 + 0.0035 / w, 1 + 0.0035 / h), -d * 0.15, Math.min(0.01, d * 0.5), { tone: T.deep, round: 0.003, till: 1 });
  
  B.slab(board(w * 0.98, h * 0.085, 0.006, 1, 0.006, 1), d * 0.1, d * 1.98, { at: [-w * 0.01 * side, h * 0.6], turn: [0, 0, -5 * side], tone: T.deep, round: 0.005 }); band(B, -w * 0.3 * side, h * 0.42, h * 0.98, d * 0.98 + 0.003, w * 0.24, T.flap); over(B, w * 0.24, h * 0.92, d * 1.1, h * 0.12, { tone: T.flap }, -w * 0.3 * side); stud(B, -w * 0.3 * side, h * 0.54, d * 0.98 + 0.008, Math.max(0.0055, w * 0.14), T.metal);
  B.far([-w * 0.1 * side, 0, 0], [w * 0.8, h, d * 0.9]);
  if (o.hangs) loops(B, [-w * 0.1 * side], w * 0.5, h * 0.6, d, T.deep);
}

function sack(B, w, h, d, T, o) {
  const k = d / w, f = { shape: "lathe", flat: k }; B.put({ ...f, profile: [[0, -h], [w * 0.62, -h * 0.94], [w, -h * 0.42], [w * 0.82, h * 0.08], [w * 0.34, h * 0.5], [0, h * 0.56]] });
  B.put({ ...f, profile: [[w * 0.3, h * 0.48], [w * 0.4, h * 0.66], [w * 0.6, h * 0.92], [w * 0.3, h * 0.74], [0, h * 0.7]], ridges: { n: 6, deep: w * 0.16, rows: 0, sharp: false } });
  B.put({ ...f, profile: [[w * 0.3, h * 0.47], [w * 0.43, h * 0.5], [w * 0.43, h * 0.57], [w * 0.3, h * 0.6]], tone: T.deep });
  const c = Math.max(0.0026, w * 0.075); for (const [x, y, e] of [[0.2, -0.1, 9], [0.02, -0.24, -7]]) { B.slab(board(c, h * (0.54 - y) / 2, c * 0.8, 1, c * 0.8, 1), d * 0.8, c * 1.6, { at: [w * x, (h * (0.54 + y)) / 2], turn: [-30, 0, e], tone: T.deep, round: c * 0.6, till: 1 }); B.put({ shape: "ball", at: [w * (x + e * 0.012), h * y, d * 1.03], r: c * 1.9, tone: T.trim ?? T.metal, matter: T.trim ? "wood" : "metal", till: 1 }); }
  B.put({ ...f, profile: [[0, -h], [w, -h * 0.42], [w * 0.34, h * 0.5], [w * 0.56, h * 0.9], [0, h * 0.8]], since: 3, till: 9 });
  if (o.hangs) loops(B, [-w * 0.1, w * 0.1], c * 1.1, h * 0.52, d * 0.5, T.deep, true);
}

function canteen(B, w, h, d, T, o) {
  const r = Math.max(w, h), t = [90, 0, 0]; B.put({ shape: "lathe", turn: t, profile: [[0, -d], [r * 0.7, -d * 0.9], [r * 0.98, -d * 0.3], [r * 0.98, d * 0.3], [r * 0.7, d * 0.9], [0, d]], till: 9 });
  B.put({ shape: "lathe", turn: t, profile: [[r * 0.95, -d * 0.36], [r * 1.04, -d * 0.3], [r * 1.04, d * 0.3], [r * 0.95, d * 0.36]], hard: true, tone: T.strap }); B.slab(board(r * 0.17, r * 0.96, 0.004, 1, 0.004, 1), 0, d * 2 + 0.007, { tone: T.strap, matter: "leather", round: 0.004 }); buckle(B, 0, r * 0.3, d + 0.005, r * 0.25, r * 0.18, T.metal);
  B.put({ shape: "lathe", at: [0, r * 0.94, 0], profile: [[r * 0.24, 0], [r * 0.22, r * 0.14], [r * 0.31, r * 0.15], [r * 0.31, r * 0.36], [0, r * 0.4]], hard: true, tone: T.metal, matter: "metal" });
  if (o.hangs) loops(B, [0], r * 0.17, r * 0.9, d, T.strap);
}

function canned(B, w, h, d, T, { hangs, low }) {
  const r = Math.min(w, d) * 0.78, up = Math.max(h * 1.6, low ?? 0), t = 0.0045, turned9 = (profile, o) => B.put({ shape: "lathe", profile, hard: true, ...o });
  turned9([[0, -h], [r * 0.9 + t, -h], [r + t, -h * 0.9], [r + t * 1.3, h * 0.96], [r + t * 0.6, h], [r, h * 0.96], [r, h * 0.8]]); turned9([[r + t, h * 0.6], [r + t * 2.2, h * 0.63], [r + t * 2.2, h * 0.85], [r + t, h * 0.88]], { tone: T.deep }); stud(B, 0, h * 0.74, r + t * 2.2 + 0.001, 0.0048, T.metal);
  turned9([[0, -h * 0.9], [r * 0.97, -h * 0.9], [r * 0.97, up - r * 0.56], [r * 1.02, up - r * 0.52], [r * 1.02, up - r * 0.42], [r * 0.92, up - r * 0.36], [r * 0.64, up - r * 0.1], [r * 0.42, up], [0, up]], { tone: T.flap, matter: T.flapMatter }); turned9([[r * 0.34, up - 0.002], [r * 0.4, up + r * 0.08], [r * 0.4, up + r * 0.44], [r * 0.3, up + r * 0.54], [0, up + r * 0.54]], { tone: T.trim ?? T.metal, matter: "plastic" });
  B.far([0, 0, 0], [r + t, h, r + t]); B.far([0, (up + h) / 2, 0], [r * 0.9, (up - h) / 2 + r * 0.3, r * 0.9], { tone: T.flap, matter: T.flapMatter }); if (hangs) loops(B, [0], r * 0.5, h * 0.5, r + t, T.deep);
}

function sporran(B, w, h, deep9, T) {
  const d = Math.min(deep9, w * 0.36);
  const body = round([[-0.8, 0.8], [0.8, 0.8], [1, 0.2], [0.8, -0.65], [0, -1.02], [-0.8, -0.65], [-1, 0.2]].map(([x, y]) => [x * w, y * h]).reverse(), 3); B.slab(body, 0, d * 2, { round: d * 0.85 });
  const top = round([[-0.98, 0.58], [-0.86, 0.96], [0, 1.14], [0.86, 0.96], [0.98, 0.58], [0, 0.3]].map(([x, y]) => [x * w * 1.04, y * h]).reverse(), 3); B.slab(top, d * 0.16, d * 2, { tone: T.flap, matter: "metal", round: 0.0049, till: 9 }); B.slab(grown(top, 0.8, 0.8), d * 0.16 + 0.003, d * 2, { at: [0, h * 0.15], tone: deep(T.flap, 0.78), matter: "metal", round: 0.004, till: 1 }); stud(B, 0, h * 0.72, d * 1.18 + 0.004, w * 0.15, T.flap);
  for (const m of [1, -1]) B.rings.push({ part: B.L[0].part, from: B.at([m * w * 0.95, h * 0.78, 0]), line: [null, [m * 0.15, 0.008, 0.1], [m * 0.2, 0.018, 0], [m * 0.145, 0.026, -0.12], [0, 0.03, -0.16]], make: "links", wide: 0.0042, thick: 0.0054, tone: T.flap, matter: "metal" }); B.far([0, -h * 0.1, 0], [w * 0.9, h * 0.85, d]);
  for (const x of [-0.5, 0, 0.5]) { const y = x ? h * 0.08 : -h * 0.12, z = d * 1.02; B.slab(board(0.0026, (h * 0.42 - y) / 2, 0.002, 1, 0.002, 1), z, 0.005, { at: [x * w, (h * 0.42 + y) / 2], tone: T.flap, matter: "metal", round: 0.0018, till: 1 });
    B.put({ shape: "lathe", at: [x * w, y, z + 0.005], profile: [[w * 0.12, -h * 0.17], [w * 0.14, -h * 0.13], [w * 0.05, 0], [0, 0.002]], tone: T.flap, matter: "metal" }); B.put({ shape: "lathe", at: [x * w, y - h * 0.15, z + 0.005], profile: [[0, -h * 0.46], [w * 0.17, -h * 0.45], [w * 0.11, 0], [0, 0.002]], tone: T.trim ?? deep(T.body, 1.5), matter: "hair" }); }
}


export function toolsOf(size, tone, tone2, tone3, matter, at, low = 0.98, held = false) {
   const [px, pz, yaw, w, h, d] = held ? [0.155, 0.108, 50, 0.076, 0.088, 0.044] : [0.121, 0.145, AHEAD / D, 0.06, 0.07, 0.034], y = low - 0.012, shapes = [], straps = [], T = { body: tone, deep: beside(tone), flap: tone2, flapMatter: matter, metal: tone3, trim: null, strap: beside(tone, 0.6) }; let part = 0;
  const hang = (p, yaw, make) => { const B = bench(p.map((v, k) => v - at[k]), yaw, ++part, tone, matter); make(B); for (const s of B.straps) straps.push({ ...s, from: s.from.map((v, k) => v + at[k]) }); shapes.push(...B.L); };
  for (const s of [1, -1]) hang([s * px, y - h * size, pz], s * yaw, (B) => pouch(B, w * size, h * size, d * size, T, { hangs: true, studs: true, low: 0.23 * h * size })); hang([0, y - 0.052 * size, -0.13], 180, (B) => pouch(B, 0.064 * size, 0.05 * size, 0.024 * size, T, { hangs: true, studs: true, low: 0.006 * size }));
  
  hang([0.178, y - 0.05, -0.05], 90, (B) => { const k = 1.35 * size, steel = { tone: tone2, matter: "metal", till: 3 }, run = (P) => P.map((v) => v * k); B.put({ shape: "lathe", profile: [[0, -0.116], [0.0115, -0.114], [0.013, -0.1], [0.0115, -0.04], [0.0095, 0.02], [0.009, 0.095], [0, 0.096]].map(run), tone: deep(tone, 1.18), matter: "plastic", till: 3 }); B.put({ shape: "lathe", at: [0, 0.03 * k, 0], profile: [[0.011, -0.01], [0.0155, -0.009], [0.0155, 0.009], [0.011, 0.01]].map(run), hard: true, tone: T.deep });
    B.put({ shape: "box", at: run([0, 0.098, 0]), size: run([0.0155, 0.0125, 0.0115]), round: 0.004, ...steel }); B.put({ shape: "lathe", at: run([-0.013, 0.098, 0]), turn: [0, 0, 90], profile: [[0, 0], [0.0085, 0], [0.0085, 0.014], [0.0135, 0.018], [0.0135, 0.03], [0, 0.0315]].map(run), hard: true, ...steel }); B.slab(run([0.01, 0.089, 0.032, 0.093, 0.054, 0.08, 0.057, 0.084, 0.036, 0.103, 0.01, 0.107]), 0, 0.017 * k, { round: 0.003, ...steel });
    loops(B, [0], 0.0105, 0.038 * k, 0.0155 * k, T.deep); });
  return { shapes, straps };
}

export function stethoscopeOf(tone, tone2, matter, at) {
  const L = [], make = (p, part, f) => { const B = bench(p.map((v, k) => v - at[k]), 0, part, tone2, "metal"); f(B); L.push(...B.L); }, y = 1.245, z = at[2] + 0.1, tube = { wide: 0.0046, thick: 0.0085, tone, matter }, low = 1.115;
  make([0, y, z], 1, (B) => { B.put({ shape: "lathe", profile: [[0, -0.016], [0.0058, -0.014], [0.0068, 0.002], [0.0098, 0.014], [0, 0.017]], till: 9 }); });
  make([0, low, z], 2, (B) => { const t = [90, 0, 0]; B.put({ shape: "lathe", turn: t, profile: [[0, -0.006], [0.019, -0.006], [0.0215, -0.002], [0.0215, 0.004], [0.0165, 0.007], [0, 0.0075]], till: 9 }); B.put({ shape: "lathe", turn: t, profile: [[0, 0.005], [0.0135, 0.0078], [0, 0.0084]], tone: deep(tone2, 0.72), till: 1 }); B.put({ shape: "lathe", at: [0, 0.026, 0], profile: [[0, -0.008], [0.0055, -0.006], [0.0055, 0.006], [0, 0.008]], till: 2 }); });
  return { shapes: L, straps: [...[1, -1].map((m) => ({ ...tube, part: 1, from: [m * 0.004, y + 0.012, z], way: [null, [m * 0.07, 1.452, 0.01], [m * 0.004, 1.448, -0.09]] })), { ...tube, part: 2, from: [0, low + 0.028, z], way: [null, null, [0, y - 0.012, z]], ends: 1, snug: true }] };
}

function rag(B, w, h, d, T, o) {
  const end = (P, z, e, turn) => B.slab(round(P.map(([x, y]) => [x * w * 1.15, y * h * 1.1]).reverse(), 2), z, 0.0065, { turn: [0, turn, 0], round: 0.003, ...e }); end([[-0.5, 1], [0.35, 1], [0.8, 0.1], [0.62, -1.02], [0.05, -0.82], [-0.7, -0.95], [-0.85, 0]], 0, { tone: T.deep }, 6); end([[-0.3, 1], [0.5, 1], [0.95, 0.2], [1.05, -0.5], [0.5, -0.78], [-0.1, -0.62], [-0.45, 0.2]], 0.0085, {}, -9);
  for (const [x, l] of [[-0.12, 0.5], [0.3, 0.62]]) B.slab(board(w * 0.05, h * l * 0.5, w * 0.05, 1, w * 0.05, 1), 0.012, 0.006, { at: [x * w, h * (1 - l * 0.5)], turn: [0, 0, x * 30], tone: T.deep, round: 0.0025, till: 1 });
  B.far([0.1 * w, 0, 0], [w * 0.8, h, 0.008]); if (o.hangs) loops(B, [0], w * 0.45, h * 0.8, 0.004, T.body);
}

export function packOf(size, tone, tone2, tone3, matter) {
  const w = 0.132 * size, h = 0.168 * size, d = 0.056 * size, B = bench([0, 0.016, -0.016 - d], 180, 1, tone, matter),  T = { lid: tone2, deep: deep(tone2, 0.66), flap: deep(tone, 0.86), metal: tone3 }, body = board(w, h, 0.05, 0.9, 0.04, 3);
  B.slab(body, 0, d * 2, { round: 0.036 }); B.slab(grown(body, 1.028, 1.022), -0.012, 0.011, { tone: T.deep, round: 0.004, till: 1 });
  
  for (const s of [-1, 1]) { const x = s * (w + 0.003); B.slab(board(d * 0.62, h * 0.4, 0.012, 1, 0.02, 2), 0, 0.044, { at: [x, -h * 0.46], turn: [0, 90, 0], round: 0.014 }); B.L[B.L.length - 1].at = B.at([x, -h * 0.46, -0.004]); over(B, 0.0225, -h * 0.07, d * 0.68, 0.016, { tone: T.flap }, x); }
  const pw = w * 0.7, py = -h * 0.46, pz = d + 0.014; B.slab(board(pw, h * 0.4, 0.016, 0.96, 0.028, 3), pz, 0.052, { at: [0, py], round: 0.02 }); B.slab(board(pw * 0.98, h * 0.15, 0.004, 1, 0.024, 3), pz + 0.0265, 0.009, { at: [0, py + h * 0.24], turn: [-4, 0, 0], tone: T.flap, round: 0.004 }); over(B, pw * 0.94, py + h * 0.35, 0.0285, 0.014, { tone: T.flap, z: pz }); stud(B, 0, py + h * 0.17, pz + 0.034, 0.0095, T.metal);
  
  over(B, w * 0.86, h * 0.88, d * 1.13, 0.04, { tone: T.lid }); B.slab(board(w * 0.9, h * 0.34, 0.006, 0.97, 0.034, 3), d + 0.0035, 0.014, { at: [0, h * 0.57], turn: [-3, 0, 0], tone: T.lid, round: 0.006 });
  for (const s of [-1, 1]) { const x = s * w * 0.53; band(B, x, -h * 0.08, h * 0.95, d + 0.0125, 0.0105, T.deep, { turn: [-2.5, 0, 0] }); buckle(B, x, h * 0.19, d + 0.0165, 0.017, 0.0145, T.metal); over(B, 0.0105, h * 0.88, d * 1.13 + 0.004, 0.044, { tone: T.deep }, x); }
  B.slab([board(0.03, 0.019, 0.014, 1, 0.004, 1), board(0.019, 0.01, 0.008, 1, 0.003, 1)], -d * 0.55, 0.009, { at: [0, h * 1.18], tone: T.deep, till: 1 });
  B.far([0, -h * 0.05, 0], [w, h * 0.95, d]); B.far([0, h * 0.64, 0.006], [w * 0.93, h * 0.46, d * 1.09], { tone: T.lid, till: 3 }); B.far([0, py, pz], [pw, h * 0.4, 0.026], { till: 3 }); B.far([0, -h * 0.4, -0.004], [w + 0.022, h * 0.42, d * 0.62], { till: 3 });
  
  const straps = [1, -1].flatMap((s) => [{ way: [[s * 0.07, 1.385, -0.12], [s * 0.098, 1.46, 0], [s * 0.112, 1.2, 0.14]], wide: 0.023, thick: 0.013, tone: T.lid, matter, edge: T.deep, slims: [0.06, 0.56], frame: T.metal }, { way: [[s * 0.112, 1.215, 0.14], [s * 0.2, 1.135, 0.03], [s * 0.08, 1.115, -0.13]], wide: 0.0105, thick: 0.006, tone: T.deep, matter, on: true }]);
  return { shapes: B.L, straps };
}

function joined(shapes, ends, main) { const [a, b] = ends(main), l = Math.hypot(...b.map((v, k) => v - a[k])), u = b.map((v, k) => (v - a[k]) / l), at = (p) => p.reduce((t, v, k) => t + (v - a[k]) * u[k], 0), off = (p) => { const t = at(p); return Math.hypot(...p.map((v, k) => v - a[k] - u[k] * t)); }, L = shapes.filter((s) => ends(s)).map((s) => [s, ...ends(s).sort((p, q) => at(p) - at(q))]).filter(([, p, q]) => at(q) - at(p) > 0.03 && off(p) < 0.06 && off(q) < 0.06).sort((p, q) => at(p[1]) - at(q[1])), out = []; let last = L[0]; for (const e of L.slice(1)) { const gap = at(e[1]) - at(last[2]); if (gap > 0.004 && gap < 0.16) out.push({ ...main, shape: "tube", size: undefined, turn: [0, 0, 0], mirror: e[0].mirror, at: last[2], to: e[1], r: [0.012, 0.012] }); if (at(e[2]) > at(last[2])) last = e; } return out; }

function cased(s, name) { if (s.shape !== "box" || !/\b(?:case|bag)\b/i.test(name)) return [s]; const [w, h, d] = s.size; if (h < Math.max(w, d) * 2) return [s]; const R = turnRows(s.turn), on = (shape, p, o) => ({ ...s, shape, runs: undefined, size: undefined, ...o, at: by(R, p).map((v, k) => v + s.at[k]) }); return [on("slab", [0, 0, 0], { runs: [board(w, h, w * 0.75, 0.62, w * 0.9, 4)], thick: d * 2, round: Math.min(0.012, d * 0.6) }), ...[-0.42, 0.38].map((y) => on("slab", [0, y * h, 0], { runs: [board(w * (0.83 - 0.2 * y), 0.012, 0.002, 1, 0.002, 1)], thick: d * 2 + 0.008, round: 0.003, tone: beside(s.tone, 0.6), matter: "leather", till: 3 }))]; }

const SAID = [[/\bsporran\b/i, sporran], [/\b(?:canteen|water ?(?:bottle|skin)|flask)\b/i, canteen], [/\bgun ?belt\b/i, null], [/\bspray\b/i, canned], [/\bholsters?\b/i, holster], [/\b(?:pouch(?:es)?|satchels?|bags?|purses?|cases?|kits?|packs?|wallets?|sacks?|messenger|ammo|fanny)\b/i, pouch], [/\b(?:rag|towel|hand ?kerchief)\b/i, rag]];
const NOT = /\b(?:pen|pencil|rifle|guitar|instrument|violin|sleeping|body|punching|tea|scroll ?case|face|jet)\b/i;

const SLUNG = /\b(?:cross ?-?body|satchel|messenger|sling|shoulder ?bag)\b/i;
const STRAP = /\b(?:strap|bandolier|baldric|sling|harness)\b/i;


const PLATED = [["knees", /\bknee/i, /Shin$|Leg$/], ["shins", /\b(?:shin|greave)/i, /Shin$/], ["forearms", /\b(?:gauntlet|vambrace|bracer|fore ?arm)/i, /Forearm$/], ["arms", /\b(?:arm ?(?:armou?r|guard|plate)|rerebrace|upper arm)/i, /Arm$/], ["shoulders", /\b(?:pauldron|spaulder)s?\b(?! spikes?\b)|\bshoulder[ -]?(?:pad|plate|guard|cap|joint|armou?r)s?\b/i, /Shoulder$/], ["chest", /\b(?:breast ?plate|cuirass|chest ?(?:plate|armou?r))\b/i, /^chest$/]];

export const SHOULDER = 0.006;
function settled(main, s) { const f = formOf(main), { lo, hi } = roomOf(main, f), [x, , z] = s.at ?? s.points[0]; let y = hi[1], d = 1; while (y > lo[1] && (d = f.d([x, y, z])) > 0.0005) y -= Math.max(0.0005, 0.9 * d); if (y <= lo[1]) return s; const down = (p) => p && [p[0], p[1] - y + SHOULDER, p[2]]; return { ...s, ...(s.at && { at: down(s.at) }), ...(s.to && { to: down(s.to) }), ...(s.points && { points: s.points.map(down) }) }; }
export function armourOf(name, where, shapes, mirror) {
  const row = PLATED.find(([, q, at]) => q.test(name) && at.test(where)); if (!row || STRAP.test(name) || shapes.some((s) => s.carve || s.spin)) return null; const all = shapes.map((s) => { const r = measureOf(s).room, size = r.lo.map((v, k) => (r.hi[k] - v) / 2); return { s, size, vol: size[0] * size[1] * size[2] }; }), main = all.reduce((a, b) => (b.vol > a.vol ? b : a));
  if (!["box", "ball", "cone", "tube"].includes(main.s.shape) || !["metal", "plastic", "leather", "rubber", "stone", "bone", "wood"].includes(main.s.matter)) return null;
  return { on: row[0], trim: all.find((q) => q !== main && (q.s.shape === "ring" || q.s.shape === "box"))?.s.tone ?? null, side: mirror || !/^(?:left|right)/.test(where) ? "both" : where.startsWith("left") ? "left" : "right", rest: all.filter((q) => q !== main && q.s.shape !== "ring" && q.s.shape !== "box").map((q) => (row[0] === "shoulders" ? settled(main.s, q.s) : q.s)), tone: main.s.tone, print: main.s.print, matter: main.s.matter === "rubber" ? "plastic" : main.s.matter };
}
const LONG = /\b(?:swords?|daggers?|knife|knives|katanas?|sab(?:er|re)s?|blades?|sheath(?:ed)?|scabbards?|rifles?|shotguns?|bows?|sta(?:ff|ves)|spears?|axes?|scythes?|tridents?)\b/i, ON = { hips: 1, belly: 1, chest: 1, back: 1 };

const AHEAD = 40 * D, WRIST = -0.075;
function brought(s, c, to, round) { const R = turnRows([0, round, 0]), at = (p) => by(R, p.map((v, k) => v - c[k])).map((v, k) => v + to[k]); return { ...s, ...(s.at && { at: at(s.at) }), ...(s.to && { to: at(s.to) }), ...(s.points && { points: s.points.map(at) }), turn: turned(R, s.turn) }; }


export function thingOf(A, o) {
  
  if ((A.on === "chest" || A.on === "back") && STRAP.test(A.name) && A.shapes.length === 1 && A.shapes[0].shape === "curve") { const s = A.shapes[0], E = [s.points[0], s.points[s.points.length - 1]].map((p) => p.map((v, k) => v + o.at[k])).sort((a, b) => a[1] - b[1]); if (E[1][1] - E[0][1] > 0.12 && Math.abs(E[0][0] - E[1][0]) > 0.1) return { shapes: [], straps: [{ from: E[0], to: E[0], over: Math.sign(E[1][0] - E[0][0]), wide: clamp(Math.max(...[s.r].flat()) * 1.2, 0.009, 0.03), thick: 0.007, tone: s.tone, matter: s.matter, edge: beside(s.tone, 0.8) }] }; }
  
  const epaulette = /\bepaulett?e?s?\b/i.test(A.name), block = A.shapes[0]; if ((epaulette ? /^chest$|Shoulder$/ : /Shoulder$/).test(A.on) && (epaulette || (STRAP.test(A.name) && A.shapes.length === 1 && block.size?.[1] < 0.5 * Math.min(block.size[0], block.size[2]))) && block.shape === "box") { const x = block.at[0] + o.at[0], half = Math.min(block.size[0], block.size[2]), [from, to] = epaulette ? [0.094, 0.178] : [Math.max(0.06, Math.abs(x) - block.size[0]), Math.abs(x) + block.size[0]], z = epaulette ? -0.012 : block.at[2] + o.at[2]; return { shapes: [], straps: (block.mirror || A.mirror ? [1, -1] : [Math.sign(x) || 1]).map((m) => ({  way: [from, clamp(0.13, from + 0.01, to - 0.01), to].map((w) => [m * w, w < 0.13 ? mix(1.42, 1.47, (w - 0.094) / 0.036) : mix(1.47, 1.37, (w - 0.13) / 0.048), z]), snug: true, arms: true, wide: epaulette ? clamp(half, 0.016, 0.024) : half, thick: 0.008, tone: block.tone, matter: block.matter, edge: deep(block.tone, 0.72), ...(epaulette && { stud: o.metal() }) })) }; }
  
  const plate = armourOf(A.name, A.on, A.shapes, A.mirror), limb = roundLimb(A), ringed = roundNeck(A, o) ?? hangsDown(A, o) ?? (plate && limb?.rings.every((r) => r.matter === plate.matter) ? null : limb); if (ringed) return ringed;
  
  if (A.on === "back" && quivered(A) && !A.shapes.some((s) => s.carve || s.spin)) { const shapes = quiverOf(A, beside); if (shapes) return { shapes: shapes.map((s) => ({ ...s, stiff: true })), straps: [] }; }
  if ((A.on === "back" || A.on === "hips") && LONG.test(A.name) && !A.shapes.some((s) => s.carve || s.spin)) {
    const blade = !o.held && sheathedIn(A), ends = (s) => (s.shape === "curve" && !blade ? null : endsIn(s)), far = (s) => { const e = ends(s); return e ? Math.hypot(...e[0].map((v, k) => v - e[1][k])) : 0; }, main = A.shapes.reduce((a, b) => (far(b) > far(a) ? b : a)); if (far(main) < (A.on === "hips" ? 0.12 : 0.25)) return null;
    const [hi, low] = ends(main).map((p) => p.map((v, k) => v + o.at[k])).sort((a, b) => b[1] - a[1]), all = (blade ? sheathed(A, o, beside) : null) ?? A.shapes.flatMap((s) => (s === main ? cased(s, A.name) : [s])), shapes = [...all, ...joined(all, ends, main)].map((s) => ({ ...s, stiff: true }));
    
    if (A.on === "hips") return { shapes, straps: o.belted && main.shape !== "curve" ? (main.mirror ? [1, -1] : [1]).map((m) => ({ from: low.map((v, k) => (k ? 1 : m) * mix(hi[k], v, 0.1)), wide: 0.009, thick: 0.005, tone: beside(main.tone, 0.6), matter: "leather" })) : [] }; return { shapes, straps: [] };
  }
  
  if (/\b(?:radio|walkie)/i.test(A.name) && /^chest$|Shoulder$/.test(A.on) && A.shapes.some((s) => s.shape === "box") && A.shapes.length < 8) {
    const s = A.shapes.filter((q) => q.shape === "box").reduce((a, b) => (b.size[0] * b.size[1] * b.size[2] > a.size[0] * a.size[1] * a.size[2] ? b : a)), x = s.at[0] + o.at[0], m = Math.sign(x) || 1, low = A.shapes.filter((q) => q !== s && q.matter !== "metal")[0], c = [m * clamp(Math.abs(x), 0.06, 0.118), Math.min(1.35, s.at[1] + o.at[1]), 0.11], w = clamp(s.size[0], 0.019, 0.032), h = clamp(s.size[1], 0.03, 0.06), d = clamp(s.size[2], 0.011, 0.018), B = bench(c, 0, 1, s.tone, "plastic"), dark = beside(s.tone, 0.6);
    B.slab(board(w, h, w * 0.3, 0.94, w * 0.24, 3), 0, d * 2, { round: 0.004 }); for (let k = 0; k < 5; k++) B.slab(board(w * 0.62, 0.0014, 0.001, 1, 0.001, 1), d + 0.0005, 0.003, { at: [0, h * (0.5 - 0.2 * k)], tone: dark, round: 0.0006, till: 1 }); B.slab(board(w * 0.3, h * 0.1, 0.002, 1, 0.002, 1), d, 0.004, { at: [0, -h * 0.68], tone: low && light(low.tone) > light(s.tone) + 25 ? low.tone : [178, 62, 52], round: 0.0012, till: 2 });
    B.put({ shape: "lathe", at: [w * 0.5, h, -d * 0.2], profile: [[0, -0.004], [0.0052, -0.003], [0.0046, 0.018], [0.0032, 0.04], [0, 0.042]], tone: dark, till: 3 }); B.put({ shape: "lathe", at: [-w * 0.42, h, -d * 0.1], profile: [[0, -0.003], [0.0056, -0.002], [0.0056, 0.008], [0, 0.009]], tone: dark, till: 2 }); band(B, 0, h * 0.1, h * 1.22, -d - 0.002, w * 0.45, o.metal(), { matter: "metal", till: 2 });
    return { on: "chest", shapes: B.L.map((q) => ({ ...q, at: [q.at[0], q.at[1] - 1.24, q.at[2]] })), straps: [] };
  }
  
  if (A.on === "neck" && A.shapes.length > 3 && /\b(?:points?|collar|ruff)\b/i.test(A.name) && A.shapes.every((s) => s.shape === "cone")) {
    const s = A.shapes[0], n = A.shapes.length; return { shapes: [], straps: A.shapes.map((_, i) => { const a = ((i + 0.5) / n) * 2 * Math.PI, x = Math.sin(a), z = Math.cos(a); return { way: [[x * 0.068, 1.452 - 0.014 * z, z * 0.062 - 0.014], [x * 0.125, 1.43 - 0.03 * z * z, z * 0.12 - 0.01], [x * 0.185, 1.395 - 0.085 * z * z, z * 0.16 - 0.005]], snug: true, arms: true, wide: 0.5 / n, thick: 0.006, point: true, tone: s.tone, matter: s.matter }; }) };
  }
  
  if (/\bflash(?:es)?\b/i.test(A.name) && /Shin$/.test(A.on) && A.shapes[0].shape === "box") {
    if (o.trousers?.() < 0.3) return { shapes: [], straps: [] };
    const s = A.shapes[0], m = A.on[0] === "l" ? 1 : -1, y = Math.min(s.at[1], 0.45 - o.at[1]), lies = (z0, z1, low, o9) => ({ limb: true, h: 0.04 - y, tall: 0.06, line: [[z0, y], [(z0 + z1) / 2, y - low / 2], [z1, y - low]].map(([z, h]) => [m * 0.075 + o.at[0], h + o.at[1], s.at[2] + z + o.at[2]]), make: "strap", wide: 0.011, thick: 0.0026, matter: s.matter, ...o9 });
    return { shapes: [], rings: [lies(-0.007, -0.014, 0.08, { tone: s.tone, cut: -0.6 }), lies(0.008, 0.017, 0.084, { tone: beside(s.tone, 0.86), cut: 0.6, over: 1 })] };
  }
  
  if (/\bpen(?:s|cils?)?\b/i.test(A.name) && A.on === "chest" && A.shapes.length < 7 && A.shapes.every((s) => s.shape === "cone" || s.shape === "tube" || s.shape === "box")) {
    const pens = A.shapes.filter((s) => measureOf(s).room.hi[1] - measureOf(s).room.lo[1] > 0.03), all = (pens.length ? pens : A.shapes).map((s) => measureOf(s).room), x = all.reduce((a, r) => a + (r.lo[0] + r.hi[0]) / 2, 0) / all.length + o.at[0], x9 = (x < 0 ? -1 : 1) * Math.max(0.088, Math.abs(x)), y = Math.min(1.295, Math.min(...all.map((r) => r.lo[1])) + o.at[1] + 0.02), cloth = o.cloth(), w = 0.02 + 0.0068 * (all.length - 1), h = 0.031, B = bench([x9, y, 0.1], 0, 1, cloth, "cloth");
    B.slab(board(w, h, 0.003, 1, 0.011, 2), 0, 0.008, { round: 0.003 }); B.slab(board(w, 0.005, 0.002, 1, 0.002, 1), 0.0015, 0.0095, { at: [0, h - 0.005], tone: beside(cloth, 0.86), round: 0.002, till: 1 });
    (pens.length ? pens : A.shapes).forEach((s, i) => { const px = (i - (all.length - 1) / 2) * 0.0135, up = h + 0.016 - 0.005 * (i % 2); B.put({ shape: "lathe", at: [px, 0, 0.0005], profile: [[0, h * 0.5], [0.0042, h * 0.5], [0.0042, up - 0.003], [0.0028, up], [0, up]], tone: s.tone, matter: "plastic" }); B.slab(board(0.0012, 0.013, 0.001, 1, 0.001, 1), 0.0064, 0.002, { at: [px, h + 0.001 - 0.005 * (i % 2)], tone: o.metal(), matter: "metal", round: 0.0008, till: 1 }); });
    return { shapes: B.L.map((s) => ({ ...s, at: s.at.map((v, k) => v - o.at[k]) })), straps: [] };
  }
  
  const leg = /^(?:left|right)Leg$/.test(A.on); if (!(leg || Object.hasOwn(ON, A.on)) || NOT.test(A.name) || A.shapes.some((s) => s.carve || s.spin || s.shape === "slab" || s.shape === "lathe")) return null; const row = SAID.find(([q]) => q.test(A.name)); if (!row?.[1] || (leg && row[1] !== holster && row[1] !== pouch)) return null;
  const all = A.shapes.map((s) => { const m = measureOf(s), r = m.room, size = [0, 1, 2].map((k) => (r.hi[k] - r.lo[k]) / 2); return { s, c: r.lo.map((v, k) => v + size[k]), size, vol: size[0] * size[1] * size[2] }; }), blocks = all.filter((q) => q.s.shape !== "curve"), main = (blocks.length ? blocks : all).reduce((a, b) => (b.vol > a.vol ? b : a)),  told = A.on === "back" ? [] : all.filter((q) => q.s.shape === "curve" && q.c[1] + q.size[1] > main.c[1] + main.size[1] + 0.12); if (main.s.shape === "curve" || main.s.shape === "ring" || Math.max(...main.size) > 0.32 || all.length > 14) return null;
  const twins = new Map(), shapes = [], straps = [], rings = [], high = told.length ? told[0].s.points.reduce((a, b) => (b[1] > a[1] ? b : a))[0] : 0, other = o.strapped(SLUNG.test(A.name)); let how = row[1];
  
  const mains = all.filter((q) => q.vol > 0.6 * main.vol && q.s.shape === main.s.shape && !all.some((p) => p !== q && twins.has(p) && Math.hypot(...p.c.map((v, k) => v - q.c[k])) < 0.03) && twins.set(q, 1)), rest = all.filter((q) => !twins.has(q));
  mains.forEach((M, i) => {
    const own = rest.filter((q) => mains.every((N) => Math.hypot(...q.c.map((v, k) => v - M.c[k])) <= Math.hypot(...q.c.map((v, k) => v - N.c[k])))), x9 = M.c[0] + (leg ? 0 : o.at[0]), z9 = M.c[2] + (leg ? 0 : o.at[2]), l = Math.hypot(x9, z9) || 1,  way9 = Math.atan2(Math.abs(x9), z9), ahead = A.on === "hips" && how === pouch && mains.length === 1 && Math.min(M.size[0], M.size[2]) > 0.022 && M.c[1] - M.size[1] < WRIST && way9 > AHEAD && way9 < 1.9, px = ahead ? Math.sign(x9) * l * Math.sin(AHEAD) : x9, pz = ahead ? l * Math.cos(AHEAD) : z9, c = ahead ? [px - o.at[0], M.c[1], pz - o.at[2]] : M.c, out = A.on === "back" ? [0, -1] : l > 0.03 ? [px / l, pz / l] : leg ? [Math.sign(o.at[0]), 0] : [0, 1];
    
    const ex = Math.abs(out[0]) > Math.abs(out[1]) * (M.size[2] > M.size[0] * 1.25 ? 0.5 : M.size[0] > M.size[2] * 1.25 ? 2 : 1), yaw = ahead ? (Math.sign(px) * AHEAD * 180) / Math.PI : (Math.atan2(ex ? Math.sign(out[0]) : 0, ex ? 0 : Math.sign(out[1]) || 1) * 180) / Math.PI, big = Math.max(M.size[0], M.size[2]), small = Math.min(M.size[0], M.size[2]), h = Math.max(M.size[1], 0.022), w = Math.max(big, 0.018), d = clamp(small, 0.014, 0.075);
    const part = i + 1, low9 = A.on === "hips" || A.on === "belly", slung = !leg && (told.length > 0 || (other !== true && (SLUNG.test(A.name) || (low9 && !o.belted)))), hangs = low9 && o.belted && !slung, tone = M.s.tone, R = back(turnRows([0, yaw, 0])),  R0 = ahead ? back(turnRows([0, M.size[0] <= M.size[2] ? Math.sign(x9) * 90 : z9 < 0 ? 180 : 0, 0])) : R;
    const T = { body: tone, deep: beside(tone), flap: beside(tone, 0.86), flapMatter: M.s.matter, metal: o.metal(), trim: null, strap: beside(tone, 0.6) }, gone = new Set(told); let low, grip = null;
    for (const q of own) { if (q.s.shape === "curve") continue; const p = by(R0, q.c.map((v, k) => v - M.c[k])), lie = by(R0, q.size).map(Math.abs), bare = q.s.matter === "metal"; if (q.s.matter === "glass" || q.s.matter === "glow" || q.s.matter === "paper" || q.s.print) continue;
      if (how === sporran) { if (q.s.shape === "box") { T.flap = q.s.tone; gone.add(q); } else if (p[1] < 0) { T.trim = q.s.tone; gone.add(q); } continue; }
      if (how === canned) { if (q.s.shape === "ball") T.trim = q.s.tone; else { T.flap = q.s.tone; T.flapMatter = q.s.matter; low = p[1] + lie[1]; } gone.add(q); continue; }
      
      if (how === pouch && q.s.shape === "ring" && p[1] > 0.7 * h && q.s.r > 0.4 * w) { grip = q.s; gone.add(q); continue; }
      
      if (q.s.shape === "box" && lie[0] > 0.7 * w && p[1] > -0.2 * h && lie[1] > 0.12 * h) { T.flap = q.s.tone; T.flapMatter = q.s.matter; low = Math.max(-h * 0.6, p[1] - lie[1]); gone.add(q); } else if (q.s.shape === "box" && lie[0] > 0.7 * w && lie[1] <= 0.12 * h) { T.trim = q.s.tone; T.trimMatter = q.s.matter; gone.add(q); } else if (Math.max(...q.size) < 0.4 * w && (bare || q.s.shape === "ring" || q.s.shape === "ball")) { T.metal = bare || q.s.shape === "ring" ? q.s.tone : T.metal; gone.add(q); } }
    const B = bench(c, yaw, part, tone, M.s.matter), round9 = M.s.shape === "cone" || (M.s.shape === "ball" && how === pouch); (how === pouch && round9 ? sack : how)(B, w, h, d, T, { hangs, low, ahead: Math.sign(by(R, [0, 0, 1])[0]) || 1, point: false }); if (grip) { const r = Math.min(grip.r, w * 0.6), y = h * 0.94; B.curve([[-r, y, 0], [-r * 0.92, y + r * 0.6, 0], [-r * 0.5, y + r * 0.95, 0], [r * 0.5, y + r * 0.95, 0], [r * 0.92, y + r * 0.6, 0], [r, y, 0]], grip.thick, { tone: grip.tone, matter: grip.matter }); }
    if (slung) B.straps.push({ part,  from: B.at(round9 ? [w * 0.3, h * 0.55, -d * 0.2] : [w * 0.9, h * 0.8, -d * 0.4]), to: B.at(round9 ? [-w * 0.3, h * 0.55, -d * 0.2] : [-w * 0.9, h * 0.8, -d * 0.4]), over: Math.abs(high) > 0.04 ? Math.sign(high) : px > 0 ? -1 : 1, wide: clamp(w * 0.2, 0.008, 0.016), thick: 0.007, tone: told[0]?.s.tone ?? (other || T.deep), matter: told[0]?.s.matter ?? M.s.matter }); for (const s of B.straps) { for (const k of ['from', 'to']) if (s[k]) s[k] = s[k].map((v, e) => v + o.at[e]); straps.push(s); if (M.s.mirror) straps.push({ ...s, m: -1, from: [-s.from[0], s.from[1], s.from[2]], ...(s.to && { to: [-s.to[0], s.to[1], s.to[2]] }), ...(s.over && { over: -s.over }) }); } for (const r of B.rings) rings.push({ ...r, from: r.from.map((v, e) => v + o.at[e]), line: r.line.map((p) => p && [p[0], p[1] + r.from[1] + o.at[1], p[2]]) }); if (leg) for (const y of [0.45, -0.5]) rings.push({ limb: true, h: -c[1] - y * h, make: "strap", wide: clamp(h * 0.17, 0.011, 0.017), thick: 0.003, tone: T.deep, matter: M.s.matter }); for (const s of B.L) shapes.push(M.s.mirror ? { ...s, mirror: true } : s); for (const q of own) if (!gone.has(q)) shapes.push({ ...(ahead ? brought(q.s, M.c, c, (Math.sign(x9) * (AHEAD - way9)) / D) : q.s), part });
  });
  return rings.length ? { shapes, straps, rings } : { shapes, straps };
}

;$run.rule=2;$module("avatar/things.js",$m,{});
