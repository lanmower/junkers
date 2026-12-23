import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./forms.js";$run.rule=3;




"no things";
import { add, cross, dot, len, mul, norm, sub } from "../lib/vectors.mjs";
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); }, D = Math.PI / 180, TAU = 2 * Math.PI;

export function turnRows(t) { const [a, e, c] = (t ?? [0, 0, 0]).map((v) => v * D), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(e), sb = Math.sin(e), cc = Math.cos(c), sc = Math.sin(c); return [[cc * cb, cc * sb * sa - sc * ca, cc * sb * ca + sc * sa], [sc * cb, sc * sb * sa + cc * ca, sc * sb * ca - cc * sa], [-sb, cb * sa, cb * ca]]; }
export function by(R, p) { return [R[0][0] * p[0] + R[0][1] * p[1] + R[0][2] * p[2], R[1][0] * p[0] + R[1][1] * p[1] + R[1][2] * p[2], R[2][0] * p[0] + R[2][1] * p[1] + R[2][2] * p[2]]; }
export const back = (R) => [0, 1, 2].map((i) => [R[0][i], R[1][i], R[2][i]]);
export const times = (A, B) => A.map((r) => [0, 1, 2].map((k) => r[0] * B[0][k] + r[1] * B[1][k] + r[2] * B[2][k]));
export function turned(R, t) { const M = times(R, turnRows(t)), e = Math.asin(clamp(-M[2][0], -1, 1)); return Math.abs(M[2][0]) < 0.99999 ? [Math.atan2(M[2][1], M[2][2]) / D, e / D, Math.atan2(M[1][0], M[0][0]) / D] : [Math.atan2(-M[1][2], M[1][1]) / D, e / D, 0]; }

export const bent = (P, i, t) => { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; return [0, 1, 2].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)); };

export const encloses = (L, p) => { let is = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) if (L[i][1] > p[1] !== L[j][1] > p[1] && p[0] < ((L[j][0] - L[i][0]) * (p[1] - L[i][1])) / (L[j][1] - L[i][1]) + L[i][0]) is = !is; return is; };

export const smin = (a, b, k) => { if (k <= 0) return Math.min(a, b); const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };

export function ballAt(x, y, z, r) { const a = r[0] * r[0], b = r[1] * r[1], c = r[2] * r[2], mid = -Math.min(a, b, c); let t = Math.max(r[0] * Math.abs(x) - a, r[1] * Math.abs(y) - b, r[2] * Math.abs(z) - c), u, v, w; for (let i = 0; t > mid; i++) { if (i === 5) return t * Math.hypot(x / (t + a), y / (t + b), z / (t + c)); u = a * (x / (t + a)) ** 2; v = b * (y / (t + b)) ** 2; w = c * (z / (t + c)) ** 2; t += (u + v + w - 1) / (2 * (u / (t + a) + v / (t + b) + w / (t + c))); } return -Math.min(r[0], r[1], r[2]); }

function coneOf(bx, by, bz, ra, rb, K, o) { const l2 = bx * bx + by * by + bz * bz, rr = ra - rb; K[o] = l2; K[o + 1] = rr; K[o + 2] = l2 - rr * rr; K[o + 3] = 1 / l2; K[o + 4] = Math.sign(rr) * rr * rr; return l2; }
function coneAt(px, py, pz, bx, by, bz, l2, rr, a2, il2, k0, ra, rb) {
  const y = px * bx + py * by + pz * bz, z = y - l2, qx = px * l2 - bx * y, qy = py * l2 - by * y, qz = pz * l2 - bz * y, x2 = qx * qx + qy * qy + qz * qz, y2 = y * y * l2, z2 = z * z * l2, k = k0 * x2;
  if (Math.sign(z) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - rb;
  if (Math.sign(y) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - ra;
  return (Math.sqrt(x2 * a2 * il2) + y * rr) * il2 - ra;
}
function sdCone(p, a, b, ra, rb) { const bx = b[0] - a[0], cy = b[1] - a[1], bz = b[2] - a[2], px = p[0] - a[0], py = p[1] - a[1], pz = p[2] - a[2], K = [0, 0, 0, 0, 0]; return coneOf(bx, cy, bz, ra, rb, K, 0) < 1e-12 ? Math.sqrt(px * px + py * py + pz * pz) - Math.max(ra, rb) : coneAt(px, py, pz, bx, cy, bz, K[0], K[1], K[2], K[3], K[4], ra, rb); }
function sdTube(p, a, b, ra, rb) { const bx = b[0] - a[0], cy = b[1] - a[1], bz = b[2] - a[2], px = p[0] - a[0], py = p[1] - a[1], pz = p[2] - a[2], baba = bx * bx + cy * cy + bz * bz || 1e-9, papa = px * px + py * py + pz * pz, paba = (px * bx + py * cy + pz * bz) / baba, rba = rb - ra, x = Math.sqrt(Math.max(papa - paba * paba * baba, 0)), cax = Math.max(0, x - (paba < 0.5 ? ra : rb)), cay = Math.abs(paba - 0.5) - 0.5, k = rba * rba + baba, f = clamp((rba * (x - ra) + paba * baba) / k), cbx = x - ra - f * rba, cby = paba - f, s = cbx < 0 && cay < 0 ? -1 : 1; return s * Math.sqrt(Math.min(cax * cax + cay * cay * baba, cbx * cbx + cby * cby * baba)); }
function sdBox(p, c, h, r) { const x = Math.abs(p[0] - c[0]) - h[0] + r, y = Math.abs(p[1] - c[1]) - h[1] + r, z = Math.abs(p[2] - c[2]) - h[2] + r; return Math.hypot(Math.max(x, 0), Math.max(y, 0), Math.max(z, 0)) + Math.min(Math.max(x, y, z), 0) - r; }
const sdRing = (p, c, R, r) => Math.hypot(Math.hypot(p[0] - c[0], p[2] - c[2]) - R, p[1] - c[1]) - r;
const O3 = [0, 0, 0];

function toStep(x, y, ax, ay, bx, cy) { const ex = bx - ax, ey = cy - ay, t = clamp(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey || 1e-12)), dx = x - ax - ex * t, dy = y - ay - ey * t; return dx * dx + dy * dy; }
const crosses = (x, y, ax, ay, bx, cy) => (ay > y !== cy > y && x < ((bx - ax) * (y - ay)) / (cy - ay) + ax ? (cy > ay ? 1 : -1) : 0);
function outlineAt(runs, x, y) { let d = 1e9, w = 0; for (const p of runs) for (let n = p.length / 2, i = 0, j = n - 1; i < n; j = i++) { const e = toStep(x, y, p[j * 2], p[j * 2 + 1], p[i * 2], p[i * 2 + 1]); if (e < d) d = e; w += crosses(x, y, p[j * 2], p[j * 2 + 1], p[i * 2], p[i * 2 + 1]); } return w ? -Math.sqrt(d) : Math.sqrt(d); }
function profileAt(L, x, y, shut) { let d = 1e9, w = 0; for (let i = 1, n = L.length + (shut ? 1 : 0); i < n; i++) { const a = L[i - 1], b = L[i % L.length], e = toStep(x, y, a[0], a[1], b[0], b[1]); if (e < d) d = e; w += crosses(x, y, a[0], a[1], b[0], b[1]); } return w ? -Math.sqrt(d) : Math.sqrt(d); }

function facedIn(runs) { const inRun = (p, x, y) => { let w = 0; for (let n = p.length / 2, i = 0, j = n - 1; i < n; j = i++) w += crosses(x, y, p[j * 2], p[j * 2 + 1], p[i * 2], p[i * 2 + 1]) ? 1 : 0; return w % 2 === 1; };
  return runs.map((p, a) => { let deep = 0, area = 0; runs.forEach((q, b) => { if (b === a) return; for (let i = 0; i < p.length; i += 2) if (!inRun(q, p[i], p[i + 1])) return; deep++; }); for (let n = p.length / 2, i = 0, j = n - 1; i < n; j = i++) area += p[j * 2] * p[i * 2 + 1] - p[i * 2] * p[j * 2 + 1]; if ((area > 0) === (deep % 2 === 0)) return p; const r = []; for (let i = p.length - 2; i >= 0; i -= 2) r.push(p[i], p[i + 1]); return r; }); }

const curl = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
function smoothed(K, steps) { const out = [], n = K.length, same = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-6); for (let i = 0; i + 1 < n; i++) { if (same(K[i], K[i + 1])) continue; const a = i === 0 || same(K[i - 1], K[i]) ? K[i] : K[i - 1], d = i + 2 >= n || same(K[i + 1], K[i + 2]) ? K[i + 1] : K[i + 2], k = steps(K[i], K[i + 1]); for (let t = 0; t < k; t++) out.push({ p: K[i].map((_, e) => curl(a[e], K[i][e], K[i + 1][e], d[e], t / k)), corner: t === 0 && i > 0 && same(K[i - 1], K[i]) }); } out.push({ p: K[n - 1].slice(), corner: false }); return out; }

function sideAt(n, a, crisp) { if (!n) return 1; const s = TAU / n, u = (((a % s) + s) % s) - s / 2; return mix(Math.cos(s / 2) / Math.cos(u), 1, crisp ? 0 : 0.35); }

function ridgeAt(g, a, t) { const lobe = (v) => { const u = 2 * (v - Math.floor(v)) - 1; return g.sharp ? -Math.abs(u) : Math.sqrt(Math.max(0, 1 - u * u)) - 1; }, v = (g.n * a) / TAU; return !g.n ? lobe(g.rows * t) : g.rows ? Math.min(lobe(v + g.rows * t), lobe(v - g.rows * t)) : lobe(v + 0.5); }

function warped(s, y0, y1) {
  const L = Math.max(1e-4, y1 - y0), ym = (y0 + y1) / 2, bx = ((s.bend?.[0] ?? 0) * D) / L, bz = ((s.bend?.[1] ?? 0) * D) / L, tw = ((s.twist ?? 0) * D) / L, tp = s.taper ?? 1, f = s.foot; if (!bx && !bz && !tw && tp === 1 && !f) return null;
  const size = (y) => Math.max(0.02, mix(1, tp, clamp((y - y0) / L))), curls = (k, u, y) => { const a = (y - ym) * k, R = 1 / k; return [R - (R - u) * Math.cos(a), ym + (R - u) * Math.sin(a)]; }, uncurls = (k, u, y) => { const R = 1 / k, w = R - u, v = y - ym, a = R > 0 ? Math.atan2(v, w) : Math.atan2(-v, -w); return [R - Math.hypot(v, w) * Math.sign(R), ym + a * R]; }, wind = (a, x, z) => { const c = Math.cos(a), n = Math.sin(a); return [x * c + z * n, z * c - x * n]; },
     ring = (y) => { const a = (y - ym) * bx, z = bx ? (1 - Math.cos(a)) / bx : 0, h = bx ? Math.sin(a) / bx : y - ym, b = h * bz, w = [Math.cos(a) * Math.sin(b), Math.cos(a) * Math.cos(b), Math.sin(a)], t = clamp((y - y0) / L); return { c: [bz ? (1 - Math.cos(b)) / bz : 0, ym + (bz ? Math.sin(b) / bz : h), z], w, to: norm(f.map((v, k) => mix(v, w[k], t))) }; }, turns = (p, c, m, n) => { const v = sub(p, c), e = (dot(m, v) + dot(n, v)) / (1 + dot(m, n)), g = 2 * dot(m, v); return p.map((q, k) => q - e * (m[k] + n[k]) + g * n[k]); },  RN = 24, rings = f && Array.from({ length: RN + 1 }, (_, i) => ring(y0 + (L * i) / RN)), off = (p, q) => (p[0] - q.c[0]) * q.to[0] + (p[1] - q.c[1]) * q.to[1] + (p[2] - q.c[2]) * q.to[2], ringOf = (p) => { let a = 0, b = RN; const e0 = off(p, rings[0]), e1 = off(p, rings[RN]); if (e0 <= 0) return ring(y0 + e0 / Math.max(0.2, dot(rings[0].to, rings[0].w))); if (e1 >= 0) return ring(y1 + e1 / Math.max(0.2, dot(rings[RN].to, rings[RN].w))); let ea = e0, eb = e1; while (b - a > 1) { const i = (a + b) >> 1, e = off(p, rings[i]); if (e > 0) { a = i; ea = e; } else { b = i; eb = e; } } return ring(y0 + (L * (a + ea / (ea - eb || 1))) / RN); };
  return { least: Math.min(1, Math.max(0.05, tp)), go: (p) => { let [x, y, z] = p; const k = size(y), q = f && ring(y); x *= k; z *= k; if (tw) [x, z] = wind((y - ym) * tw, x, z); if (bx) [z, y] = curls(bx, z, y); if (bz) [x, y] = curls(bz, x, y); return q ? turns([x, y, z], q.c, q.w, q.to) : [x, y, z]; }, un: (p) => { if (f) { const q = ringOf(p); p = turns(p, q.c, q.to, q.w); } let [x, y, z] = p; if (bz) [x, y] = uncurls(bz, x, y); if (bx) [z, y] = uncurls(bx, z, y); if (tw) [x, z] = wind(-(y - ym) * tw, x, z); const k = size(y); return [x / k, y, z / k]; } };
}
const basis = (d) => { const y = norm(d), x = norm(cross(Math.abs(y[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0], y)); return [x, y, cross(x, y)]; };
const listed = (r) => (Array.isArray(r) ? r : [r, r]); function share(L, t) { if (L.length === 1) return L[0]; const x = clamp(t) * (L.length - 1), k = Math.min(L.length - 2, Math.floor(x)); return mix(L[k], L[k + 1], x - k); }

export function formOf(s) {
  if (s.shape === "curve") return swept(s);
  const R = turnRows(s.turn), B = back(R), m = s.m === -1 ? -1 : 1, at = s.at ?? O3; let to = (p) => { const l = by(B, sub(p, at)); l[0] *= m; return l; }, from = (l) => add(by(R, [l[0] * m, l[1], l[2]]), at);
  if (s.shape === "slab" || s.shape === "box") return pushed(s, to, from);
  let prof, scale = [1, 1, 1], closed = false, plain = null; const g = s.ridges, sides = s.sides ?? 0;
  if (s.shape === "ball") { const r = Array.isArray(s.r) ? s.r : [s.r, s.r, s.r]; scale = r; prof = Array.from({ length: 25 }, (_, i) => [i % 24 ? Math.sin((i / 24) * Math.PI) : 0, -Math.cos((i / 24) * Math.PI), 0]); plain = typeof s.r === "number" ? (p) => len(p) - s.r : (p) => ballAt(p[0], p[1], p[2], r); }
  else if (s.shape === "ring") { closed = true; prof = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * TAU - Math.PI / 2; return [Math.max(0, s.r + Math.cos(a) * s.thick), Math.sin(a) * s.thick, 0]; }); plain = (p) => sdRing(p, O3, s.r, s.thick); }
  else if (s.shape === "cone" || s.shape === "tube") {
    const d = sub(s.to, s.at), l = len(d) || 1e-4, F = basis(d), r = listed(s.r); to = (p) => { const q = sub(p, s.at); return [dot(q, F[0]), dot(q, F[1]), dot(q, F[2])]; }; from = (q) => add(s.at, add(add(mul(F[0], q[0]), mul(F[1], q[1])), mul(F[2], q[2]))); const T = [0, l, 0];
    if (s.shape === "cone") { prof = []; for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (i / 16) * Math.PI; prof.push([i ? Math.cos(a) * r[0] : 0, Math.sin(a) * r[0], 0]); } for (let i = 0; i <= 8; i++) { const a = (i / 16) * Math.PI; prof.push([i < 8 ? Math.cos(a) * r[1] : 0, l + Math.sin(a) * r[1], 0]); } plain = (p) => sdCone(p, O3, T, r[0], r[1]); }
    else { prof = [[0, 0, 0], [r[0], 0, 1], [r[1], l, 1], [0, l, 0]]; plain = (p) => sdTube(p, O3, T, r[0], r[1]); }
  } else {   
    const K = s.profile.map((p) => [Math.max(0, p[0]), p[1]]), n = K.length, S = s.hard ? K.map((p, i) => ({ p, corner: i > 0 && i < n - 1 })) : smoothed(K, (a, b) => clamp(Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / 0.02), 2, 7)); prof = S.map((q) => [q.p[0] < 1e-4 ? 0 : q.p[0], q.p[1], q.corner ? 1 : 0]); if (s.flat !== undefined) scale = [1, 1, s.flat];
    for (const [, put] of [[0, "unshift"], [prof.length - 1, "push"]]) { const e = put === "push" ? prof[prof.length - 1] : prof[0]; if (e[0] > 0) { e[2] = 1; prof[put]([0, e[1], 0]); } }
  }
  const ys = prof.map((p) => p[1] * scale[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), W = warped(s, y0, y1), reach = Math.max(...prof.map((p) => p[0])), L1 = Math.min(Math.abs(scale[0]), Math.abs(scale[1]), Math.abs(scale[2])) * (W?.least ?? 1);
  const own = plain && !g && !sides ? (W ? (p) => plain(W.un(p)) * W.least : plain) : (p0) => { const p = W ? W.un(p0) : p0, x = p[0] / scale[0], z = p[2] / scale[2], a = sides || g ? Math.atan2(x, z) : 0; return profileAt(prof, Math.hypot(x, z) / sideAt(sides, a, s.hard) - (g ? (g.deep / scale[0]) * ridgeAt(g, a, clamp((p[1] - y0) / (y1 - y0 || 1))) : 0), p[1] / scale[1], closed) * L1; };
  return { kind: "turned", s, to, from, prof, scale, closed, y0, y1, W, sides, g, reach, wide: reach * Math.max(scale[0], scale[2]), d: (p) => own(to(p)), bare: g ? formOf({ ...s, ridges: undefined }).d : null };
}

function swept(s) {
  const n0 = s.points.length, r = listed(s.r), K = s.points.map((p, i) => [p[0], p[1], p[2], share(r, i / Math.max(1, n0 - 1))]), m = s.m === -1 ? -1 : 1, plain = !s.sides && s.flat === undefined && !s.ridges, told = K.slice(1).reduce((a, q, i) => a + len(sub(q, K[i])), 0), C = smoothed(K, (a, b) => (s.ridges?.rows ? clamp(Math.ceil((len(sub(a, b)) / told) * s.ridges.rows * 8), 3, 40) : clamp(Math.ceil(len(sub(a, b)) / 0.03), n0 > 6 ? 2 : 3, 8))).map((q) => ({ c: q.p.slice(0, 3), r: Math.max(0.0005, q.p[3]) })), n = C.length, T = C.map((_, i) => norm(sub(C[Math.min(n - 1, i + 1)].c, C[Math.max(0, i - 1)].c))), foot = s.foot;
  
  if (foot) C.reduce((l, q, i) => { const w = l + (i ? len(sub(q.c, C[i - 1].c)) : 0); T[i] = norm(foot.map((v, k) => mix(v, T[i][k], clamp(w / C[0].r / 2)))); return w; }, 0);
  
  let N = norm(Math.abs(T[0][1]) > 0.92 ? sub([1, 0, 0], mul(T[0], T[0][0])) : cross([0, 1, 0], T[0])), gone = 0; const long = C.slice(1).reduce((a, q, i) => a + len(sub(q.c, C[i].c)), 0) || 1e-4;
  C.forEach((q, i) => { N = norm(sub(N, mul(T[i], dot(N, T[i])))); if (i) gone += len(sub(q.c, C[i - 1].c)); q.t = gone / long; q.y = gone; const a = m * (s.twist ?? 0) * D * q.t, Bn = cross(T[i], N); q.n = add(mul(N, Math.cos(a)), mul(Bn, Math.sin(a))); q.b = cross(T[i], q.n); q.way = T[i]; });
  const flat = s.flat ?? 1, sec = (a, t, rr) => { const k = sideAt(s.sides ?? 0, a, s.hard) * rr + (s.ridges ?  Math.min(s.ridges.deep * Math.min(1, rr / 0.02), rr / 2) * ridgeAt(s.ridges, a, t) : 0); return [Math.sin(a) * k, Math.cos(a) * k * flat]; }, rough = Math.min(1, flat), thick = Math.max(1, (s.ridges?.deep ?? 0) / 0.02 - 1), far = C.map((q, i) => (i + 1 < n ? { c: mul(add(q.c, C[i + 1].c), 0.5), r: len(sub(q.c, C[i + 1].c)) / 2 + Math.max(q.r, C[i + 1].r) * Math.max(1, flat) } : null));
  const sharp = s.sides || s.ridges ? (u, w, t, rr) => { const q = sec(Math.atan2(u, w), t, rr); return Math.hypot(q[0], q[1] / flat); } : (u, w, t, rr) => rr;
  const d = (p, most = 1e9) => {   
    let best = most; const x = p[0], y = p[1], z = p[2];
    for (let i = 0; i + 1 < n; i++) {
      const f = far[i], fx = x - f.c[0], fy = y - f.c[1], fz = z - f.c[2], o2 = best + f.r; if (o2 < 0 || fx * fx + fy * fy + fz * fz > o2 * o2) continue; const A = C[i], E = C[i + 1]; if (plain) { const e = sdCone(p, A.c, E.c, A.r, E.r); if (e < best) best = e; continue; }
      const a = A.c, c = E.c, vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = clamp((px * vx + py * vy + pz * vz) / (vx * vx + vy * vy + vz * vz || 1e-9)), m1 = 1 - t, ox = px - vx * t, oy = py - vy * t, oz = pz - vz * t, u = ox * (A.n[0] * m1 + E.n[0] * t) + oy * (A.n[1] * m1 + E.n[1] * t) + oz * (A.n[2] * m1 + E.n[2] * t), w = ox * (A.b[0] * m1 + E.b[0] * t) + oy * (A.b[1] * m1 + E.b[1] * t) + oz * (A.b[2] * m1 + E.b[2] * t), al2 = Math.max(0, ox * ox + oy * oy + oz * oz - u * u - w * w), wf = w / flat, l = Math.sqrt(u * u + wf * wf + al2), rr = A.r * m1 + E.r * t;  if ((l - rr * thick) * rough >= best) continue; const e = (l - sharp(u, wf, A.t * m1 + E.t * t, rr)) * rough; if (e < best) best = e;
    }
    return foot ? Math.max(best, dot(foot, sub(C[0].c, p))) : best;
  };
  return { kind: "swept", s, C, sec, d, bare: s.ridges ? swept({ ...s, ridges: undefined }).d : null, wide: Math.max(...C.map((q) => q.r)), long };
}

function pushed(s, to, from) {
  if (s.shape === "box") { const h = s.size, r = Math.min(Math.max(s.round ?? 0, 0.0005), ...h), W = warped(s, -h[1], h[1]); return { kind: "box", s, to, from, h, W, wide: Math.max(...h), d: W ? (p) => sdBox(W.un(to(p)), O3, h, r) * W.least : (p) => sdBox(to(p), O3, h, r) }; }
  const runs = facedIn(s.runs), xs = runs.flatMap((p) => p.filter((_, i) => i % 2 === 0)), ys = runs.flatMap((p) => p.filter((_, i) => i % 2)), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), W = warped(s, y0, y1), half = s.thick / 2, puff = s.puff ?? 0; let deep = 1e-3; if (puff) for (let i = 1; i < 14; i++) for (let j = 1; j < 14; j++) deep = Math.max(deep, -outlineAt(runs, mix(x0, x1, i / 14), mix(y0, y1, j / 14)));
  const rd = Math.min(Math.max(s.round ?? 0.004, 0.001), half * 0.9), high = (d2) => (puff ? Math.max(rd, half * (1 - puff + puff * Math.sqrt(Math.max(0, 1 - (1 - clamp(-d2 / deep)) ** 2)))) : half);
  return { kind: "slab", s, to, from, runs, W, half, high, rd, puff, wide: Math.max(y1 - y0, x1 - x0) / 2, d: (p) => { const l0 = to(p), l = W ? W.un(l0) : l0, d2 = outlineAt(runs, l[0], l[1]), u = d2 + rd, v = Math.abs(l[2]) - high(d2) + rd; return (Math.min(Math.max(u, v), 0) + Math.hypot(Math.max(u, 0), Math.max(v, 0)) - rd) * (W?.least ?? 1) * (puff ? 0.8 : 1); } };
}


function grids(F, edge) {
  const lo = edge >= 0.03, ring = (g, sides, wide, most) => (g?.n ?  clamp(g.n * (lo ? clamp(Math.round(0.22 / edge), 2, 4) : 7), 12, 112) : sides && !(edge > 0.03 && wide < 0.5 * edge) ? clamp(sides * (lo ? 2 : 4), 6, 48) : clamp(Math.round((TAU * wide) / edge / 4) * 4,  lo ? (edge > 0.03 && wide < 0.5 * edge ? 4 : 8) : 12, most));
  if (F.kind === "turned") {
    const { prof, scale, g, sides, W, y0, y1, reach } = F, seg = ring(g, sides, F.wide, 60), e0 = (a, b) => Math.hypot((a[0] - b[0]) * Math.max(scale[0], scale[2]), (a[1] - b[1]) * scale[1]), P = F.closed ? [...prof, prof[0]] : prof, line = [];
    P.forEach((p, k) => { if (!p[2] || k === 0 || k === P.length - 1) return void line.push([p[0], p[1], 0]); const a = P[k - 1], b = P[k + 1], v = Math.min(0.006, 0.3 * e0(p, a), 0.3 * e0(p, b)), ka = v / (e0(p, a) || 1), kb = v / (e0(p, b) || 1); line.push([mix(p[0], a[0], ka), mix(p[1], a[1], ka), 0.8], [mix(p[0], b[0], kb), mix(p[1], b[1], kb), 0.8]); });
    
    const L = [line[0]], most = g?.rows ? Math.min(edge * 2, (y1 - y0) / (g.rows * 4.5)) : edge * (W ? 2 : 3); for (let i = 1; i < line.length; i++) { const a = L[L.length - 1], b = line[i], l = e0(a, b), q = line[i - 1][2] && b[2] ? 1 : clamp(Math.ceil(l / most), 1, 40); if (i + 1 < line.length && !b[2] && !line[i - 1][2] && !(F.closed && i % 5 === 0) && l < 0.7 * Math.max(edge, (TAU * F.wide) / seg * 0.6)) continue; for (let k = 1; k <= q; k++) L.push([mix(a[0], b[0], k / q), mix(a[1], b[1], k / q), k === q ? b[2] : 0]); }
    let gone = 0; const U = L.map((p, k) => (gone += k ? e0(L[k - 1], p) : 0));
    return [{ rows: L.length, cols: seg, wrap: true, closed: F.closed, pole: (i) => L[i][0] === 0, worth: (i) => L[i][2], print: (i, j) => [(j / seg) * TAU * F.wide, U[i]], at: (i, j) => { const a = (j / seg) * TAU, p = L[i], t = clamp((p[1] * scale[1] - y0) / (y1 - y0 || 1)), r = Math.max(0, p[0] * sideAt(sides, a, F.s.hard) + (g ? (g.deep / scale[0]) * ridgeAt(g, a, t) * clamp(p[0] / (0.3 * reach)) : 0)), q = [Math.sin(a) * r * scale[0], p[1] * scale[1], Math.cos(a) * r * scale[2]]; return F.from(W ? W.go(q) : q); } }];
  }
  if (F.kind === "swept") {
    const { C, sec, s } = F, n = C.length, seg = ring(s.ridges, s.sides, F.wide * ((s.flat ?? 1) < 0.5 ? 0.65 : 1), 36), I = [0]; for (let i = 1; i < n - 1; i++) if (C[i].y - C[I[I.length - 1]].y > 1.3 * edge || i % 4 === 0 || (s.ridges?.rows && (!lo || i % 2))) I.push(i); I.push(n - 1);
    const caps = lo ? 2 : 4, flat = s.ends === "flat", cut = flat || s.foot, rows = [], at = (q, a, k, al) => { const u = sec(a, q.t, q.r); return add(add(q.c, mul(q.way, al)), add(mul(q.n, u[0] * k), mul(q.b, u[1] * k))); };
    for (let e = 0; e <= caps; e++) { const a = (e / caps) * (Math.PI / 2); rows.push([C[0], cut ? e : Math.sin(a), cut ? 0 : -Math.cos(a) * C[0].r]); if (cut && e === 1) break; } for (const i of I.slice(1, -1)) rows.push([C[i], 1, 0]); for (let e = flat ? 1 : caps; e >= 0; e--) { const a = (e / caps) * (Math.PI / 2); rows.push([C[n - 1], flat ? e : Math.sin(a), flat ? 0 : Math.cos(a) * C[n - 1].r]); }
    return [{ rows: rows.length, cols: seg, wrap: true, closed: false, pole: (i) => rows[i][1] === 0, worth: (i) => ((cut && i === 1) || (flat && i === rows.length - 2) ? 0.6 : 0), print: (i, j) => [(j / seg) * TAU * F.wide, rows[i][0].y], at: (i, j) => at(rows[i][0], (j / seg) * TAU, rows[i][1], rows[i][2]) }];
  }
  const h = F.h, b = Math.min(Math.max(F.s.round ?? 0, 0.003), h[0] * 0.95, h[1] * 0.95, h[2] * 0.95), q = lo || b < 0.008 ? 1 : 3, W = F.W, out = [];
  
  const ticks = (k) => { const T = [], M = W ? clamp(Math.ceil((2 * h[k]) / (edge * 2)), 2, 14) : 1; for (let i = 0; i < q; i++) T.push([-(h[k] - b), -1 + i / q]); for (let i = 0; i <= M; i++) T.push([mix(-(h[k] - b), h[k] - b, i / M), 0]); for (let i = 1; i <= q; i++) T.push([h[k] - b, i / q]); return T; };
  for (let a = 0; a < 3; a++) for (const f of [1, -1]) { const u = (a + 1) % 3, v = (a + 2) % 3, Tu = ticks(u), Tv = ticks(v); out.push({ rows: Tu.length, cols: Tv.length - 1, flip: f < 0, worth: (i, j) => (Tu[i][1] || Tv[j][1] ? 0.6 : 0), print: (i, j) => [a === 0 ? Tv[j][0] : a === 1 ? Tv[j][0] : Tu[i][0], a === 0 ? Tu[i][0] : a === 1 ? Tu[i][0] : Tv[j][0]], at: (i, j) => { const g = [0, 0, 0], x = Tu[i], y = Tv[j], o = norm([1, Math.tan((x[1] * Math.PI) / 4), Math.tan((y[1] * Math.PI) / 4)]); g[a] = f * (h[a] - b + b * o[0]); g[u] = x[0] + b * o[1]; g[v] = y[0] + b * o[2]; return F.from(W ? W.go(g) : g); } }); }
  return out;
}

function netOf(F, edge, fill, its = F.kind === "slab" ? null : grids(F, edge)) {
  const V = [], T = [], E = [], U = [], at = new Map(), key = (v) => Math.round(v * 2e4), one = (p) => { const k = key(p[0]) + "," + key(p[1]) + "," + key(p[2]); let i = at.get(k); if (i === undefined) { i = V.length; at.set(k, i); V.push(p); } return i; };
  const face = (a, b, c, e, u) => { if (a === b || b === c || c === a) return; T.push(a, b, c); E.push(...e); U.push(...u[0], ...u[1], ...u[2]); };
  if (F.kind === "slab") slabNet(F, edge, fill, (a, b, c, e, u) => face(one(a), one(b), one(c), e, u));
  else for (const G of its) {
    const I = []; for (let i = 0; i < G.rows; i++) { if (G.closed && i === G.rows - 1) { I.push(I[0]); continue; } const r = [], pole = G.pole?.(i); for (let j = 0; j <= G.cols; j++) r.push(G.wrap ? (j && (pole || j === G.cols) ? r[0] : V.push(G.at(i, j)) - 1) : one(G.at(i, j))); I.push(r); }
    for (let i = 0; i + 1 < G.rows; i++) for (let j = 0; j < G.cols; j++) { const q = [[i, j], [i, j + 1], [i + 1, j + 1], [i + 1, j]]; for (const t of (i + j) % 2 ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 3], [1, 2, 3]]) { const c = G.flip ? [q[t[0]], q[t[2]], q[t[1]]] : [q[t[0]], q[t[1]], q[t[2]]]; face(...c.map(([x, y]) => I[x][y]), c.map(([x, y]) => G.worth(x, y)), c.map(([x, y]) => G.print(x, y))); } }
  }
  
  let vol = 0; const c = V[0] ?? O3; for (let i = 0; i < T.length; i += 3) vol += dot(cross(sub(V[T[i]], c), sub(V[T[i + 1]], c)), sub(V[T[i + 2]], c)); const N = { V, T, E, U }; return vol < 0 ? flipped(N) : N;
}
function flipped(N) { for (let i = 0; i < N.T.length; i += 3) { [N.T[i + 1], N.T[i + 2]] = [N.T[i + 2], N.T[i + 1]]; [N.E[i + 1], N.E[i + 2]] = [N.E[i + 2], N.E[i + 1]]; for (const k of [0, 1]) [N.U[i * 2 + 2 + k], N.U[i * 2 + 4 + k]] = [N.U[i * 2 + 4 + k], N.U[i * 2 + 2 + k]]; } return N; }

function drawnIn(R, rd) {
  const n = R.length, E = R.map((v, i) => { const b = R[(i + 1) % n].o, l = Math.hypot(b[0] - v.o[0], b[1] - v.o[1]); return { i, o: v.o, d: [(b[0] - v.o[0]) / l, (b[1] - v.o[1]) / l] }; }), meet = (e, f, t) => { const c = e.d[0] * f.d[1] - e.d[1] * f.d[0], q = [f.o[0] - f.d[1] * t, f.o[1] + f.d[0] * t]; if (Math.abs(c) < 1e-6) return q; const p = [e.o[0] - e.d[1] * t, e.o[1] + e.d[0] * t], a = ((q[0] - p[0]) * f.d[1] - (q[1] - p[1]) * f.d[0]) / c; return [p[0] + e.d[0] * a, p[1] + e.d[1] * a]; };
  let deep = rd; for (;;) { let gone = -1, first = 1; for (let k = 0; k < E.length; k++) { const p = E[(k + E.length - 1) % E.length], e = E[k], q = E[(k + 1) % E.length], long = (t) => { const a = meet(p, e, t), b = meet(e, q, t); return (b[0] - a[0]) * e.d[0] + (b[1] - a[1]) * e.d[1]; }, l1 = long(rd); if (l1 > -1e-9) continue; const l0 = Math.max(0, long(0)), t = l0 / (l0 - l1); if (t < first) { first = t; gone = k; } } if (gone < 0) break; const a = E[(gone + E.length - 1) % E.length].d, b = E[(gone + 1) % E.length].d; if (E.length === 3 || (a[0] * b[0] + a[1] * b[1] < 0 && a[0] * b[1] - a[1] * b[0] < 1e-3)) { deep = rd * first; break; } E.splice(gone, 1); }
  R.forEach((v, i) => { const k = E.findIndex((e) => e.i >= i), f = E[k < 0 ? 0 : k], e = E[((k < 0 ? 0 : k) + E.length - 1) % E.length]; v.i = meet(e, f, deep); });
}
function slabNet(F, edge, fill, tri) {
  const { runs, high, rd, W, from, puff } = F, go = (x, y, z) => from(W ? W.go([x, y, z]) : [x, y, z]), step = Math.max(edge * 1.4, F.wide / 12), q = edge > 0.02 || rd < 0.005 ? 1 : 3, soft = puff || W;
  const rims = runs.map((p) => { const n = p.length / 2, Q = []; for (let i = 0; i < n; i++) { const a = [p[i * 2], p[i * 2 + 1]], b = [p[((i + 1) % n) * 2], p[((i + 1) % n) * 2 + 1]], l = Math.hypot(a[0] - b[0], a[1] - b[1]); if (l < 1e-7) continue; const k = soft ? clamp(Math.ceil(l / step), 1, 10) : 1; for (let t = 0; t < k; t++) Q.push([mix(a[0], b[0], t / k), mix(a[1], b[1], t / k)]); } return Q.map((v) => ({ o: v })); }); for (const r of rims) { drawnIn(r, rd); for (const v of r) v.z = high(puff ? outlineAt(runs, v.i[0], v.i[1]) : 0); }
  
  const prof = []; for (let i = 0; i <= q; i++) { const a = (i / q) * (Math.PI / 2); prof.push([Math.sin(a), Math.cos(a)]); } const rim = (v, k, s) => go(mix(v.i[0], v.o[0], prof[k][0]), mix(v.i[1], v.o[1], prof[k][0]), s * (v.z - rd + rd * prof[k][1]));
  for (const r of rims) { let gone = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], g1 = gone + Math.hypot(a.o[0] - b.o[0], a.o[1] - b.o[1]), u = [[gone, 0], [g1, 0], [g1, 0.02], [gone, 0.02]]; for (const s of [1, -1]) for (let k = 0; k < q; k++) { const Q = [rim(a, k, s), rim(b, k, s), rim(b, k + 1, s), rim(a, k + 1, s)], w = [k ? 0.5 : 0.6, k ? 0.5 : 0.6, 0.6, 0.6]; for (const t of s > 0 ? [[0, 3, 2], [0, 2, 1]] : [[0, 2, 3], [0, 1, 2]]) tri(...t.map((x) => Q[x]), t.map((x) => w[x]), t.map((x) => u[x])); } const Q = [rim(a, q, 1), rim(b, q, 1), rim(b, q, -1), rim(a, q, -1)]; for (const t of [[0, 3, 2], [0, 2, 1]]) tri(...t.map((x) => Q[x]), [0.6, 0.6, 0.6], t.map((x) => u[x])); gone = g1; } }
  
  const pieces = fill(rims.map((r) => ({ p: r.flatMap((v) => v.i), closed: true }))).pieces.map((o) => o.p), all = rims.flatMap((r) => r.map((v) => v.i)); for (const p of pieces) for (let i = 0; i < p.length; i += 2) all.push([p[i], p[i + 1]]);
  const face = (a, b, c, deep) => { const T = [a, b, c], l = T.map((p, k) => Math.hypot(p[0] - T[(k + 1) % 3][0], p[1] - T[(k + 1) % 3][1])), k = l.indexOf(Math.max(...l)); if (soft && l[k] > step && deep < 10) { const p = T[k], r = T[(k + 1) % 3], o = T[(k + 2) % 3], m = [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2]; face(p, m, o, deep + 1); face(m, r, o, deep + 1); return; } for (const s of [1, -1]) { const Q = s > 0 ? T : [T[0], T[2], T[1]]; tri(...Q.map((p) => go(p[0], p[1], s * high(puff ? outlineAt(runs, p[0], p[1]) : 0))), [0, 0, 0], Q); } };
  for (const p of pieces) { const Q = []; for (let n = p.length / 2, i = 0; i < n; i++) { const a = [p[i * 2], p[i * 2 + 1]], b = [p[((i + 1) % n) * 2], p[((i + 1) % n) * 2 + 1]], d = [b[0] - a[0], b[1] - a[1]], l2 = d[0] * d[0] + d[1] * d[1] || 1e-12, on = []; for (const v of all) { const t = ((v[0] - a[0]) * d[0] + (v[1] - a[1]) * d[1]) / l2; if (t > 1e-4 && t < 1 - 1e-4 && Math.hypot(v[0] - a[0] - d[0] * t, v[1] - a[1] - d[1] * t) < 2e-5) on.push([t, v]); } Q.push(a); let was = 0; for (const [t, v] of on.sort((x, y) => x[0] - y[0])) if (t - was > 1e-4) { Q.push(v); was = t; } } const c = [0, 1].map((k) => Q.reduce((a, v) => a + v[k], 0) / Q.length); for (let i = 0; i < Q.length; i++) if (Q.length === 3) { face(Q[0], Q[1], Q[2], 0); break; } else face(c, Q[i], Q[(i + 1) % Q.length], 0); }
}

function whole(N, t, T, E, U) { T.push(N.T[t], N.T[t + 1], N.T[t + 2]); E.push(N.E[t], N.E[t + 1], N.E[t + 2]); const u = t * 2; U.push(N.U[u], N.U[u + 1], N.U[u + 2], N.U[u + 3], N.U[u + 4], N.U[u + 5]); }


function refined(N, long, f, G = N.V.map(f)) {
  for (let round = 0; round < 3; round++) {
    const cut = new Map(), n0 = N.V.length, T = [], E = [], U = [], half = (a, b) => { const k = a < b ? a * n0 + b : b * n0 + a; let m = cut.get(k); if (m === undefined) { const p = N.V[a], q = N.V[b], l = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); m = -1; if (l > 0.004 && long(G[a] > 0 === G[b] > 0 ? Math.sign(G[a]) * Math.max(0, Math.min(Math.abs(G[a]), Math.abs(G[b])) - l / 2) : 0, l)) { const c = mul(add(p, q), 0.5), g = f(c); if (long(g, l)) { m = N.V.push(c) - 1; G.push(g); } } cut.set(k, m); } return m; };
    for (let t = 0; t < N.T.length; t += 3) { const i0 = N.T[t], i1 = N.T[t + 1], i2 = N.T[t + 2], H = [half(i0, i1), half(i1, i2), half(i2, i0)]; if (H[0] < 0 && H[1] < 0 && H[2] < 0) { whole(N, t, T, E, U); continue; } const C = [0, 1, 2].map((k) => ({ i: N.T[t + k], e: N.E[t + k], u: [N.U[(t + k) * 2], N.U[(t + k) * 2 + 1]] })), M = [0, 1, 2].map((k) => { const a = C[k], b = C[(k + 1) % 3], i = H[k]; return i < 0 ? null : { i, e: Math.min(a.e, b.e), u: [(a.u[0] + b.u[0]) / 2, (a.u[1] + b.u[1]) / 2] }; }), put = (...c) => { for (const x of c) { T.push(x.i); E.push(x.e); U.push(...x.u); } }, n = M.filter(Boolean).length;
      if (!n) put(...C); else if (n === 3) { put(C[0], M[0], M[2]); put(M[0], C[1], M[1]); put(M[2], M[1], C[2]); put(M[0], M[1], M[2]); } else if (n === 1) { const k = M.findIndex(Boolean), a = C[k], b = C[(k + 1) % 3], c = C[(k + 2) % 3]; put(a, M[k], c); put(M[k], b, c); } else { const k = M.findIndex((x) => !x), a = C[k], b = C[(k + 1) % 3], c = C[(k + 2) % 3], m1 = M[(k + 1) % 3], m2 = M[(k + 2) % 3]; put(m1, c, m2); put(a, b, m1); put(a, m1, m2); } }
    const more = N.V.length > n0; N.T = T; N.E = E; N.U = U; if (!more) break;
  }
  return G;
}

const longest = (N) => { let m = 0; for (let t = 0; t < N.T.length; t += 3) for (let e = 0; e < 3; e++) { const a = N.V[N.T[t + e]], b = N.V[N.T[t + ((e + 1) % 3)]], x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2], l = x * x + y * y + z * z; if (l > m) m = l; } return Math.sqrt(m); };
function left(N, is) { const T = [], E = [], U = []; for (let t = 0; t < N.T.length; t += 3) if (is(N.T[t], N.T[t + 1], N.T[t + 2])) whole(N, t, T, E, U); N.T = T; N.E = E; N.U = U; }

function clipped(N, f) {
  const v = N.V.map(f), n0 = N.V.length, cut = new Map(), T = [], E = [], U = [], mid = (a, b) => { const k = a.i < b.i ? a.i * n0 + b.i : b.i * n0 + a.i, x = v[a.i], y = v[b.i]; let t = x / (x - y), i = cut.get(k); if (i === undefined) { const at = (t) => [0, 1, 2].map((e) => mix(N.V[a.i][e], N.V[b.i][e], t)), w = f(at(t)); if (Math.abs(w) > 1e-4) { const t2 = w > 0 === x > 0 ? t + ((1 - t) * w) / (w - y) : t * (x / (x - w)); if (t2 > 0 && t2 < 1) t = t2; } i = N.V.push(at(t)) - 1; cut.set(k, i); } return { i, e: Math.max(mix(a.e, b.e, t), 0.3), u: [mix(a.u[0], b.u[0], t), mix(a.u[1], b.u[1], t)] }; };
  for (let t = 0; t < N.T.length; t += 3) { const in3 = (v[N.T[t]] > 0) + (v[N.T[t + 1]] > 0) + (v[N.T[t + 2]] > 0); if (!in3) continue; if (in3 === 3) { whole(N, t, T, E, U); continue; } const C = [0, 1, 2].map((k) => ({ i: N.T[t + k], e: N.E[t + k], u: [N.U[(t + k) * 2], N.U[(t + k) * 2 + 1]] })), Q = []; for (let k = 0; k < 3; k++) { const a = C[k], b = C[(k + 1) % 3]; if (v[a.i] > 0) Q.push(a); if (v[a.i] > 0 !== v[b.i] > 0) Q.push(mid(a, b)); } for (let k = 2; k < Q.length; k++) for (const x of [Q[0], Q[k - 1], Q[k]]) { T.push(x.i); E.push(x.e); U.push(...x.u); } }
  N.T = T; N.E = E; N.U = U;
}

function normals(N) {
  const n = N.T.length / 3, fn = new Float32Array(n * 3), area = new Float32Array(n), start = new Int32Array(N.V.length + 1), out = new Float32Array(N.T.length * 3); for (let f = 0; f < n; f++) { const a = N.V[N.T[f * 3]], c = cross(sub(N.V[N.T[f * 3 + 1]], a), sub(N.V[N.T[f * 3 + 2]], a)); fn.set(c, f * 3); area[f] = len(c); for (let k = 0; k < 3; k++) start[N.T[f * 3 + k] + 1]++; }
  for (let i = 1; i < start.length; i++) start[i] += start[i - 1]; const list = new Int32Array(N.T.length), next = start.slice(); for (let c = 0; c < N.T.length; c++) list[next[N.T[c]]++] = (c / 3) | 0;
  for (let c = 0; c < N.T.length; c++) { const f = ((c / 3) | 0) * 3, l = area[f / 3]; let x = 0, y = 0, z = 0; for (let i = start[N.T[c]]; i < start[N.T[c] + 1]; i++) { const o = list[i] * 3; if (fn[o] * fn[f] + fn[o + 1] * fn[f + 1] + fn[o + 2] * fn[f + 2] >= 0.62 * l * area[o / 3]) { x += fn[o]; y += fn[o + 1]; z += fn[o + 2]; } } const h = Math.hypot(x, y, z) || 1; out[c * 3] = x / h; out[c * 3 + 1] = y / h; out[c * 3 + 2] = z / h; }
  return out;
}




const FACES = 160000;
function madeAs(shapes, edge, most = (FACES * 0.014) / edge) {
  const own = shapes.map((s) => ({ s, F: formOf(s), plain: null }));
  for (let step = edge; ; ) {
    let n = 0; const all = own.map((o) => { const g = o.s.ridges, long = o.F.kind === "swept" ? o.F.long : o.F.y1 - o.F.y0, F = g && Math.min(g.deep, g.n ? (TAU * o.F.wide) / g.n : 9, g.rows ? long / g.rows : 9) < Math.min(step / 8, 0.4 * (step - 0.014)) ? (o.plain ??= formOf({ ...o.s, ridges: undefined })) : o.F, G = F.kind === "slab" ? null : grids(F, step); n += G ? G.reduce((n, g) => n + (g.rows - 1) * g.cols * 2, 0) : F.runs.reduce((n, p) => n + p.length * 5, 0); return { s: o.s, F, G }; });
    if (!(n > most) || step >= 0.12) return { step, all }; step = Math.min(0.12, step * clamp(Math.sqrt(n / most), 1.1, 2));
  }
}

export function outOf(r, p) { const x = Math.max(r.lo[0] - p[0], p[0] - r.hi[0], 0), y = Math.max(r.lo[1] - p[1], p[1] - r.hi[1], 0), z = Math.max(r.lo[2] - p[2], p[2] - r.hi[2], 0); return Math.sqrt(x * x + y * y + z * z); }
export function melted(L, k, bare) { const d = (p) => { let best = 1e9, near = 1e9; for (let i = 0; i < L.length; i++) { if (outOf(L[i].room, p) > Math.max(best, 0) + k) continue; const f = L[i].F, e = bare && f.bare ? f.bare(p) : f.d(p); if (e < near) { near = e; d.i = i; } best = smin(best, e, k); } return best; }; d.i = 0; return d; }



const kept = new Map(), idles = () => kept.clear(); let filled = null;
export function solids(shapes, blend, edge, fill, m = null, faces) {
  let plain = typeof m?.rests === "function", key = "", had; if (plain) { if (filled !== fill) { kept.clear(); filled = fill; } key = JSON.stringify([blend, edge, shapes, faces], (_, v) => (typeof v === "number" ? (Object.is(v, -0) ? "-0" : Number.isFinite(v) ? v : String(v)) : typeof v === "function" ? ((plain = false), null) : ArrayBuffer.isView(v) ? Array.from(v) : v)); had = plain ? kept.get(key) : undefined; }
  if (had !== undefined) return had.map(([i, o]) => ({ s: shapes[i], ...o }));
  const { step, all } = madeAs(shapes, edge, faces); for (const o of all) o.room = roomOf(o.s, o.F); const hard = all.filter((o) => !o.s.carve), cuts = all.filter((o) => o.s.carve), k = step < 0.05 && blend >= 0.5 * step ? blend : 0, out = [];
  const meets = (a, b, e) => [0, 1, 2].every((i) => a.room.lo[i] < b.room.hi[i] + e && a.room.hi[i] > b.room.lo[i] - e), most = 2 * k + 0.05,  least = (L, deep) => { let last = null; return (p) => { if (last !== null && outOf(last.room, p) === 0) { const e = last.F.d(p); if (e < -deep) return e; } let d = most; for (const o of L) { if (outOf(o.room, p) > Math.max(d, 0)) continue; const e = o.F.d(p, d); if (e < d) d = e; if (d < -deep) { last = o; break; } } return d; }; };
  const pieces = (N, s, grad, shade) => { const nr = normals(N), n = N.T.length / 3, P = new Float32Array(n * 9), A = new Float32Array(n * 3).fill(1); for (let c = 0; c < N.T.length; c++) { const i = N.T[c]; P.set(N.V[i], c * 3); const g = grad?.[i]; if (g) { const x = norm([mix(nr[c * 3], g[0], g[3]), mix(nr[c * 3 + 1], g[1], g[3]), mix(nr[c * 3 + 2], g[2], g[3])]); nr.set(x, c * 3); } if (shade) A[c] = shade[i] ?? 1; } out.push({ s, n, P, N: nr, E: N.E, U: N.U, A, T: N.T, many: N.V.length }); };
  for (const o of hard) {
    const near = hard.filter((x) => x !== o && meets(o, x, k)), cut = cuts.filter((x) => meets(o, x, 0.002)), N = netOf(o.F, step, fill, o.G); if (!near.length && !cut.length) { pieces(N, o.s); continue; }
    const deep = 1.2 * longest(N), g = least(near, deep), c = least(cut, deep), melts = k > 0 && near.length > 0; let grad = null, shade = null;
    let G = null; if (near.length) { G = N.V.map(g);  left(N, (a, b, c) => G[a] > -deep || G[b] > -deep || G[c] > -deep); } if (melts) { const L = Math.max(step * 1.3, k * 0.75); refined(N, (d, l) => l > L && d < 0.7 * k + l * 0.4 && d > -l * 0.6, g, G); }
    if (cut.length) { const L = Math.max(step * 0.8, 0.008); refined(N, (d, l) => l > L && Math.abs(d) < l * 0.6, c); }
    if (near.length) {
      const tuck = melts ? Math.min(0.004, k * 0.2) : 0, first = all.indexOf(o); (() => { while (G.length < N.V.length) G.push(g(N.V[G.length])); })();
      if (melts) { const before = least(near.filter((x) => all.indexOf(x) < first), deep), after = least(near.filter((x) => all.indexOf(x) > first), deep); clipped(N, (p) => Math.min(before(p), after(p) + tuck)); for (let i = G.length; i < N.V.length; i++) G.push(g(N.V[i])); }
      else left(N, (a, b, c) => G[a] >= -0.004 || G[b] >= -0.004 || G[c] >= -0.004 || g(mul(add(add(N.V[a], N.V[b]), N.V[c]), 1 / 3)) >= -0.004);
      if (melts) { const own = hard.filter((x) => x === o || near.includes(x)), h = 0.0012, d0 = o.F.bare ?? (() => 0); grad = []; const used = new Uint8Array(N.V.length); for (const i of N.T) used[i] = 1; for (let i = 0; i < N.V.length; i++) { if (!used[i] || G[i] >= k) continue; let p = N.V[i]; const M = melted(own.filter((x) => x === o || (outOf(x.room, p) < 1.3 * k && x.F.d(p, 1.3 * k) < 1.3 * k)), k, true), want = d0(p) + (G[i] < 0 ? -0.0025 * Math.min(1, -G[i] / (tuck || 1)) : 0), d = M(p), n = norm([M([p[0] + h, p[1], p[2]]) - d, M([p[0], p[1] + h, p[2]]) - d, M([p[0], p[1], p[2] + h]) - d]); p = sub(p, mul(n, clamp(d - want, -k * 0.5, k * 0.5))); p = sub(p, mul(n, clamp(M(p) - want, -k * 0.25, k * 0.25))); N.V[i] = p; grad[i] = [...n, smooth(k, 0.5 * k, G[i])]; } }
      const soft = melts ? 0.14 : 0.3, far = 0.012 + 0.5 * k; shade = G.map((d) => 1 - soft * (1 - smooth(-0.004, far, d)));
    }
    if (cut.length) { clipped(N, c); if (shade) while (shade.length < N.V.length) shade.push(1); }
    if (N.T.length) pieces(N, o.s, grad, shade);
  }
  for (const c of cuts) {
    const own = hard.filter((x) => meets(c, x, 0)); if (!own.length) continue; const M = melted(own, k), other = cuts.filter((x) => x !== c && meets(c, x, 0)), N = netOf(c.F, step, fill, c.G); refined(N, (d, l) => l > Math.max(step * 0.8, 0.008) && Math.abs(d) < l * 0.6, M); clipped(N, (p) => -M(p)); if (other.length) clipped(N, least(other, 1.2 * longest(N))); flipped(N); if (!N.T.length) continue;
    
    const of = own.map(() => ({ V: N.V, T: [], E: [], U: [] })); for (let t = 0; t < N.T.length; t += 3) { M(mul(add(add(N.V[N.T[t]], N.V[N.T[t + 1]]), N.V[N.T[t + 2]]), 1 / 3)); const q = of[M.i]; for (let e = 0; e < 3; e++) { q.T.push(N.T[t + e]); q.E.push(N.E[t + e]); q.U.push(N.U[(t + e) * 2], N.U[(t + e) * 2 + 1]); } }
    of.forEach((q, i) => { if (q.T.length) pieces(q, c.s.wall ? { ...c.s, carve: false } : own[i].s, null, N.V.map(() => 0.86)); });
  }
  if (plain) { const rows = out.map(({ s, ...o }) => [shapes.indexOf(s), o]); if (rows.every((r) => r[0] >= 0)) { if (kept.size === 0) m.rests(idles, 1); kept.set(key, rows); } }
  return out;
}


const asTold = (s) => s.shape !== "lathe" && s.shape !== "slab" && !s.bend && !s.twist && !s.foot && (s.taper ?? 1) === 1;
export function hullOf(F) {
  if (F.kind === "slab") return F.runs.flatMap((p) => { const H = []; for (let i = 0; i < p.length; i += 2) for (const z of [F.half, 0, -F.half]) { const l = [p[i], p[i + 1], F.puff && !F.s.part ? z * 0.6 : z]; H.push(F.from(F.W ? F.W.go(l) : l)); } return H; });
  if (F.kind === "swept") { const H = F.C.flatMap((q) => [0, 1, 2, 3, 4, 5, 6, 7].map((j) => { const u = F.sec((j / 8) * TAU, q.t, q.r); return add(q.c, add(mul(q.n, u[0]), mul(q.b, u[1]))); })); for (const [q, w] of [[F.C[0], -1], [F.C[F.C.length - 1], 1]]) if (F.s.ends !== "flat" && !(F.s.foot && w < 0)) H.push(add(q.c, mul(q.way, w * q.r))); return H; }
  return grids(F, 0.06).flatMap((G) => { const H = []; for (let i = 0; i < G.rows; i++) for (let j = 0; j < G.cols + (G.wrap ? 0 : 1); j++) { H.push(G.at(i, j)); if (G.pole?.(i)) break; } return H; });
}
export function roomOf(s, F) {
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], put = (p, e) => { for (let k = 0; k < 3; k++) { const r = typeof e === "number" ? e : e[k]; if (p[k] - r < lo[k]) lo[k] = p[k] - r; if (p[k] + r > hi[k]) hi[k] = p[k] + r; } };
  if (s.shape === "curve") { const r = listed(s.r), n = s.points.length - 1; if (s.flat === undefined || s.flat <= 1) s.points.forEach((p, i) => put(p, share(r, n ? i / n : 0))); else for (const p of hullOf(F ?? formOf(s))) put(p, 0); }
  else if (!asTold(s) && (s.bend || s.twist || s.foot || (s.taper ?? 1) !== 1)) for (const p of hullOf(F ?? formOf(s))) put(p, 0);
  else if (s.shape === "lathe" || s.shape === "slab") {   
    const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9], R = turnRows(s.turn), m = s.m === -1 ? -1 : 1, see = (x0, x1, y, z) => { if (x0 < a[0]) a[0] = x0; if (x1 > b[0]) b[0] = x1; if (y < a[1]) a[1] = y; if (y > b[1]) b[1] = y; if (-z < a[2]) a[2] = -z; if (z > b[2]) b[2] = z; };
    if (s.shape === "lathe") for (const p of s.profile) see(-p[0], p[0], p[1], p[0] * (s.flat ?? 1)); else for (const r of s.runs) for (let i = 0; i < r.length; i += 2) see(r[i], r[i], r[i + 1], s.thick / 2);
    const c = [0, 1, 2].map((k) => (a[k] + b[k]) / 2), h = [0, 1, 2].map((k) => (b[k] - a[k]) / 2); put(add(by(R, [c[0] * m, c[1], c[2]]), s.at), [0, 1, 2].map((i) => Math.abs(R[i][0]) * h[0] + Math.abs(R[i][1]) * h[1] + Math.abs(R[i][2]) * h[2]));
  }
  else if (s.to) { const d = sub(s.to, s.at), l = len(d) || 1, e = s.shape === "tube" ? d.map((v) => Math.sqrt(Math.max(0, 1 - (v / l) ** 2))) : [1, 1, 1], r = listed(s.r); put(s.at, mul(e, r[0])); put(s.to, mul(e, r[1])); }
  else { const R = turnRows(s.turn); if (s.shape === "box") put(s.at, [0, 1, 2].map((i) => Math.abs(R[i][0]) * s.size[0] + Math.abs(R[i][1]) * s.size[1] + Math.abs(R[i][2]) * s.size[2])); else if (s.shape === "ring") put(s.at, [0, 1, 2].map((i) => s.r * Math.sqrt(Math.max(0, 1 - R[i][1] ** 2)) + s.thick)); else put(s.at, Array.isArray(s.r) ? [0, 1, 2].map((i) => Math.hypot(R[i][0] * s.r[0], R[i][1] * s.r[1], R[i][2] * s.r[2])) : s.r); }
  return { lo, hi };
}


export function joined(shapes, k) {
  if (!shapes.some((s) => s.shape === "slab")) return; const had = [];
  for (const s of shapes) {
    if (s.carve || s.eye || s.mouth || s.repeat) continue; const H = hullOf(formOf(s)); let far = 9, from = null, to = null;
    if (s.shape === "slab") for (const G of had) for (const q of G) for (const p of H) { const e = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); if (e < far) { far = e; from = p; to = q; } }
    if (from && far > 0.004 && far <= 3 * k) { const m = mul(sub(to, from), (far + 0.3 * k) / far), go = (p) => add(p, m); if (s.points) s.points = s.points.map(go); if (s.at) s.at = go(s.at); if (s.to) s.to = go(s.to); had.push(H.map(go)); } else had.push(H);
  }
}


export function broughtOut(shapes) {
  const as = (a, b) => a.matter === b.matter && a.tone?.[0] === b.tone?.[0] && a.tone?.[1] === b.tone?.[1] && a.tone?.[2] === b.tone?.[2]; if (shapes.every((s) => as(s, shapes[0]))) return shapes; const plain = (s) => !s.carve && !s.eye && !s.mouth && !(s.clear > 0.04), own = shapes.map((s) => { const r = roomOf(s), h = mul(sub(r.hi, r.lo), 0.5); return { s, r, h, c: mul(add(r.lo, r.hi), 0.5), most: Math.max(...h) }; }), cut = own.filter((o) => o.s.carve).flatMap((o) => (o.s.mirror ? [o.s, twinOf(o.s)] : [o.s])).map((s) => formOf(s)); let moved = false;
  const by9 = [...own].sort((a, b) => b.most - a.most); for (let i = 1; i < by9.length; i++) { const x = by9[i]; if (!plain(x.s)) continue; for (let pass = 0; pass < 3; pass++) { let gone = false; for (let k = 0; k < i && !gone; k++) { const b = by9[k]; if (!plain(b.s) || x.most > 0.6 * b.most || as(b.s, x.s)) continue;
    for (const t of b.s.mirror ? [b.s, twinOf(b.s)] : [b.s]) { const r = t === b.s ? b.r : roomOf(t); if ([0, 1, 2].some((e) => x.r.lo[e] < r.lo[e] - 0.004 || x.r.hi[e] > r.hi[e] + 0.004)) continue; const F = t === b.s ? (b.F ??= formOf(t)) : formOf(t); if ((x.H ??= hullOf(formOf(x.s))).some((p) => F.d(p) > -0.001 || cut.some((f) => f.d(p) < 0.001))) continue;
      const far = [0, 1, 2].map((e) => (x.c[e] - (r.lo[e] + r.hi[e]) / 2) / (b.h[e] || 1)); if (Math.max(...far.map(Math.abs)) < 0.2) continue; const thin = x.s.shape === "cone" ? listed(x.s.r) : [1, 1], way = thin[1] < 0.6 * thin[0] ? norm(sub(x.s.to, x.s.at)) : thin[0] < 0.6 * thin[1] ? norm(sub(x.s.at, x.s.to)) : norm(far.map((v, e) => Math.sign(v) * (v / Math.max(0.002, x.h[e])) ** 2)), deep = -F.d(x.c); let go = 0; for (let it = 0, d = -deep; it < 40 && d < 0; it++) { go += Math.max(0.0006, -0.9 * d); d = F.d(add(x.c, mul(way, go))); } if (go > 0.02 + 2 * deep) continue;
      const m = mul(way, go), put = (p) => add(p, m), on = put(x.c), e9 = 0.002;  const flat = x.s.shape === "box" ? x.s.size : x.s.shape === "ball" && Array.isArray(x.s.r) ? x.s.r : null, k9 = flat ? flat.indexOf(Math.min(...flat)) : -1; let turn = x.s.turn; if (flat && flat[k9] < 0.75 * flat[(k9 + 1) % 3] && flat[k9] < 0.75 * flat[(k9 + 2) % 3]) { const skin = norm([0, 1, 2].map((e) => F.d(on.map((v, q) => v + (q === e ? e9 : 0))) - F.d(on.map((v, q) => v - (q === e ? e9 : 0))))), R = turnRows(turn), n0 = R.map((l) => l[k9]), n = dot(n0, skin) < 0 ? mul(n0, -1) : n0, ax = cross(n, skin), c9 = dot(n, skin); if (c9 > 0.3 && c9 < 0.9999) { const w = 1 / (1 + c9), K = [[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]]; turn = turned([0, 1, 2].map((a) => [0, 1, 2].map((b) => (a === b ? 1 : 0) + K[a][b] + w * (K[a][0] * K[0][b] + K[a][1] * K[1][b] + K[a][2] * K[2][b]))), turn); } }
      x.s = { ...x.s, ...(turn && { turn }), ...(x.s.at && { at: put(x.s.at) }), ...(x.s.to && { to: put(x.s.to) }), ...(x.s.points && { points: x.s.points.map(put) }) }; x.F = x.H = null; x.c = put(x.c); x.r = { lo: put(x.r.lo), hi: put(x.r.hi) }; gone = moved = true; break; } } if (!gone) break; } }
  return moved ? own.map((o) => o.s) : shapes;
}

function openFoot(s) { const d = sub(s.to, s.at), l = len(d) || 1e-4, [a, b] = listed(s.r), { to, ...rest } = s, round = b > 0.03, turn = [Math.asin(clamp(d[2] / l, -1, 1)) / D, 0, Math.atan2(-d[0], d[1]) / D], foot = by(back(turnRows(turn)), [0, 1, 0]); return { ...rest, shape: "lathe", hard: !round, turn, profile: [[a, 0], [b, l], ...(round ? [[b, l], [0.87 * b, l + 0.5 * b], [0.5 * b, l + 0.87 * b]] : []), [0, l + b]], ...((foot[1] < 0.9999 || s.bend) && { foot }) }; }

export function openFeet(shapes, up) {
  const brims = shapes.some((s) => s.carve) ? [] : shapes.flatMap((s) => (s.shape === "tube" && Math.abs(s.to[1] - s.at[1]) < 0.06 && Math.hypot(s.to[0] - s.at[0], s.to[2] - s.at[2]) < 0.02 ? [{ y: Math.min(s.at[1], s.to[1]), top: Math.max(s.at[1], s.to[1]), r: Math.max(...listed(s.r)) }] : []));
  const round = (s) => Math.max(...listed(s.r ?? (s.profile ? s.profile.map((p) => p[0]) : 0))), feet = shapes.map((s) => {
    if (s.carve) return s; const r = s.shape === "ball" && Array.isArray(s.r) ? s.r : listed(s.r ?? 0), at = s.shape === "curve" ? s.points[0] : s.at; if (!(r[0] > 0.085) || !(up + at[1] > 0)) return s;
    if (s.shape === "cone") return s.to[1] - s.at[1] > 0.6 * len(sub(s.to, s.at)) ? openFoot(s) : s;
    const under = (wide, high) => brims.find((q) => q.r > wide * r[0] && up + q.y > 0 && Math.abs(q.y - at[1]) < 0.8 * high);
    if (s.shape === "curve") { const P = s.points, n = P.length - 1, q = under(0.95, r[0]), y = q?.y ?? at[1], more = +(y < at[1] - 0.005), close = Math.min(r[0], (q?.r ?? 9) - 0.008); return P[1][1] - at[1] > 0.6 * len(sub(P[1], at)) && P[1][1] > y ? { ...s, foot: [0, 1, 0], points: [[at[0], y, at[2]], ...P.slice(1 - more)], r: [close, ...P.map((_, i) => share(r, i / n)).slice(1 - more)] } : s; }
    if (s.shape !== "ball" || s.turn?.some((a) => a)) return s; const [a, b, c] = r.length === 3 ? r : [r[0], r[0], r[0]], brim = under(1.15, b); if (!brim) return s;
    const y0 = brim.y - s.at[1]; return { ...s, shape: "lathe", flat: c / a, profile: Array.from({ length: 9 }, (_, i) => { const t = mix(Math.asin(y0 / b), Math.PI / 2, i / 8); return [i < 8 ? a * Math.cos(Math.max(0, t)) : 0, b * Math.sin(t)]; }) };
  });
  
  return feet.map((s) => {
    if (s.shape !== "tube" || s.carve || !(round(s) > 0.085) || Math.abs(s.to[1] - s.at[1]) < 0.03) return s; const foot = s.at[1] < s.to[1] ? "at" : "to", [x, y, z] = s[foot], brim = brims.filter((q) => q.r > 1.05 * round(s) && q.top < y && y - q.top < 0.08).sort((a, b) => b.r - a.r)[0];
    return !brim || feet.some((o) => { if (o === s || o.carve || !(round(o) > 0.7 * round(s))) return false; const { lo, hi } = roomOf(o); return lo[1] <= brim.top && hi[1] > brim.top + 0.005; }) ? s : { ...s, [foot]: [x, brim.y, z] };
  });
}

export function measureOf(s) {
  if (s.shape === "lathe" && s.to) {  const R = back(turnRows(s.turn)), F = formOf(s), ends = [s.at, s.to], mid = mul(add(s.at, s.to), 0.5), w = Math.max(...s.profile.map((p) => p[0])), half = (d) => { const q = by(R, d); return w * Math.hypot(q[0], (s.flat ?? 1) * q[2]); }; return { ends, mid, room: roomOf(s, F), hull: hullOf(F), half, span: (d) => Math.abs(dot(sub(s.to, mid), d)) + half(d) }; }
  const told = asTold(s) || s.shape === "curve", F = formOf(s), hull = hullOf(F), room = roomOf(s, F), c = mul(add(room.lo, room.hi), 0.5), ends = s.shape === "curve" ? s.points : told && s.to ? [s.at, s.to] : told ? [s.at] : [c], mid = [0, 1, 2].map((k) => (Math.min(...ends.map((p) => p[k])) + Math.max(...ends.map((p) => p[k]))) / 2);
  const half = told ? (d, i = 0) => halfOf(s, d, i) : (d) => { let m = 0; for (const p of hull) { const e = Math.abs((p[0] - c[0]) * d[0] + (p[1] - c[1]) * d[1] + (p[2] - c[2]) * d[2]); if (e > m) m = e; } return m; };
  return { ends, mid, room, hull, half, span: (d) => Math.max(...ends.map((p, i) => Math.abs(dot(sub(p, mid), d)) + half(d, Math.min(i, 1)))) };
}
const middle = (s) => { const r = roomOf(s); return mul(add(r.lo, r.hi), 0.5); };
export const endsOf = (s) => (s.shape === "curve" ? s.points : s.to && asTold(s) ? [s.at, s.to] : asTold(s) ? [s.at] : [middle(s)]);
export function halfOf(s, d, i = 0) {
  if (s.shape === "curve") return Math.max(...listed(s.r)); if (!asTold(s)) { const c = middle(s); return Math.max(...hullOf(formOf(s)).map((p) => Math.abs(dot(sub(p, c), d)))); } if (s.shape === "cone") return listed(s.r)[i]; if (s.shape === "tube") { const a = norm(sub(s.to, s.at)); return listed(s.r)[i] * Math.sqrt(Math.max(0, 1 - dot(a, d) ** 2)); }
  const q = by(back(turnRows(s.turn)), d); return s.shape === "box" ? Math.abs(q[0]) * s.size[0] + Math.abs(q[1]) * s.size[1] + Math.abs(q[2]) * s.size[2] : s.shape === "ring" ? s.r * Math.sqrt(Math.max(0, 1 - q[1] ** 2)) + s.thick : Array.isArray(s.r) ? Math.hypot(s.r[0] * q[0], s.r[1] * q[1], s.r[2] * q[2]) : s.r;
}
export function thickOf(s) { const g = s.ridges ? 0.8 : 1; if (s.shape === "box") return Math.min(...s.size); if (s.shape === "ring") return s.thick; if (s.shape === "slab") return s.thick / 2; if (s.shape === "lathe") { const r = s.profile.map((p) => p[0]), y = s.profile.map((p) => p[1]); return g * Math.max(0.004, Math.min(Math.max(...r) * Math.min(1, s.flat ?? 1), (Math.max(...y) - Math.min(...y)) / 2) * 0.6); } const r = Array.isArray(s.r) ? Math.max(Math.min(...s.r), Math.max(...s.r) * 0.25) : s.r; return r * g * Math.min(1, s.flat ?? 1); }

export function repeated(s, rep) {
  if (!rep || rep.n < 2) return [s]; const out = [], ax = { x: 0, y: 1, z: 2 }[rep.about] ?? -1, c = rep.middle, fat = (r, k) => (Array.isArray(r) ? r.map((v) => (Array.isArray(v) ? fat(v, k) : v * k)) : typeof r === "number" ? r * k : r);
  for (let i = 0; i < rep.n; i++) {
    const t = [0, 0, 0]; if (ax >= 0) t[ax] = rep.by ? rep.by * i : (rep.span >= 359.9 ? rep.span / rep.n : rep.span / (rep.n - 1)) * i - (rep.span >= 359.9 ? 0 : rep.span / 2); const R = turnRows(t), k = mix(1, rep.grow, i / (rep.n - 1)), near = rep.by && ax >= 0 ? k : 1, go = (p) => add(add(by(R, mul(sub(p, c), near)), c), mul(rep.step, i)), at = go(s.at), from = (p) => add(at, mul(sub(go(p), at), k / near)), o = { ...s, at, turn: turned(R, s.turn) };
    if (s.to) o.to = from(s.to); if (s.points) { const a = go(s.points[0]); o.points = s.points.map((p) => add(a, mul(sub(go(p), a), k / near))); } if (k !== 1) for (const w of ["r", "size", "thick", "profile", "runs"]) if (s[w] !== undefined) o[w] = fat(s[w], k);
    out.push(o);
  }
  return out;
}

const flip = (p) => [-p[0], p[1], p[2]];
export function twinOf(s) { return ({ ...s, m: -(s.m ?? 1), at: flip(s.at), turn: s.turn ? [s.turn[0], -s.turn[1], -s.turn[2]] : s.turn, ...(s.to ? { to: flip(s.to) } : 0), ...(s.points ? { points: s.points.map(flip) } : 0) }); }

;$run.rule=2;$module("avatar/forms.js",$m,{});
