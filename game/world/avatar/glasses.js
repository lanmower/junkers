import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./glasses.js";$run.rule=3;





import { surely, FI as F } from "./person.js";
import { FIT, specs } from "./wears.js";
import { MARK, parts, facing } from "./headnet.js";
import { fewer } from "./fewer.js";
const EARS = [4034, 1792], EAR = [0.002, 0.014, -0.016], LENS = 0.009, DOWN = 0.007, WIRE = 0.0008, HALF = [0.0024, 0.00095], LEAST = [0, 0, 0.0029, 0.0065, 0.009], MOST = [0, 0, 0, 196, 60];

function frontOf(p) {
  const G = new Float32Array(264);
  for (let o = 0; o < p.length; o += 3) { const i = Math.round(Math.abs(p[o]) / 0.0075), j = Math.round((p[o + 1] + 0.12) / 0.01); if (i < 12 && j >= 0 && j < 22 && p[o + 2] > G[j * 12 + i]) G[j * 12 + i] = p[o + 2]; }
  return (x, y) => { const u = Math.min(10.999, Math.abs(x) / 0.0075), v = Math.min(20.999, Math.max(0, (y + 0.12) / 0.01)), i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * 12 + i; return (G[o] + (G[o + 1] - G[o]) * a) * (1 - b) + (G[o + 12] + (G[o + 13] - G[o + 12]) * a) * b; };
}

const CELL = 0.004, LAYER = 0.01;
function alongHead(q, w, what, p, A, gap) {
  const K = 40, L = 24, G = new Float32Array(2 * K * L), from = Math.min(A[2][2], A[3][2]) + 0.008, cell = (x, y, z) => { const k = Math.floor((z - from) / CELL), l = Math.floor((y + 0.12) / LAYER); return k < 0 || k >= K || l < 0 || l >= L ? -1 : ((x < 0 ? 1 : 0) * L + l) * K + k; };
  for (let o = 0; o < p.length; o += 3) { const c = cell(p[o], p[o + 1], p[o + 2]), x = Math.abs(p[o]); if (c >= 0 && x > G[c]) G[c] = x; }
  const arm = (i) => (what[i] !== 1 && w[i * 4 + 2] + w[i * 4 + 3] > 12 ? (q[i * 3] < 0 ? 1 : 0) : -1), need = [0, 1].map(() => new Float32Array(K));
  for (let i = 0; i < what.length; i++) { const a = arm(i); if (a < 0) continue; const x = q[i * 3], y = q[i * 3 + 1], z = q[i * 3 + 2], k = Math.floor((z - from) / CELL); if (k < 0 || k >= K) continue; let side = 0; for (const dk of [-1, 0, 1]) for (const dy of [-0.004, 0.004]) { const c = cell(x, y + dy, z + dk * CELL); if (c >= 0) side = Math.max(side, G[c]); } need[a][k] = Math.max(need[a][k], side ? side + gap - Math.abs(x) : 0); }
  for (const a of [0, 1]) for (let it = 0; it < 4; it++) { const was = need[a].slice(); for (let k = 0; k < K; k++) need[a][k] = Math.max(was[k], (was[Math.max(0, k - 1)] + was[k] + was[Math.min(K - 1, k + 1)]) / 3); }
  for (let i = 0; i < what.length; i++) { const a = arm(i); if (a < 0) continue; const t = Math.max(0, Math.min(K - 1.001, (q[i * 3 + 2] - from) / CELL - 0.5)), k = t | 0, out = need[a][k] + (need[a][k + 1] - need[a][k]) * (t - k), back = Math.max(0, 1 - Math.max(0, from - q[i * 3 + 2]) / 0.02); q[i * 3] += (a ? -1 : 1) * Math.min(0.012, out) * back; }
}

function stood(buf, P, H, p, balls, irises, face) {
  const h = new Uint32Array(buf, 0, 8), np = h[0], part = parts(buf, 32), w = part(Uint8Array, np * 4), offS = part(Int16Array, np * 3), offF = part(Int16Array, np * 3), what = part(Uint8Array, np), faces = part(Uint16Array, h[1]), pads = part(Float32Array, h[4] * 10), u = h[7] * 1e-9, metal = h[5] ? 1 : 0;
  const left = balls[0][0] > balls[1][0] ? 0 : 1, A = [balls[left], balls[1 - left], ...(H.own ? Array.from(H.marks.subarray(15, 17)) : EARS).map((v, e) => [p[v * 3] + (e ? -EAR[0] : EAR[0]), p[v * 3 + 1] + EAR[1], p[v * 3 + 2] + EAR[2]])].map((a) => [a[0], a[1], a[2]]), front = frontOf(p), thick = (lod) => Math.max(metal * WIRE, LEAST[lod] - HALF[metal]); let size = P.face.glasses.size;
  { let rim = 0; for (let i = 0; i < np; i++) if (what[i] === 0 && w[i * 4] + w[i * 4 + 1] > 250) rim = Math.max(rim, (size * offS[i * 3 + 1] + offF[i * 3 + 1]) * u);
    const brow = (p[H.marks[MARK.browA] * 3 + 1] + p[H.marks[MARK.browB] * 3 + 1]) / 2 + 0.5 * (face[F.browHigh] - 0.026) - 0.004 - 0.006 * Math.abs(face[F.browTilt]), eye = (A[0][1] + A[1][1]) / 2, over = eye + rim + thick(0) - brow, down = Math.min(Math.max(0, over), Math.max(0, DOWN - (irises[0][1] + irises[1][1]) / 2));
    A[0][1] -= down; A[1][1] -= down; size *= Math.max(0.88, 1 - Math.max(0, over - down) / rim); }
  let zl = Math.max(balls[0][2] + balls[0][3], balls[1][2] + balls[1][3]) + LENS; A[0][2] = A[1][2] = 0;
  for (let i = 0; i < pads.length; i += 10) { const at = (k) => pads[i] * A[0][k] + pads[i + 1] * A[1][k] + pads[i + 2] * A[2][k] + pads[i + 3] * A[3][k] + size * pads[i + 4 + k] + pads[i + 7 + k]; zl = Math.max(zl, front(at(0), at(1)) + FIT.gap - at(2)); }
  const q = new Float32Array(np * 3), lies = () => { for (let i = 0; i < np; i++) for (let k = 0; k < 3; k++) q[i * 3 + k] = (w[i * 4] * A[0][k] + w[i * 4 + 1] * A[1][k] + w[i * 4 + 2] * A[2][k] + w[i * 4 + 3] * A[3][k]) / 255 + (size * offS[i * 3 + k] + offF[i * 3 + k]) * u; };
  A[0][2] = A[1][2] = zl; lies(); { let on = 0; for (let i = 0, o = 0; i < np; i++, o += 3) if (what[i] === 0 && w[i * 4] + w[i * 4 + 1] > 250) on = Math.max(on, front(q[o], q[o + 1]) + thick(0) + 0.0005 - q[o + 2]); if (on > 0) { A[0][2] = A[1][2] = zl + Math.min(0.005, on); lies(); } }
  return { np, w, what, faces, metal, A, q, thick };
}

export function frontage(buf, P, { H, p, balls, irises }, face) {
  const { np, w, what, q, thick } = stood(buf, P, H, p, balls, irises, face); let at = -1, low = 1, high = -1, wide = 0;
  for (let i = 0, o = 0; i < np; i++, o += 3) if (what[i] === 0 && w[i * 4] + w[i * 4 + 1] > 250) { wide = Math.max(wide, Math.abs(q[o])); low = Math.min(low, q[o + 1]); high = Math.max(high, q[o + 1]); at = Math.max(at, q[o + 2]); }
  return { at: at + thick(0), y: (low + high) / 2, tall: (high - low) / 2, wide };
}



function sides(q, nr, what, uv, w, faces, A, eyes, hc, hs, size) {
  const Q = [], N = [], U = [], np = what.length, fine = [], coarse = [], gone = new Uint8Array(faces.length / 3), mid = hc[0] + (hs * (A[0][0] + A[1][0])) / 2;
  for (const e of [0, 1]) {
    const s = e ? -1 : 1, cx = hc[0] + hs * A[e][0], out = (i) => s * (q[i * 3] - cx), on = []; let far = 0; for (let i = 0; i < np; i++) if (what[i] === 1 && s * (q[i * 3] - mid) > 0) { on.push(i); far = Math.max(far, out(i)); }
    const rings = [[0, 0, 0], [0, 0, 0]]; for (let i = 0; i < np; i++) { const by = w[i * 4 + 2] + w[i * 4 + 3]; if (what[i] !== 1 && by > 12 && by < 200 && s * (q[i * 3] - mid) > 0) { const a = rings[+(by > 127)]; a[0]++; a[1] += q[i * 3 + 1]; a[2] += q[i * 3 + 2]; } }
    const [[yf, zf], [yb, zb]] = rings.map((a) => [a[1] / a[0], a[2] / a[0]]), arm = (z) => yf + ((z - zf) * (yf - yb)) / (zf - zb), deep = hs * (A[e][2] - eyes[e][1] + 0.002), lid = hc[1] + hs * (eyes[e][0] - 0.011), low = 1 - 5.5 * Math.max(0, Math.min(0.1, size - 1.1)), from = np + Q.length / 3;
    
    const row = on.filter((i) => out(i) > 0.4 * far).sort((a, b) => q[b * 3 + 1] - q[a * 3 + 1]).map((i) => [q[i * 3], q[i * 3 + 1], q[i * 3 + 2], uv[i * 2], uv[i * 2 + 1]]), under = row.findIndex((p) => p[1] < arm(p[2])), edge = row.slice(under), n9 = row[under - 1];
    if (n9) { const a = edge[0], f = (arm(a[2]) - a[1]) / (n9[1] - a[1]); if (f < 1) edge.unshift(a.map((v, k) => v + (n9[k] - v) * f)); }
    const n = edge.length, high = (edge[0][1] + edge[n - 1][1]) / 2, half = 0.54 * (edge[0][1] - edge[n - 1][1]);
    for (let k = 0; k < n; k++) {
      const p = edge[k], a = edge[Math.max(0, k - 1)], b = edge[Math.min(n - 1, k + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1, nx = (-s * ty) / l, ny = (s * tx) / l, z = p[2] - deep * Math.sqrt(1 - Math.max(0, (high - p[1]) / half) ** 3);
      Q.push(p[0], p[1], p[2], p[0] - s * 0.002 * hs, Math.min(p[1] < lid ? lid + (p[1] - lid) * low : p[1], arm(z)), z); N.push(nx * 0.6, ny * 0.6, 0.8, nx, ny, 0); U.push(p[3], p[4], p[3], p[4]);
    }
    const rim = (c) => what[c] === 0 && w[c * 4] + w[c * 4 + 1] > 250 && out(c) > 0.4 * far;
    for (let i = 0; i < faces.length; i += 3) {
      const a = faces[i], b = faces[i + 1], c = faces[i + 2]; if (!rim(a) || nr[a * 3 + 2] + nr[b * 3 + 2] + nr[c * 3 + 2] > -0.6 || !rim(b) || !rim(c)) continue;
      const of = (q, k) => q[a * 3 + k] + q[b * 3 + k] + q[c * 3 + k], x = of(q, 0) / 3 - cx, y = of(q, 1) / 3; if (y < arm(of(q, 2) / 3) && of(nr, 0) * x + of(nr, 1) * (y - hc[1] - hs * A[e][1]) < 0) gone[i / 3] = 1;
    }
    const quad = (to, k, m) => { const [a, b, g, h] = [from + k * 2, from + m * 2, from + m * 2 + 1, from + k * 2 + 1]; to.push(...(s > 0 ? [a, b, g, a, g, h] : [a, g, b, a, h, g])); };
    for (let k = 0; k + 1 < n; k++) quad(fine, k, k + 1); for (let k = 0; k + 1 < n; k += 2) quad(coarse, k, Math.min(n - 1, k + 2));
  }
  const more = (a, b) => { const o = new a.constructor(a.length + b.length); o.set(a); o.set(b, a.length); return o; }; return { q: more(q, Q), nr: more(nr, N), what: more(what, Array(Q.length / 3).fill(1)), uv: more(uv, U), np: np + Q.length / 3, faces: faces.filter((_, i) => !gone[(i / 3) | 0]), more: [fine, coarse] };
}

export function paired(buf, P, H, p, balls, irises, face, hc, hs) {
  const { np, w, what, faces, metal, A, q, thick } = stood(buf, P, H, p, balls, irises, face);
  alongHead(q, w, what, p, A, 0.001 + thick(0));
  const uv = new Float32Array(np * 2), box = [0, 1].map(() => [9, -9, 9, -9]), lens = (f) => { for (let i = 0; i < np; i++) if (what[i] === 1) f(i, box[+(q[i * 3] < (A[0][0] + A[1][0]) / 2)], q[i * 3], q[i * 3 + 1]); };
  lens((i, b, x, y) => { b[0] = Math.min(b[0], x); b[1] = Math.max(b[1], x); b[2] = Math.min(b[2], y); b[3] = Math.max(b[3], y); }); lens((i, b, x, y) => { uv[i * 2] = (2 * x - b[0] - b[1]) / (b[1] - b[0]) + (b === box[0] ? 3 : 0); uv[i * 2 + 1] = (2 * y - b[2] - b[3]) / (b[3] - b[2]); });
  for (let o = 0, L = q.length; o < L; o += 3) { q[o] = hc[0] + hs * q[o]; q[o + 1] = hc[1] + hs * q[o + 1]; q[o + 2] = hc[2] + hs * q[o + 2]; } const nr = facing(q, np, faces, null, 1), sizes = [], plain = { q, nr, what, uv, np, faces }, wraps = !P.face.glasses.clear && specs(P) > 1, eyes = balls.map((b) => [b[1], b[2]]);  let wrapped;
  const flat = (its) => { const f = its.nr.slice(); for (let i = 0, o = 0; i < np; i++, o += 3) if (what[i] === 0) { const x = q[o] - hc[0], z = q[o + 2] - hc[2], l = Math.sqrt(x * x + z * z) || 1; f[o] = x / l; f[o + 1] = 0; f[o + 2] = z / l; } return f; };
  const at = (lod) => (sizes[lod] ??= (() => { const its = wraps && lod < 4 ? (wrapped ??= sides(q, nr, what, uv, w, faces, A, eyes, hc, hs, P.face.glasses.size)) : plain, by = thick(lod) * hs, r = by > 0 ? its.q.slice() : its.q; if (by > 0) for (let i = 0; i < np; i++) if (what[i] === 0) for (let k = 0; k < 3; k++) r[i * 3 + k] += by * nr[i * 3 + k]; const side = its.more?.[lod < 2 ? 0 : 1] ?? [], own = lod > 2 ? fewer(r.subarray(0, np * 3), its.faces, MOST[lod] - side.length / 3, (a, b) => +(what[a] !== what[b]), false, null, null, null, false, null, !surely(P)) : its.faces; return { q: r, nr: lod > 1 ? flat(its) : its.nr, faces: side.length ? [...own, ...side] : own, what: its.what, uv: its.uv, np: its.np }; })());
  return { metal, kind: 8, at, lenses: box.map((b, e) => [hc[0] + (hs * (b[0] + b[1])) / 2, hc[1] + (hs * (b[2] + b[3])) / 2, hc[2] + hs * A[e][2], (hs * (b[1] - b[0])) / 2, (hs * (b[3] - b[2])) / 2]) };
}

export const lensPaint = `fn headLens(own: vec3f, q: vec2f) -> vec3f {
  let other = step(1.5, q.x); let x = q.x - 3.0 * other; let s = 0.62 * x + 0.78 * q.y + 0.4 * other; let off = vec2f(x + 0.42, (q.y - 0.44) * 1.35);
  let tone = mix(own * mix(0.9, 0.42, smoothstep(-0.9, 0.8, q.y)), 0.5 * own + vec3f(0.22, 0.26, 0.32), (0.2 - 0.1 * other) * smoothstep(-0.15, 0.3, s) * (1.0 - smoothstep(0.35, 0.75, s)));
  return tone + vec3f(0.3) * (1.0 - other) * (1.0 - smoothstep(0.0, 0.06, dot(off, off)));
}
`;

;$run.rule=2;$module("avatar/glasses.js",$m,{});
