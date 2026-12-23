import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./poses.js";$run.rule=3;


import { blend } from "../lib/vectors.mjs";
import { BACK, NEAR, across, add, apart, clamp, closes, cross, laid, lists, mix, mul, norm, ownMet, palms, qrot, smooth, strung, sub, wraps } from "./hand.js";
import { HAND_EASE, HAND_WIDE, handAside, handEnd, handRoad } from "./law.js";
export const POSES = {
  open: { fingers: [[0, 0.02]], spread: 1, thumb: [-0.6, 0] },
  relaxed: { fingers: [[0.18, 0.2], [0.23, 0.26], [0.29, 0.31], [0.34, 0.36]], spread: 0.25, thumb: [0.08, 0.15] },
  flat: { fingers: [[0, 0]], spread: 0, thumb: [0, 0] },
  fist: { fingers: [[1, 1]], spread: 0, thumb: [0.5, 0.6] },
  hook: { fingers: [[0.05, 1]], spread: 0, thumb: [0, 0.1] },
  block: { fingers: [[0.06, 0.1]], spread: 0, thumb: [0.14, 0.5] },
  guard: { fingers: [[0.5, 0.56], [0.54, 0.6], [0.58, 0.64], [0.62, 0.68]], spread: 0, thumb: [0.2, 0.3] },
  point: { fingers: [[0, 0], [1, 1], [1, 1], [1, 1]], spread: 0, thumb: [0.6, 0.6] },
  pistol: { fingers: [[0.16, 0.1], [0.86, 0.88], [0.88, 0.9], [0.9, 0.92]], spread: 0, thumb: [-0.1, 0.05] },
  trigger: { fingers: [[0.36, 0.62], [0.86, 0.88], [0.88, 0.9], [0.9, 0.92]], spread: 0, thumb: [0.02, 0.1] },
  pinch: { fingers: [[0.5, 0.42], [0.4, 0.36], [0.36, 0.3], [0.34, 0.26]], spread: 0.2, thumb: [0.4, 0.3] },
  tripod: { fingers: [[0.52, 0.44], [0.56, 0.46], [0.66, 0.7], [0.7, 0.74]], spread: 0, thumb: [0.5, 0.3] },
  key: { fingers: [[0.5, 0.72], [0.62, 0.78], [0.7, 0.82], [0.74, 0.86]], spread: 0, thumb: [0.2, 0.1] },
  cylinder: { fingers: [[0.44, 0.5]], spread: 0, thumb: [0.5, 0.35] },
  ball: { fingers: [[0.3, 0.38]], spread: 0.7, thumb: [0.5, 0.25] },
  claw: { fingers: [[-0.15, 0.62]], spread: 0.8, thumb: [0.3, 0.8] },
  thumbUp: { fingers: [[1, 1]], spread: 0, thumb: [-1, 0] },
  peace: { fingers: [[0, 0], [0, 0], [1, 1], [1, 1]], spread: 0.6, thumb: [0.8, 0.6] },
};

const nth = (L, i, n) => { if (L.length === 1) return L[0]; const x = n < 2 ? 0 : (i * (L.length - 1)) / (n - 1); if (n >= L.length) return L[Math.min(i, L.length - 1)]; return L[Math.round(x)]; };

let BEND = new Float64Array(4);
const bendFor = (n) => (BEND.length < n ? (BEND = new Float64Array(n)) : BEND);
function bendsTo(c, a, b, out) {
  const f = c.fist, n = f.length;
  for (let j = 0; j < n; j++) out[j] = j === 0 ? (a < 0 ? a * BACK : a * f[0]) : j === 1 ? b * f[1] : handEnd(a, b, f[1], f[j]);
  return out;
}
export function bendsOf(c, [a, b]) { return bendsTo(c, a, b, new Array(c.fist.length)); }

export function posed(H, pose, met = null) {
  const n = H.fingers.length, P = typeof pose === "string" ? POSES[pose] ?? POSES.relaxed : pose, fingers = H.fingers.map((c, i) => {
    const num = nth(P.fingers, i, n), to = bendsOf(c, num), s = handAside(num[0], mix(c.beside, c.fan, P.spread ?? 0), c.shut);
    
    let a = to;
    if (c.l.length > 1 && !H.round) { const b = bendFor(c.l.length); b[0] = to[0]; b.fill(0, 1, c.l.length); a = closes(H, c, b, to, s, ownMet(H, c)); }
    return { a, s, num, ...laid(H, c, a, s) };
  });
  const thumb = H.thumb ? thumbed(H, fingers, P.thumb ?? [0, 0.1]) : null;
  return { fingers, thumb };
}

const BEFORE = 2, STOPS = [0, 0.2, 0.4, 0.6, 0.8, 1];
const ahead = (H, k) => { const T = H.thumb; let l = 0; for (let i = 0; i < T.l.length; i++) l += T.l[i]; return add(T.p[0], mul(norm(add(add(mul(H.f, k[0]), mul(H.t, k[1])), mul(H.n, k[2]))), l * k[3])); };
function placeOf(H, F, o) {
  const T = H.thumb, R = T.r.at(-1), n = F.length;
  
  if (o === BEFORE) return { p: ahead(H, [0.45, 0.3, 0.84, 0.98]), face: norm(sub(mul(H.t, 0.8), mul(H.f, 0.6))), loose: true };
  const ease = { p: ahead(H, [0.86, 0.4, 0.3, 0.97]), face: null };
  if (o <= 0 || n === 0) { const out = ahead(H, [0.3, 0.95, 0.12, 0.99]), k = clamp(-o); return { p: blend(ease.p, out, k), face: null, loose: true }; }
  const side = (i) => { const c = H.fingers[i], L = F[i], j = Math.min(1, c.l.length - 1), d = qrot(L.q[j], norm(across(H.t, norm(sub(c.p[j + 1], c.p[j]))))), m = blend(L.p[j], L.p[j + 1], 0.5); return { p: add(m, mul(d, c.r[j] + R)), face: d }; };
  const tip = (i) => {
    const c = H.fingers[i], L = F[i], e = c.l.length - 1, m = Math.min(1, e), w = norm(sub(c.p[e + 1], c.p[e])), pad = qrot(L.q[e], norm(across(H.n, w))), A = { p: add(blend(L.p[e], L.p[e + 1], 0.62), mul(pad, c.r[e] + R)), face: pad };
    const wm = norm(sub(c.p[m + 1], c.p[m])), back = qrot(L.q[m], norm(across(mul(H.n, -1), wm))), B = { p: add(blend(L.p[m], L.p[m + 1], 0.8), mul(back, c.r[m] + R)), face: back }, k = smooth(0.55, 0.85, Math.min(L.num[0], L.num[1]));
    return { p: blend(A.p, B.p, k), face: norm(blend(A.face, B.face, k)), over: k };
  };
  const last = n - 1, stopAt = (idx) => (idx === 0 ? ease : idx === 1 ? side(0) : idx === 5 ? { p: add(H.fingers[last].p[0], mul(H.n, H.palmR + R)), face: H.n } : tip(Math.min(idx - 2, last)));
  let i = 0; while (i < 4 && o > STOPS[i + 1]) i++;
  const A = stopAt(i), B = stopAt(i + 1), k = clamp((o - STOPS[i]) / (STOPS[i + 1] - STOPS[i])), fa = A.face ?? B.face;
  return { p: blend(A.p, B.p, k), face: norm(blend(fa, B.face, k)), over: mix(A.over ?? 0, B.over ?? 0, k) };
}



let TP = new Float64Array(15), TQ = new Float64Array(16), RX = new Float64Array(8);
function thumbLays(T, X) {
  const k = T.l.length;
  if (TP.length < 3 * (k + 1)) TP = new Float64Array(3 * (k + 1));
  if (TQ.length < 4 * k) TQ = new Float64Array(4 * k);
  const l = Math.sqrt(X[0] * X[0] + X[1] * X[1] + X[2] * X[2]), g = l < 1e-9 ? 0 : Math.sin(l / 2) / l;
  strung(T, X, 1, X[0] * g, X[1] * g, X[2] * g, l < 1e-9 ? 1 : Math.cos(l / 2), TP, TQ);
}
export function thumbLaid(H, v, a) {
  const k = H.thumb.l.length, m = Math.max(a.length, k - 1);
  if (RX.length < 3 + m) RX = new Float64Array(3 + m);
  RX[0] = v[0]; RX[1] = v[1]; RX[2] = v[2];
  for (let i = 0; i < m; i++) RX[3 + i] = i < a.length ? a[i] : 0;
  thumbLays(H.thumb, RX);
  return { ...lists(k, TP, TQ), v, a };
}

const CAP = 12, BOUND = [1.0, 1.4];
let X0 = new Float64Array(5), X1 = new Float64Array(5), BEST = new Float64Array(5), CURL = new Float64Array(4), NORMAL = new Float64Array(25), GRADE = new Float64Array(5);
let CAPS = new Float64Array(0), R0 = CAPS, R1 = CAPS, J = CAPS, ROWS = new Int32Array(0);
export function thumbed(H, F, [o, c]) {
  const T = H.thumb, k = T.l.length, goal = placeOf(H, F, o), L = H.long, u0 = T.w[0], e = k - 1, padRest = norm(cross(T.hinge[e], T.w[e])), m = Math.max(0, k - 1), lies = norm(sub(mul(H.f, 0.35), H.t)), M = palms(H), N = 3 + m, from = Math.max(0, k - 2);
  if (X0.length < N) { X0 = new Float64Array(N); X1 = new Float64Array(N); BEST = new Float64Array(N); GRADE = new Float64Array(N); NORMAL = new Float64Array(N * N); }
  if (CURL.length < m) CURL = new Float64Array(m);
  for (let i = 0; i < m; i++) CURL[i] = (i === 0 ? 0.75 : 0.95) * c;
  let caps = M.length / 7, at = 0; for (let i = 0; i < H.fingers.length; i++) caps += H.fingers[i].l.length;
  const rows = 14 + 2 * m + (k - from) * caps;
  if (CAPS.length < CAP * caps) CAPS = new Float64Array(CAP * caps);
  if (R0.length < rows) { R0 = new Float64Array(rows); R1 = new Float64Array(rows); ROWS = new Int32Array(rows); }
  if (J.length < N * rows) J = new Float64Array(N * rows);
  const lines = (a, b, r, palm) => { let l = 0; for (let n = 0; n < 3; n++) { CAPS[at + n] = a[n]; CAPS[at + 3 + n] = b[n]; CAPS[at + 8 + n] = (a[n] + b[n]) / 2; l += (a[n] - b[n]) * (a[n] - b[n]); } CAPS[at + 6] = r; CAPS[at + 7] = palm; CAPS[at + 11] = Math.sqrt(l) / 2; at += CAP; };
  for (let i = 0; i < F.length; i++) { const f = F[i], C = H.fingers[i]; for (let j = 0; j < C.l.length; j++) lines(f.p[j], f.p[j + 1], C.r[j], 0); }
  for (let i = 0; i < H.palm.length; i++) { const p = H.palm[i]; lines(p[0], p[1], p[2], 1); }
  
  const cost = (X, out) => {
    thumbLays(T, X); let n = 0; const p = 3 * e, q = 4 * e, tx = TP[p + 3], ty = TP[p + 4], tz = TP[p + 5], by = goal.loose ? 1 : 0.62, w = 60 / L, G = goal.p, x = X[0], y = X[1], z = X[2];
    out[n++] = w * (TP[p] + (tx - TP[p]) * by - G[0]); out[n++] = w * (TP[p + 1] + (ty - TP[p + 1]) * by - G[1]); out[n++] = w * (TP[p + 2] + (tz - TP[p + 2]) * by - G[2]);
    if (goal.face) { const face = goal.face, a = TQ[q], b = TQ[q + 1], d = TQ[q + 2], g = TQ[q + 3], vx = padRest[0], vy = padRest[1], vz = padRest[2], dx = b * vz - d * vy + g * vx, dy = d * vx - a * vz + g * vy, dz = a * vy - b * vx + g * vz; out[n++] = 0.7 * (vx + 2 * (b * dz - d * dy) + face[0]); out[n++] = 0.7 * (vy + 2 * (d * dx - a * dz) + face[1]); out[n++] = 0.7 * (vz + 2 * (a * dy - b * dx) + face[2]); }
    
    if (goal.over > 0) { const ax = tx - TP[p], ay = ty - TP[p + 1], az = tz - TP[p + 2], l = Math.sqrt(ax * ax + ay * ay + az * az), is = l > 1e-9, g = 0.4 * goal.over; out[n++] = g * ((is ? ax / l : 0) - lies[0]); out[n++] = g * ((is ? ay / l : 1) - lies[1]); out[n++] = g * ((is ? az / l : 0) - lies[2]); }
    const tw = x * u0[0] + y * u0[1] + z * u0[2], vl = Math.sqrt(x * x + y * y + z * z); out[n++] = vl > 0.9 ? 25 * (vl - 0.9) : 0; out[n++] = 0.9 * tw; out[n++] = 0.35 * (x - tw * u0[0]); out[n++] = 0.35 * (y - tw * u0[1]); out[n++] = 0.35 * (z - tw * u0[2]);
    for (let i = 0; i < m; i++) { const a = X[3 + i], hi = i === 0 ? BOUND[0] : BOUND[1]; out[n++] = 0.9 * (a - CURL[i]); out[n++] = a < -0.25 ? 12 * (a + 0.25) : a > hi ? 12 * (a - hi) : 0; }
    
    for (let j = from; j < k; j++) {
      const s = 3 * j, r = 0.95 * T.r[j], half = T.l[j] / 2, mx = (TP[s] + TP[s + 3]) / 2, my = (TP[s + 1] + TP[s + 4]) / 2, mz = (TP[s + 2] + TP[s + 5]) / 2;
      for (let i = 0; i < at; i += CAP) {
        const dx = mx - CAPS[i + 8], dy = my - CAPS[i + 9], dz = mz - CAPS[i + 10], near = 0.95 * CAPS[i + 6] + r, reach = half + CAPS[i + 11] + near; let is = 0;
        if (dx * dx + dy * dy + dz * dz < reach * reach && (j === k - 1 || CAPS[i + 7] === 0)) { apart(TP, s, CAPS, i); if (NEAR[0] < near) is = (400 * (NEAR[0] - near)) / L; }
        out[n++] = is;
      }
    }
    return n;
  };
  
  const ahead1 = goal.loose ? null : mul(norm(cross(u0, H.n), H.t), 0.7), ns = goal.loose ? 1 : 2;
  BEST[0] = BEST[1] = BEST[2] = 0; for (let i = 0; i < m; i++) BEST[3 + i] = CURL[i];
  let least = Infinity;
  for (let st = 0; st < ns; st++) {
    if (st === 0) { X0[0] = X0[1] = X0[2] = 0; } else { X0[0] = ahead1[0]; X0[1] = ahead1[1]; X0[2] = ahead1[2]; }
    for (let i = 0; i < m; i++) X0[3 + i] = CURL[i];
    let is = R0, next = R1; const n = cost(X0, is); let E = 0, lam = 0.05, rows = 0; for (let t = 0; t < n; t++) E += is[t] * is[t];
    for (let it = 0, went = true; it < 40; it++) {
      
      if (went) { rows = 0; for (let i = 0; i < N; i++) { const x = X0[i]; X0[i] = x + 1e-4; cost(X0, next); X0[i] = x; for (let t = 0, r = i * n; t < n; t++) J[r + t] = (next[t] - is[t]) / 1e-4; } for (let t = 0; t < n; t++) { let says = is[t] !== 0; for (let i = 0; i < N && !says; i++) says = J[i * n + t] !== 0; if (says) ROWS[rows++] = t; } }
      for (let i = 0; i < N; i++) { const a = i * n; for (let j = i; j < N; j++) { const b = j * n; let s = 0; for (let y = 0; y < rows; y++) { const t = ROWS[y]; s += J[a + t] * J[b + t]; } NORMAL[i * N + j] = NORMAL[j * N + i] = s + (i === j ? lam : 0); } let s = 0; for (let y = 0; y < rows; y++) { const t = ROWS[y]; s += J[a + t] * is[t]; } GRADE[i] = -s; }
      for (let i = 0; i < N; i++) {
        let b = i; for (let y = i + 1; y < N; y++) if (Math.abs(NORMAL[y * N + i]) > Math.abs(NORMAL[b * N + i])) b = y;
        if (b !== i) { for (let z = 0; z < N; z++) { const is = NORMAL[i * N + z]; NORMAL[i * N + z] = NORMAL[b * N + z]; NORMAL[b * N + z] = is; } const is = GRADE[i]; GRADE[i] = GRADE[b]; GRADE[b] = is; }
        for (let y = i + 1; y < N; y++) { const f = NORMAL[y * N + i] / NORMAL[i * N + i]; for (let z = i; z < N; z++) NORMAL[y * N + z] -= f * NORMAL[i * N + z]; GRADE[y] -= f * GRADE[i]; }
      }
      for (let i = N - 1; i >= 0; i--) { for (let z = i + 1; z < N; z++) GRADE[i] -= NORMAL[i * N + z] * GRADE[z]; GRADE[i] /= NORMAL[i * N + i]; }
      for (let i = 0; i < N; i++) X1[i] = X0[i] + clamp(GRADE[i], -0.5, 0.5);
      cost(X1, next); let s = 0; for (let t = 0; t < n; t++) s += next[t] * next[t];
      if ((went = s < E)) { const done = E - s < 1e-7; for (let i = 0; i < N; i++) X0[i] = X1[i]; const was = is; is = next; next = was; E = s; lam = Math.max(1e-3, lam / 2); if (done) break; } else { lam *= 4; if (lam > 1e4) break; }
    }
    if (E < least) { least = E; for (let i = 0; i < N; i++) BEST[i] = X0[i]; }
  }
  const v = [BEST[0], BEST[1], BEST[2]], a = new Array(m); for (let i = 0; i < m; i++) a[i] = BEST[3 + i];
  thumbLays(T, BEST);
  return { ...lists(k, TP, TQ), v, a, goal };
}

export const keysOf = (H) => (H.keys ??= [POSES.open, POSES.relaxed, { ...POSES.relaxed, thumb: [BEFORE, 0] }, POSES.fist].map((P) => { const { v, a } = posed(H, P).thumb; return [v, a]; }));
const TA = [0, 0, 0], TB = [0, 0, 0], TSEG = new Float64Array(6);
let CLOSED = new Float64Array(0);
function roadLays(H, x) {
  const K = keysOf(H), w = handRoad(x), w0 = w[0], w1 = w[1], w2 = w[2], w3 = w[3];
  const v0 = K[0][0], v1 = K[1][0], v2 = K[2][0], v3 = K[3][0];
  const a0 = K[0][1], a1 = K[1][1], a2 = K[2][1], a3 = K[3][1], m = a0.length, k = H.thumb.l.length, need = Math.max(m, k - 1);
  if (RX.length < 3 + need) RX = new Float64Array(3 + need);
  RX[0] = w0 * v0[0] + w1 * v1[0] + w2 * v2[0] + w3 * v3[0];
  RX[1] = w0 * v0[1] + w1 * v1[1] + w2 * v2[1] + w3 * v3[1];
  RX[2] = w0 * v0[2] + w1 * v1[2] + w2 * v2[2] + w3 * v3[2];
  for (let i = 0; i < need; i++) RX[3 + i] = i < m ? w0 * a0[i] + w1 * a1[i] + w2 * a2[i] + w3 * a3[i] : 0;
  thumbLays(H.thumb, RX);
  return m;
}
export function roadAt(H, x) {
  const m = roadLays(H, x), v = [RX[0], RX[1], RX[2]], a = new Array(m);
  for (let i = 0; i < m; i++) a[i] = RX[3 + i];
  return { ...lists(H.thumb.l.length, TP, TQ), v, a };
}

export function held(H, off) {
  const fingers = H.fingers.map((c) => { const own = H.round ? () => Infinity : ownMet(H, c), bend = bendFor(c.fist.length), num = wraps(H, c, c.shut, (a, b) => bendsTo(c, a, b, bend), off, (p, q, r, j, l) => Math.min(own(p, q, r, j, l), off(p, q, r))), a = bendsOf(c, num); return { a, s: c.shut, num, ...laid(H, c, a, c.shut) }; });
  if (!H.thumb) return { fingers, thumb: null };
  
  
  const n = H.thumb.l.length, tr = H.thumb.r;
  let cn = 0; for (let i = 0; i < fingers.length; i++) cn += H.fingers[i].r.length * 7;
  if (CLOSED.length < cn) CLOSED = new Float64Array(cn);
  for (let i = 0, o = 0; i < fingers.length; i++) {
    const p = fingers[i].p, rs = H.fingers[i].r;
    for (let k = 0; k < rs.length; k++, o += 7) {
      const p0 = p[k], p1 = p[k + 1];
      CLOSED[o] = p0[0]; CLOSED[o + 1] = p0[1]; CLOSED[o + 2] = p0[2];
      CLOSED[o + 3] = p1[0]; CLOSED[o + 4] = p1[1]; CLOSED[o + 5] = p1[2];
      CLOSED[o + 6] = rs[k];
    }
  }
  let x = HAND_WIDE, least = Infinity;
  for (let y = HAND_EASE; y <= 1.001; y += 0.02) {
    roadLays(H, y); let d = Infinity, sum = 0;
    for (let j = Math.max(0, n - 2); j < n; j++) {
      const o = 3 * j, k = j === n - 1 ? 0 : 0.4, r = tr[j];
      const p0x = TP[o], p0y = TP[o + 1], p0z = TP[o + 2], p1x = TP[o + 3], p1y = TP[o + 4], p1z = TP[o + 5];
      TA[0] = TSEG[0] = p0x + (p1x - p0x) * k; TA[1] = TSEG[1] = p0y + (p1y - p0y) * k; TA[2] = TSEG[2] = p0z + (p1z - p0z) * k;
      TB[0] = TSEG[3] = p1x; TB[1] = TSEG[4] = p1y; TB[2] = TSEG[5] = p1z;
      const is = off(TA, TB, r); d = Math.min(d, is); sum += Math.max(is, 0);
      for (let i = 0; i < cn; i += 7) { apart(TSEG, 0, CLOSED, i); d = Math.min(d, NEAR[0] - 0.95 * (CLOSED[i + 6] + r)); }
    }
    if (d < 0) sum = H.long * 9 - d; if (sum < least) { least = sum; x = y; }
  }
  x = clamp(x); return { fingers, thumb: roadAt(H, x), x };
}

;$run.rule=2;$module("hands/poses.js",$m,{});
