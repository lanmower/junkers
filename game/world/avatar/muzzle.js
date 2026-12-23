import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./muzzle.js";$run.rule=3;

"no things";
import { SPECIES as A } from "./species.js";
import { mix, smooth } from "./forms.js";
import { dot } from "../lib/vectors.mjs";
const mixed = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], less = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], long = (a) => Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1e-9, unit = (a) => { const l = long(a); return [a[0] / l, a[1] / l, a[2] / l]; };
const point = (q, i) => [q[i * 3], q[i * 3 + 1], q[i * 3 + 2]];

function face(put, out, c0, c1, c2) {
  const p0 = c0.p, p1 = c1.p, p2 = c2.p, ax = p1[0] - p0[0], ay = p1[1] - p0[1], az = p1[2] - p0[2], bx = p2[0] - p0[0], by = p2[1] - p0[1], bz = p2[2] - p0[2];
  if ((ay * bz - az * by) * out[0] + (az * bx - ax * bz) * out[1] + (ax * by - ay * bx) * out[2] < 0) { put(c0); put(c2); put(c1); } else { put(c0); put(c1); put(c2); }
}

const TEARS = (fang) => ({ front: [2, 0.46 * fang], corner: fang, side: [3, 0.56 * fang], low: { front: [2, 0.38 * fang], corner: 0.8 * fang, side: [3, 0.46 * fang] } }), GNAWS = { front: [1, 8], side: [0, 0], to: [0.21, 0.21], blunt: 1, low: { front: [1, 4.5] } }, GRAZES = { front: [4, 5.4], side: [3, 4.4], to: [0.84, 0.48], blunt: 1, low: { front: [4, 4.4], side: [3, 3.6] } };
const KINDS = { [A.fox]: TEARS(8), [A.wolf]: TEARS(10.4), [A.dog]: TEARS(9.4), [A["big cat by name"]]: TEARS(11), [A["cat by name"]]: TEARS(5.2), [A["red panda by name"]]: TEARS(6.4), [A["hyena by name"]]: TEARS(9.8), [A["otter by name"]]: TEARS(7), [A["raccoon by name"]]: TEARS(6.4), [A["rabbit by name"]]: GNAWS, [A["squirrel by name"]]: GNAWS, [A["deer by name"]]: { ...GRAZES, front: [0, 0], side: [0, 0] }, [A["equine by name"]]: GRAZES, [A["elephant by name"]]: { front: [0, 0], side: [0, 0] }, [A["lizard by name"]]: TEARS(6), [A["rhino by name"]]: { ...GRAZES, front: [0, 0] }, [A["hippo by name"]]: { ...GRAZES, low: { front: [2, 6], corner: 15, side: [3, 3] } },  bear: TEARS(11.4), dragon: { ...TEARS(13), low: { ...TEARS(13).low, side: [2, 6], to: [0.46, 0.22] } }, bare: { front: [0, 0], side: [0, 0] } };

const SEEN = { fangs: ["corner"], "sharp teeth": ["corner", "side"], teeth: ["front"], "buck teeth": ["front"] };

export function lipsOf(q, is) { const from = is.indexOf(8), roof = (k, j) => point(q, from + 5 * k + j); return lined((k, s) => roof(k, s > 0 ? 0 : 4), roof); }

export function lined(of, roof) {
  const N = 14, back = of(N, 1)[2], mid = (of(N, 1)[0] + of(N, -1)[0]) / 2, line = {};
  for (const s of [1, -1]) { const P = [], I = [], arc = [0]; for (let k = 0; k <= N; k++) { P.push(of(k, s)); if (k) arc.push(arc[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][2] - P[k - 1][2])); } for (let k = 0; k <= N; k++) { const a = k ? P[k - 1] : of(1, -s), b = P[Math.min(N, k + 1)], t = unit([b[0] - a[0], 0, b[2] - a[2]]), n = [t[2], 0, -t[0]]; I.push(dot(n, [mid - P[k][0], 0, back - 0.03 - P[k][2]]) < 0 ? n.map((v) => -v) : n); } line[s] = { P, I, arc }; }
  return { N, roof, line, whole: (line[1].arc[N] + line[-1].arc[N]) / 2, at(a, s) { const { P, I, arc } = line[s]; let k = 0; while (k < N - 1 && arc[k + 1] < a) k++; const t = Math.min(1, Math.max(0, (a - arc[k]) / Math.max(1e-6, arc[k + 1] - arc[k]))), n = unit(mixed(I[k], I[k + 1], t)); return { p: mixed(P[k], P[k + 1], t), n, t: [n[2] * s, 0, -n[0] * s], k: k + t }; } };
}

const TURN = 0.4, rolled = (p, a, hy, hz) => { const y = p[1] - hy, z = p[2] - hz, c = Math.cos(a), s = Math.sin(a); return [p[0], hy + y * c - z * s, hz + y * s + z * c]; };
export function opened(q, M, [cz, , hz, hy], open, L) {
  const { is, jaw, n } = M, w = new Float32Array(n), { P } = L.line[1]; if (!is.some((v, i) => v === 0 && jaw[i] > 20)) return w; let low = 9; const lows = P.map((p) => (low = Math.min(low, p[1])));
  for (let i = 0; i < n; i++) {
    w[i] = Math.min(1, jaw[i] / 178); const o = i * 3, z = q[o + 2]; if (w[i] < 1 && (is[i] === 0 || is[i] === 5) && z > cz - 0.03) { let k = 0; while (k < L.N && P[k + 1][2] > z) k++; const a = P[k], b = P[Math.min(L.N, k + 1)], t = Math.min(1, Math.max(0, (a[2] - z) / Math.max(1e-6, a[2] - b[2]))), under = lows[Math.min(L.N, k + 1)] - q[o + 1]; if (under > 0.003) w[i] = Math.max(w[i], smooth(0.003, 0.01, under) * smooth(cz - 0.03, cz - 0.005, z) * (1 - smooth(0.024, 0.075, under)) * (1 - smooth(0.006, 0.026, Math.abs(q[o]) - Math.abs(mix(a[0], b[0], t))))); }
    if (open && w[i]) { const p = rolled(point(q, i), TURN * open * w[i], hy, hz); q[o + 1] = p[1]; q[o + 2] = p[2]; }
  }
  return w;
}

const EDGES = new WeakMap();
function edgesOf({ is, pos }, F) {
  let E = EDGES.get(F); if (E) return E;
  const n = is.length, ids = new Int32Array(n).fill(-1), pmap = new Map();
  let nextId = 0;
  for (let i = 0, o = 0; i < n; i++, o += 3) {
    if (is[i] !== 0) continue;
    const pk = ((pos[o] + 32768) * 65536 + (pos[o + 1] + 32768)) * 65536 + (pos[o + 2] + 32768);
    let id = pmap.get(pk); if (id === undefined) pmap.set(pk, (id = nextId++));
    ids[i] = id;
  }
  const by = new Map();
  for (let f = 0, L = F.length; f < L; f += 3) {
    const f0 = F[f], f1 = F[f + 1], f2 = F[f + 2];
    if (is[f0] !== 0 || is[f1] !== 0 || is[f2] !== 0) continue;
    const p0 = ids[f0], p1 = ids[f1], p2 = ids[f2];
    let e = p0 < p1 ? p0 * 65536 + p1 : p1 * 65536 + p0; by.set(e, by.has(e) ? 0 : [f0, f1]);
    e = p1 < p2 ? p1 * 65536 + p2 : p2 * 65536 + p1; by.set(e, by.has(e) ? 0 : [f1, f2]);
    e = p2 < p0 ? p2 * 65536 + p0 : p0 * 65536 + p2; by.set(e, by.has(e) ? 0 : [f2, f0]);
  }
  E = []; for (const v of by.values()) if (v) E.push(v);
  EDGES.set(F, E); return E;
}

function sewn(edges, rim, [least, most], put, round) {
  const n = rim.length, had = new Map(), least2 = least * least, most2 = most * most;
  const rx = new Float64Array(n), ry = new Float64Array(n), rz = new Float64Array(n);
  for (let i = 0; i < n; i++) { const p = rim[i].p; rx[i] = p[0]; ry[i] = p[1]; rz[i] = p[2]; }
  for (let ei = 0; ei < edges.length; ei++) {
    const a = edges[ei][0], b = edges[ei][1], ap = a.p, bp = b.p, mx = (ap[0] + bp[0]) * 0.5, my = (ap[1] + bp[1]) * 0.5, mz = (ap[2] + bp[2]) * 0.5;
    let k = 0, best2 = (rx[0] - mx) * (rx[0] - mx) + (ry[0] - my) * (ry[0] - my) + (rz[0] - mz) * (rz[0] - mz);
    for (let i = 1; i < n; i++) { const dx = rx[i] - mx, dy = ry[i] - my, dz = rz[i] - mz, d2 = dx * dx + dy * dy + dz * dz; if (d2 < best2) { best2 = d2; k = i; } }
    if (best2 < least2 || best2 > most2) continue;
    put(a, b, rim[k]);
    for (let ci = 0; ci < 2; ci++) {
      const c = ci === 0 ? a : b, cp = c.p;
      const key = ((Math.round(cp[0] * 1e5) + 65536) * 131072 + (Math.round(cp[1] * 1e5) + 65536)) * 131072 + (Math.round(cp[2] * 1e5) + 65536);
      const was = had.get(key);
      if (was === undefined) { had.set(key, k); continue; }
      let d = round ? (k - was + n) % n : Math.abs(k - was), from = round || k > was ? was : k;
      if (round && d > n / 2) { d = n - d; from = k; }
      for (let i = 0; i < d; i++) put(c, rim[(from + i) % n], rim[(from + i + 1) % n]);
    }
  }
}

export function movesOf(q, M, hung, open, L, far) {
  const { is, n } = M, [cz, cy, hz, hy] = hung, q0 = open ? q.slice() : q, w = opened(q, M, hung, open, L), rolls = (p, w, by) => rolled(p, TURN * w * by, hy, hz), way = new Float32Array(n * 3), goes = new Float32Array(n * 2);
  const P1 = L.line[1].P, arc1 = L.line[1].arc, Pm1 = L.line[-1].P, arcm1 = L.line[-1].arc, invWhole = 1 / L.whole, LN = L.N;
  const upAt = (px, py, pz, jaws, out, o) => {
    const dy0 = py - cy, dz0 = pz - cz, off = Math.sqrt(dy0 * dy0 + dz0 * dz0);
    out[o] = 1 - smooth(0.004, 0.032, off); out[o + 1] = 0;
    if (jaws || pz < cz) return;
    const P = px < 0 ? Pm1 : P1, arc = px < 0 ? arcm1 : arc1;
    let k = 0, best2 = 81;
    for (let j = 0; j <= LN; j++) { const dx = px - P[j][0], dz = pz - P[j][2], d2 = dx * dx + dz * dz; if (d2 < best2) { best2 = d2; k = j; } }
    const over = py - P[k][1];
    if (best2 < 0.0004 && over > -0.004) out[o + 1] = (1 - smooth(0.002, 0.02, over)) * smooth(0, 0.15, arc[k] * invWhole) * (1 - smooth(0.6, 0.95, arc[k] * invWhole));
  };
  const up = (p, jaws) => { const at = [0, 0]; upAt(p[0], p[1], p[2], jaws, at, 0); return at; };
  let tip2 = 0.0001;
  for (let i = 0, o = 0; i < n; i++, o += 3) if (w[i]) { const dy = q[o + 1] - hy, dz = q[o + 2] - hz, d2 = dy * dy + dz * dz; if (d2 > tip2) tip2 = d2; }
  const most = Math.min(1, far / (TURN * Math.sqrt(tip2)));
  for (let i = 0, o = 0; i < n; i++, o += 3) if (is[i] < 8) {
    const px = q[o], py = q[o + 1], pz = q[o + 2], wi = w[i];
    if (wi) { const a = TURN * wi * most, y = py - hy, z = pz - hz, c = Math.cos(a), s = Math.sin(a); way[o] = 0; way[o + 1] = hy + y * c - z * s - py; way[o + 2] = hz + y * s + z * c - pz; }
    upAt(px, py, pz, wi > 0, goes, i * 2);
  }
  
  const jaw = M.jaw, upHide = [], lowHide = [];
  for (let i = 0; i < n; i++) if (is[i] === 0) (jaw[i] > 20 ? lowHide : upHide).push(i);
  const near = (low, p) => { const list = low ? lowHide : upHide, px = p[0], py = p[1], pz = p[2]; let best2 = 81, at = -1; for (let j = 0, L = list.length; j < L; j++) { const i = list[j], o = i * 3, dx = q0[o] - px, dy = q0[o + 1] - py, dz = q0[o + 2] - pz, d2 = dx * dx + dy * dy + dz * dz; if (d2 < best2) { best2 = d2; at = i; } } return at < 0 ? { p, w: 0 } : { p: point(q0, at), w: w[at], k: at }; };
  const chin = new Map(), F = M.faces[0], cell = (v) => Math.floor(v / 0.008), under = (p) => { let y = -9; for (const [a, b, c] of chin.get(cell(p[0]) * 4096 + cell(p[2])) ?? []) { const x = p[0] - q0[a], z = p[2] - q0[a + 2], bx = q0[b] - q0[a], bz = q0[b + 2] - q0[a + 2], cx = q0[c] - q0[a], cz = q0[c + 2] - q0[a + 2], d = bx * cz - cx * bz, u = (x * cz - cx * z) / d, v = (bx * z - x * bz) / d; if (u > -1e-4 && v > -1e-4 && u + v < 1.0001) { const at = q0[a + 1] + u * (q0[b + 1] - q0[a + 1]) + v * (q0[c + 1] - q0[a + 1]); if (at < p[1] && at > y) y = at; } } return y; }, edge = [0, 1].map((low) => ({ [1]: L.line[1].P.map((p) => near(low, p)), [-1]: L.line[-1].P.map((p) => near(low, p)) })); let most9 = 1; const hung9 = edge[1][1].map((e) => (most9 = Math.min(most9, e.w)));
   for (let f = 0; f < F.length; f += 3) { const i0 = F[f], i1 = F[f + 1], i2 = F[f + 2]; if (is[i0] || is[i1] || is[i2] || jaw[i0] + jaw[i1] + jaw[i2] < 20 || q0[i0 * 3 + 2] < cz - 0.02) continue; const T = [i0 * 3, i1 * 3, i2 * 3], [a, b, c] = T, x = q0[a], x1 = q0[b], x2 = q0[c], z = q0[a + 2], z1 = q0[b + 2], z2 = q0[c + 2], to = cell(Math.max(x, x1, x2)), till = cell(Math.max(z, z1, z2)), from = cell(Math.min(z, z1, z2)); for (let i = cell(Math.min(x, x1, x2)); i <= to; i++) for (let j = from; j <= till; j++) { const k = i * 4096 + j, l = chin.get(k); if (l) l.push(T); else chin.set(k, [T]); } }
  const border = edgesOf(M, M.faces[0]).map((e) => e.map((k) => ({ p: point(q0, k), w: w[k], k, up: jaw[k] <= 20 })));
  return { way, goes, up, rolls, most, laid: open, under, corner: (s) => border.flatMap((e) => { const [a, b] = e.map((c) => long(less(c.p, L.line[s].P[L.N]))), to = (p, q, d, o) => (o > 0.01 ? { ...q, p: mixed(p.p, q.p, (0.01 - d) / (o - d)), w: mix(p.w, q.w, (0.01 - d) / (o - d)) } : q); return a < 0.007 || b < 0.007 ? [[to(e[1], e[0], b, a), to(e[0], e[1], a, b)]] : []; }), hung: (k) => mix(hung9[Math.floor(k)], hung9[Math.min(L.N, Math.floor(k) + 1)], k % 1), cheek: (low, s, k = L.N) => edge[low][s][k], hide: border.filter((e) => e.every((c) => c.up)) };
}


export function mouthOf(put, L, { hung, cheek, hide, under = (p) => p[1] - 1, corner = () => [] }, species, said, lod) {
  const mm = 0.001, { N, line } = L, step = [1, 2, 4, 7][Math.min(3, lod)], K = []; for (let k = 0; k < N; k += step) K.push(k); K.push(N); const lift = (p, n, a, y, z = 0) => [p[0] + n[0] * a * mm, p[1] + y * mm, p[2] + n[2] * a * mm - z], at = (k, s, ...row) => lift(line[s].P[k], line[s].I[k], ...row), strip = (A, B, out) => { for (let j = 0; j + 1 < A.length; j++) { face(put, out, A[j], A[j + 1], B[j + 1]); face(put, out, A[j], B[j + 1], B[j]); } };
  
  const [left9, right9] = [1, -1].map((s) => { const room = (k, a, z) => { const p = at(k, s, a, -0.8, z), y = under(p); return y > -9 ? (p[1] - y) / mm : 0; }, row = (k, a, z) => [a, -Math.min(4, Math.max(0, room(k, a, z) - 0.2)), z]; let was = null; return K.map((k) => { let r = row(k, [2.6, 4.5, 6.5, 9].reduce((a, b) => (room(k, a) > 2 || room(k, b) <= room(k, a) ? a : b)), 0); const p = at(k, s, ...r), over = was ? p[2] - was[2] + 0.3 * mm : 0; if (over > 0 && p[1] > was[1]) r = row(k, r[0], over); was = at(k, s, ...r); return r; }); }), low9 = (i, s) => (s > 0 ? left9 : right9)[i];
  const lips = (low, k, s, rows) => rows.map((row, j) => { const c = row.length ? null : cheek(low, s, k); return { p: c ? c.p : at(k, s, ...row), w: c ? c.w : low ? hung(k) : 0, of: lod < 2 ? c?.k : undefined, lip: 1, n: low && j < 2 ? [0, 1, 0] : line[s].I[k] }; });
  for (const s of [1, -1]) for (let i = 0; i + 1 < K.length; i++) for (const [low, rows] of [[0, [[], [0.8, -0.2]]], [0, [[0.6, 3.5], [1, -2.6]]], [1, [[], [0.3, -0.8]]], [1, null]]) { const [A, B] = [i, i + 1].map((i) => lips(low, K[i], s, rows ?? [[0.3, -0.8], low9(i, s)])), out = line[s].I[K[i]].map((v, k) => v + (low && k === 1 ? 0.6 : 0)); strip(A, B, out); if (rows) strip(...[A, B].map((R) => R.map((c) => ({ ...c, n: c.n.map((v) => -v), deep: c === R[0] ? 0 : 1, k: R[0].of }))), out.map((v) => -v)); }
  
  if (hide && lod < 2) sewn(hide, [...K.map((k) => lips(0, k, -1, [[0.8, -0.2]])[0]).reverse(), ...K.map((k) => lips(0, k, 1, [[0.8, -0.2]])[0])], [4.5 * mm, 10 * mm], (...T) => { const n = T[2].n; for (const s of [1, -1]) face(put, n.map((v) => s * v), ...T.map(({ p, w, k }) => ({ p, w, lip: 1, deep: k === undefined ? 1 : 0, k: s < 0 ? (k ?? T[0].k) : undefined, n: n.map((v) => s * v) }))); });
  const roof = K.map((k) => [0, 1, 2, 3, 4].map((j) => ({ p: j % 4 ? L.roof(k, j) : at(k, j ? -1 : 1, 0.6, 3.5), w: 0, deep: 0.3 + (0.7 * k) / N, n: [0, -1, 0] })));
  const floor = K.map((k, i) => { const a = at(k, 1, ...low9(i, 1)), b = at(k, -1, ...low9(i, -1)); return [0, 1, 2, 3, 4].map((j) => ({ p: ((p) => [p[0], j % 4 ? Math.min(p[1], Math.max(p[1] - 4.5 * mm * Math.sin((Math.PI * j) / 4), under(p) + mm)) : p[1], p[2]])(mixed(a, b, j / 4)), w: hung(k), deep: 0.3 + (0.7 * k) / N, n: [0, 1, 0] })); });
  const throat = roof.at(-1).map((c, j) => { const p = mixed(c.p, floor.at(-1)[j].p, 0.5); return { p: [mix(p[0], (line[1].P[N][0] + line[-1].P[N][0]) / 2, 0.15), p[1], p[2] - 14 * mm], w: hung(N) / 2, deep: 1, n: [0, 0, 1] }; });
  for (let i = 0; i + 1 < K.length; i++) { strip(roof[i], roof[i + 1], [0, -1, 0.2]); strip(floor[i], floor[i + 1], [0, 1, 0.2]); } strip(roof.at(-1), throat, [0, -0.3, 1]); strip(throat, floor.at(-1), [0, 0.3, 1]); strip(floor.at(-2), floor.at(-1), [0, -1, 0]);
  
  for (const s of [1, -1]) {
    const e = s > 0 ? 0 : 4, c = line[s].P[N], hub = { ...throat[e], p: mixed(throat[e].p, throat[2].p, 0.3) }, own = corner(s), all = own.length ? own : [[{ ...cheek(0, s), up: true }, { ...cheek(1, s), up: false }]], far = (up) => all.flat().filter((x) => x.up === up).reduce((a, b) => (a && long(less(a.p, c)) > long(less(b.p, c)) ? a : b), null), u = far(true) ?? all[0][0], l = far(false) ?? all[0][0], out = all.flat().reduce((a, b) => (s * a.p[0] > s * b.p[0] ? a : b));
    for (const T of [...(lod > 1 ? [[u, out], [out, l]] : all).map((x) => [hub, ...x]), [hub, roof.at(-1)[e], u], [hub, l, floor.at(-1)[e]]]) { const a = less(T[1].p, T[0].p), b = less(T[2].p, T[0].p), n = [0, 1, 2].map((k) => a[(k + 1) % 3] * b[(k + 2) % 3] - a[(k + 2) % 3] * b[(k + 1) % 3]); if (long(n) > mm * mm) for (const z of [1, -1]) face(put, n.map((v) => z * v), ...T.map(({ p, w }) => ({ p, w, deep: 0.9, n: unit(n.map((v) => z * v)) }))); }
  }
  if (lod > 2) return;
  
  let tip = 2; while (tip < N - 4 && line[1].P[0][2] - Math.min(line[1].P[tip][2], line[-1].P[tip][2]) < 10 * mm) tip++;
  const T = lod ? 4 : N - 3, W = lod ? 2 : 4, tongue = Array.from({ length: T + 1 }, (_, i) => Array.from({ length: W + 1 }, (_, j) => { const v = i / T, u = (2 * j) / W - 1, k = tip + (N - 1 - tip) * v, a = Math.floor(k), [l, r] = [1, -1].map((s) => mixed(line[s].P[a], line[s].P[Math.min(N, a + 1)], k - a)), c = mixed(l, r, 0.5), half = (Math.abs(l[0] - r[0]) / 2) * (0.6 - 0.22 * v) * Math.sqrt(1 - (1 - Math.min(1, 0.12 + 3 * v)) ** 2); return { p: [c[0] + half * u, c[1] + (-1.4 + (2.4 + 4.5 * Math.sin(Math.PI * Math.min(1, 1.6 * v))) * (1 - u * u) * Math.min(1, 0.3 + 3 * v) - 0.7 * Math.exp(-((4 * u) ** 2))) * mm, c[2]], w: hung(k), deep: Math.min(1, 0.55 * v + (u ? 0.4 * u * u : 0.2)), tongue: 1, n: unit([-1.2 * u, 0.85, 0.5 - 0.5 * v]) }; }));
  for (let i = 0; i < T; i++) strip(tongue[i], tongue[i + 1], [0, 1, 0.1]);
  if (lod > 1) return;
  
  const bow = (() => { let B = Array.from({ length: 2 * N + 1 }, (_, i) => { const k = Math.abs(i - N), [a, b] = [line[1].P[k], line[-1].P[k]]; return [(Math.sign(i - N) * (Math.abs(a[0]) + Math.abs(b[0]))) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; }); for (let n = 0; n < 14; n++) B = B.map((p, i) => (i && i < 2 * N ? p.map((v, k) => (B[i - 1][k] + 2 * v + B[i + 1][k]) / 4) : p)); B = B.slice(N); const arc = [0]; for (let k = 1; k <= N; k++) arc.push(arc[k - 1] + Math.hypot(B[k][0] - B[k - 1][0], B[k][2] - B[k - 1][2])); return { B, arc }; })();
  const teeth = (a, s) => { const { B, arc } = bow; let k = 0; while (k < N - 1 && arc[k + 1] < a) k++; const t = (a - arc[k]) / Math.max(1e-6, arc[k + 1] - arc[k]), p = mixed(B[k], B[k + 1], t), d = unit(mixed(less(B[k + 1], B[Math.max(0, k - 1)]), less(B[Math.min(N, k + 2)], B[k]), t).map((v, e) => (e === 1 ? 0 : v))); return { p: [s * p[0], p[1], p[2]], n: [s * d[2], 0, -d[0]], t: [s * d[0], 0, d[2]], k: k + t }; };
  
  const near = !lod, tooth = (a, s, long_, wide, { down, own, blunt, fang }) => {
    const { p, n, t, k: at9 } = own ? L.at(a * mm, s) : teeth(a * mm, s), w = down > 0 ? 0 : hung(at9), thick = fang ? 0.95 * wide : Math.min(wide, 1.7), inn = (down > 0 ? 4.4 : 3.6) + thick, sides = fang ? 5 : 4, rings = [[-3 / long_, 1, 0.3, 0.3], ...(own ? [[0, 1, 0.6]] : []), ...(fang ? [[0.42, 0.9, 0.9], ...(near ? [[0.82, 0.46, 1]] : []), [1, 0.1, 1]] : [...(near && wide > 2 ? [[0.6, 1, 0.9]] : []), [1, blunt ? 0.82 : 0.6, 1]])].map(([y, r, v, deep_ = 1]) => { const mid = lift(p, n, own ? (y > 0.1 ? -0.4 : y < 0 ? inn : -0.2) : inn + (fang ? 0.12 * long_ * Math.max(0, y) ** 2 : 0), -down * y * long_); return Array.from({ length: sides }, (_, i) => { const b = (2 * Math.PI * (i + 0.5)) / sides, e = [0, 1, 2].map((k) => (t[k] * Math.cos(b) * wide + n[k] * Math.sin(b) * thick * deep_) * r * (sides < 5 ? 1.3 : 1.08) * mm), m = [0, 1, 2].map((k) => (t[k] * Math.cos(b)) / wide + (n[k] * Math.sin(b)) / thick); return { p: mid.map((v, k) => v + e[k]), w, deep: 0, tooth: 1, from: p, v, own, n: unit([m[0], (-down * (v < 1 ? 0.06 : 0.5)) / thick, m[2]]), mid }; }); });
    for (let i = 0; i + 1 < rings.length; i++) for (let j = 0; j < sides; j++) { const k = (j + 1) % sides, A = rings[i], B = rings[i + 1], out = less(mixed(A[j].p, A[k].p, 0.5), A[j].mid); face(put, out, A[j], A[k], B[k]); face(put, out, A[j], B[k], B[j]); }
    if (!fang) { const E = rings.at(-1); for (let j = 1; j + 1 < sides; j++) face(put, [0, -down, 0], E[0], E[j], E[j + 1]); }
  };
  const row = KINDS[species] ?? TEARS(7), whole = bow.arc[N] / mm, shown = said && SEEN[said.kind];
  for (const down of [1, -1]) {
    const R = down > 0 ? row : { ...row, ...row.low }, { blunt, to: [end, fangs] = [0.58, 0.22] } = R, out = (which) => (down > 0 && shown?.includes(which) ? { own: 1, big: 0.9 + 0.35 * said.size } : { big: 1 });
    const [nf, lf] = shown?.includes("front") && !R.front[0] ? [1, 6] : R.front, lc = R.corner ?? (shown?.includes("corner") && down > 0 ? 7 : 0), [ns, ls] = R.side, wf = lc ? 0.033 * whole : 0, mid = fangs * whole - (down > 0 ? 0 : 1.9 * wf), from = mid + wf * 1.05, room = mid - (lc ? wf * 1.05 : 0);
    for (const s of [1, -1]) {
      { const o = out("front"), w = room / (2 * nf); for (let i = 0; i < nf; i++) tooth(w * (2 * i + 1), s, lf * o.big * (1 - 0.06 * i), 0.93 * w, { ...o, down, blunt: 1 }); }
      if (lc) { const o = out("corner"); tooth(mid, s, lc * o.big, wf * Math.sqrt(o.big), { ...o, down, fang: 1 }); }
      { const o = out("side"), w = (end * whole - from) / (2 * ns); for (let i = 0; i < ns; i++) tooth(from + w * (2 * i + 1), s, ls * o.big * (1 - 0.12 * Math.max(0, i - (blunt ? 9 : 0))), 0.93 * w, { ...o, down, blunt, fang: o.own }); }
      
      if (near && nf + ns) { const M = 4, G = Array.from({ length: M + 1 }, (_, i) => { const { p, n, k } = teeth(((1.03 * end * i) / M) * whole * mm, s), w = down > 0 ? 0 : hung(k), at = (a, y, m) => ({ p: lift(p, n, a, down * y), w, deep: 0.35, tongue: 1, from: y < 1 ? p : undefined, n: m }); return [at(down > 0 ? 3.8 : 3, 5, n.map((v) => -v)), at(down > 0 ? 3.8 : 3, -0.1, n.map((v) => -v)), at(down > 0 ? 7.6 : 6.8, -1.1, [0, -down, 0])]; }); for (let i = 0; i < M; i++) strip(G[i], G[i + 1], G[i][0].n.map((v, e) => (e === 1 ? -0.6 * down : v))); }
    }
  }
}


export function lidsOf(put, well, q, M, balls, lod) {
  const { is } = M, from = is.indexOf(6), mm = 0.001, C = 14, step = [1, 2, 4][lod], rows = [[0, 0.12, 0.4, 0.7, 0.93, 1], [0, 0.15, 0.5, 0.9, 1], [0, 1]][lod], R = rows.length - 1;
  const hideEdges = lod < 2 ? edgesOf(M, M.faces[0]).map((e) => [{ p: point(q, e[0]) }, { p: point(q, e[1]) }]) : null;
  for (let e = 0; e < 2; e++) {
    const at = (ring, i) => from + 84 * e + 28 * ring + (i % 28), right = q[at(0, 0) * 3] > (q[at(0, 0) * 3 + 3 * 84 * (e ? -1 : 1)] ?? 0), ball = balls.find((b) => b[0] > (balls[0][0] + balls[1][0]) / 2 === right), c = ball.slice(0, 3), r = ball[3];
    const G = []; for (let i = 0; i <= C; i += step) { const u = less(point(q, at(1, 28 - i)), c), l = less(point(q, at(1, i)), c), [a, b] = [long(u), long(l)], over = r + 0.7 * mm + 2 * r * (1 - Math.cos(0.17 * Math.acos(Math.max(-1, Math.min(1, dot(u, l) / (a * b)))))), to = (t, off) => { const d = unit(mixed(unit(u), unit(l), t)); return d.map((v, k) => c[k] + v * (off ?? mix(a - 1 * mm, Math.max(over, mix(a, b, t) - 1 * mm), smooth(0, 0.12, t)))); }; G.push(rows.map((t, j) => { const open = to(-0.14 * (1 - t), Math.max(r + 0.4 * mm, a - 1.6 * mm)), shut = to(t); return { p: open, way: less(shut, open), n: unit(less(shut, c)), k: at(0, 28 - i), rim: +(j === R), deep: 1 - Math.sin(Math.PI * Math.min(1, t)) }; })); }
    for (let i = 0; i + 1 < G.length; i++) for (let j = 0; j < R; j++) { const [A, B, D, E] = [G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1]], on = (c) => ({ ...c, p: c.p.map((v, k) => v + c.way[k]) }), turned = (...f) => { const s = f.map((c) => Object.assign(on(c), { of: c })); face((c) => put(c.of), A.n, s[0], s[1], s[2]); }; turned(A, B, D); turned(A, D, E); }
    
    const mid = [0, 1, 2].map((k) => { let s = 0; for (let i = 0; i < 28; i++) s += q[at(2, i) * 3 + k] / 28; return s; });
    if (lod < 2) for (let i = 0; i < 28; i += step) { const rows = [i, i + step].map((i) => { const p = point(q, at(2, i)), d = unit(less(p, c)), o = unit([d[0] * 0.8, d[1] * 0.8, d[2] + 0.25]), n = [0, 0, 1]; return [{ p, n }, { p: less(p, d.map((v) => 2.5 * mm * v)), n }, { p: o.map((v, k) => c[k] + v * (r - 1 * mm)), n }]; }), out = less(mid, mixed(rows[0][0].p, rows[1][0].p, 0.5)); for (const k of [0, 1]) { face(well, out, rows[0][k], rows[1][k], rows[1][k + 1]); face(well, out, rows[0][k], rows[1][k + 1], rows[0][k + 1]); } }
    
    if (lod < 2) sewn(hideEdges, Array.from({ length: 28 }, (_, i) => ({ p: point(q, at(0, i)) })), [0, 14 * mm], (t0, t1, t2) => { const p0 = t0.p, p1 = t1.p, p2 = t2.p, ax = p1[0] - p0[0], ay = p1[1] - p0[1], az = p1[2] - p0[2], bx = p2[0] - p0[0], by = p2[1] - p0[1], bz = p2[2] - p0[2], n = [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx]; if (long(n) > mm * mm) { const q0 = { p: p0, n: unit(less(p0, c)) }, q1 = { p: p1, n: unit(less(p1, c)) }, q2 = { p: p2, n: unit(less(p2, c)) }; face(well, n, q0, q1, q2); face(well, [-n[0], -n[1], -n[2]], q0, q1, q2); } }, true);
  }
}

;$run.rule=2;$module("avatar/muzzle.js",$m,{});
