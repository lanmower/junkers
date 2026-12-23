import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./overskin.js";$run.rule=3;
import { openOf } from "./open.js";
import { halfOf } from "./forms.js";
import { ANCHORS, FI as F, held, smooth, TALL, wornHat } from "./person.js";
import { MID, frameAt } from "./tresses.js";

const NEAR = 0.066, SHADE = 4.4, SAYS = 6, ROUND = 80, UP = 36, DOWN = 9, ROWS = UP + DOWN + 2, COLS = ROUND + 1, LOW = -0.085, TALLS = 0.1, RING = 0.058, BACK = -0.012, AHEAD = 0.045, charts = new WeakMap(), laps = (_, n, f) => { const k = f.length > 1 ? 16 : 1; for (let i = 0; i < n; i += k) f(i, i + k < n ? i + k : n); };
const N = ROWS * COLS, FACES = []; for (let r = 0; r + 1 < ROWS; r++) if (r !== UP) for (let c = 0; c < ROUND; c++) { const a = r * COLS + c; FACES.push(a, a + 1, a + COLS, a + 1, a + COLS + 1, a + COLS); }

const roundAt = (x, z) => (x >= 0 ? (z >= 0 ? x / (x + z || 1) : 1 - z / (x - z)) : z < 0 ? 2 + x / (x + z) : 3 + z / (z - x)), wayAt = (t) => { const f = t % 1, [x, z] = [[f, 1 - f], [1 - f, -f], [-f, f - 1], [f - 1, f]][Math.floor(t) % 4], l = Math.hypot(x, z); return [x / l, z / l]; };

function chartOf(net) {
  let had = charts.get(net); if (had) return had; const { at, faces: G } = net, nth = new Int32Array(at.length / 3).fill(-1), used = [], F = FACES.slice();
  for (let k = 0; k < G.length; k += 3) { const o = G[k] * 3; if (at[o + 1] < MID[1] + LOW - TALLS - NEAR || Math.hypot(at[o], at[o + 2]) > 0.2) continue; for (let j = 0; j < 3; j++) { const v = G[k + j]; if (nth[v] < 0) nth[v] = N + used.push(v) - 1; F.push(nth[v]); } }
  const u = N + used.length, d = new Float32Array(u * SAYS), put = (r, x, y, z, nx, ny, nz) => { d[r] = x / TALL; d[r + 1] = y / TALL; d[r + 2] = z / TALL; d[r + 3] = nx; d[r + 4] = ny; d[r + 5] = nz; };
  for (let r = 0, o = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++, o += SAYS) { const [s, k] = wayAt(((c % ROUND) / ROUND) * 4); if (r > UP) { const y = LOW - ((r - UP - 1) / DOWN) * TALLS; put(o, s * RING, y, k * RING + BACK, s, 0, k); continue; } const e = (r / UP) * 1.5 - 0.5, g = Math.hypot(e, 1 - Math.abs(e)), x = ((1 - Math.abs(e)) / g) * s, y = e / g, z = ((1 - Math.abs(e)) / g) * k, l = frameAt(x, y, z); put(o, x * l, y * l, z * l, x, y, z); }
  for (let v = N, o = N * SAYS; v < u; v++, o += SAYS) { const q = used[v - N] * 3; put(o, at[q] - MID[0], at[q + 1] - MID[1], at[q + 2] - MID[2], 0, 0, 0); }
  had = openOf({ d, F, on: new Uint8Array(F.length).fill(1, FACES.length), hangs: () => false, asks: () => true, n: F.length, u, says: SAYS, laps, bare: { rows: N, faces: FACES.length, near: NEAR } }).slice(0, N).map((v) => 1 - Math.exp(-SHADE * (1 - v))); charts.set(net, had); return had;
}


export function shadeOf(P, w, table, p, hairNet) {
  const net = w === null ? null : hairNet?.(P, w, table); if (!net) return null; const C = chartOf(net), n = p.length / 3, out = new Float32Array(n), read = (c, r) => { const i = Math.floor(c), j = Math.floor(r), a = c - i, b = r - j, o = j * COLS + i; return (C[o] * (1 - a) + C[o + 1] * a) * (1 - b) + (C[o + COLS] * (1 - a) + C[o + COLS + 1] * a) * b; };
  const at = (x, y, z) => {
    const low = Math.min(1, Math.max(0, (LOW - y) / 0.03)); let all = 0;
    if (low < 1) all = (1 - low) * read(Math.min(ROUND - 0.001, roundAt(x, z) * (ROUND / 4)), Math.min(UP - 0.001, Math.max(0, ((y / (Math.abs(y) + Math.sqrt(x * x + z * z)) + 0.5) / 1.5) * UP)));
    if (low > 0) all += low * read(Math.min(ROUND - 0.001, roundAt(x, z - BACK) * (ROUND / 4)), UP + 1 + Math.min(DOWN - 0.001, ((LOW - y) / TALLS) * DOWN));
    return all;
  };
  for (let v = 0, o = 0; v < n; v++, o += 3) {
    const x = p[o], y = p[o + 1] - 0.015, z = p[o + 2] + 0.005, aside = Math.abs(x); let all = at(x, y, z);
    if (all > 0 && aside > 0.048 && y > -0.085) { const k = z < AHEAD ? smooth(0.048, 0.058, aside) * smooth(-0.043, -0.029, z) * smooth(-0.085, -0.07, y) * smooth(0.019, 0.005, y) : 0; if (k > 0) all = Math.min(all, at(x, y, z + (AHEAD - z) * k)); all *= smooth(0.104, 0.092, aside); }
    out[v] = all;
  }
  return out;
}

export const neckShade = (P, c) => (held(P) ? 0 : 0.45 * smooth(-0.6, 0.15, c));

export function overOf(P, worn) {
  let ahead = 0, aside = 0, back = 0; const far = worn?.far ?? [0, 0], size = (worn?.size ?? 1) / 100;
  if (far[1] > far[0]) for (let i = 2; i < far.length; i += 4) { if (far[i] < far[0] + 6) { aside = Math.max(aside, far[i + 1] * size); back = Math.max(back, -far[i + 2] * size); ahead = Math.max(ahead, far[i + 3] * size); } }
  else if (!worn) for (const a of P.also) if (a.shapes && !a.fx && wornHat(a, a.shapes)) for (const s of a.shapes) if (!s.carve) { const [x, y, z] = s.at.map((v, k) => v + ANCHORS[a.on][1][k]); if (y - halfOf(s, [0, 1, 0]) > 1.7) continue; aside = Math.max(aside, Math.abs(x) + halfOf(s, [1, 0, 0])); ahead = Math.max(ahead, z + halfOf(s, [0, 0, 1])); back = Math.max(back, halfOf(s, [0, 0, 1]) - z); }
  const says = (out, own) => Math.round(200 * Math.min(0.3, Math.max(0.024, out - own))), hood = P.wear.some((w) => w.hood === "up") ? 1 << 18 : 0; return aside > 0 ? says(ahead, 0.105) | (says(aside, 0.078) << 6) | (says(back, 0.1) << 12) | hood : hood;
}

export const overWgsl = F.over === undefined ? "" : `fn headUnder(k: Thing, at: vec3f) -> f32 {
  let said = u32(avatar_face(k, ${F.over}) + 0.5); if (said == 0u) { return 0.0; } let q = (at - vec3f(avatar_face(k, ${F.headX}), avatar_face(k, ${F.headY}), avatar_face(k, ${F.headZ}))) / max(avatar_face(k, ${F.headS}), 1.0e-4); var deep = 0.0;
  if ((said & 0x3ffffu) != 0u) { let under = max(avatar_face(k, ${F.eyeY}) + max(avatar_face(k, ${F.browHigh}), 0.0) + avatar_face(k, ${F.browThick}) + 0.026 - q.y, 0.0); let aside = q.x * q.x / max(dot(q.xz, q.xz), 1.0e-6); let out = 0.0034 * mix(f32(select(said >> 12u, said, q.z > 0.0) & 63u), f32((said >> 6u) & 63u), aside); deep = 0.8 * out * out / (out * out + under * under); }
  if ((said >> 18u) != 0u) { deep = max(deep, 0.85 * smoothstep(0.6, 1.15, length(vec2f(q.x / 0.078, (q.y - 0.005) / 0.115)))); } return deep;
}`;

;$run.rule=2;$module("avatar/overskin.js",$m,{});
