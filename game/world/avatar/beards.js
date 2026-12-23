import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./beards.js";$run.rule=3;

"no things";
import { place, smooth, clamp, mix, v3, mouthAt, BI, FI, STD } from "./person.js";
import { outOf, chinLow, noseLow, SKULL } from "./features.js";
import { worn } from "./wears.js";
import { formOf } from "./forms.js";
import { facesOf } from "./faces.js";
import { FIRST } from "./bins.js";
import * as words9 from "./words.js";
import { rested } from "./ownface.js";
import { chopsEnd, locksOf, sided, skinOf } from "./beardlocks.js";
import * as locks9 from "./beardlocks.js";
import { beardDown, beardLines, ridesBy } from "./locks.js";
import { BEARDS, beardOf } from "./words.js";
import { headOf, faceOf, shaped, markedAt, MARK } from "./headnet.js";

const [SHORT, FULL, LONG, BRAID, GOATEE, HANDLE, MOUSTACHE, CHOPS] = BEARDS.keys();

export const reachOf = (a, word) => [0.012, beardDown(a, word)];



const lipsAt = (kind, p, hs = 1, hc = [0, 0]) => { const q = []; for (let v = 0; v < kind.length; v++) if ((kind[v] & 15) === 3) q.push((p[v * 3] - hc[0]) / hs, (p[v * 3 + 1] - hc[1]) / hs); return q; };

function offLips(q, top, half) {
  const at = []; for (let i = 0; i < q.length; i += 2) { const x = Math.min(Math.abs(q[i]), half), y = Math.min(q[i + 1], top); at.push([x, y], [-x, y]); } at.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const side = (of) => { const r = []; for (const c of of) { while (r.length > 1) { const [a, b] = r.slice(-2); if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 1e-12) break; r.pop(); } r.push(c); } return r.slice(0, -1); }, line = [...side(at), ...side(at.reverse())];
  const m = line.length, ax = new Float64Array(m), ay = new Float64Array(m), ex = new Float64Array(m), ey = new Float64Array(m), invL = new Float64Array(m), invSqrtL = new Float64Array(m);
  for (let i = 0; i < m; i++) { const a = line[i], b = line[(i + 1) % m], dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy; ax[i] = a[0]; ay[i] = a[1]; ex[i] = dx; ey[i] = dy; invL[i] = 1 / l; invSqrtL[i] = 1 / Math.sqrt(l); }
  return (x, y) => { let within = -1, near = 1; for (let i = 0; i < m; i++) { const px = x - ax[i], py = y - ay[i], edx = ex[i], edy = ey[i], t = clamp((px * edx + py * edy) * invL[i]), d = (px * edy - py * edx) * invSqrtL[i]; if (d > within) within = d; const rx = px - t * edx, ry = py - t * edy, r2 = rx * rx + ry * ry; if (r2 < near) near = r2; } return within > 0 ? Math.sqrt(near) : within; };
}
export function growing(a, word, K) {
  const mouth = (K[MARK.lipUp][1] + K[MARK.lipLow][1]) / 2, half = Math.abs(K[MARK.cornerA][0] - K[MARK.cornerB][0]) / 2, front = K[MARK.lipUp][2], top = K[MARK.lipTop][1], foot = K[MARK.lipFoot][1], corner = (K[MARK.cornerA][1] + K[MARK.cornerB][1]) / 2, nose = K[MARK.under][1], [, chin, back] = K[MARK.chin], wide = a.wide;
  const beard = word >= 0, close = closely(a, word), far = word === LONG || word === BRAID, soft = close && !K.drawn && !K.crisp, stubble = beard ? 0 : 0.5 + 0.4 * clamp((a.length - 0.004) / 0.016), alone = word === MOUSTACHE || word === HANDLE, slim = word === MOUSTACHE ? clamp(1 - 2 * a.moustache) : 0, lip = alone || a.moustache > 0.05,  edge = close ? Math.min(top, nose - 0.0098) : top, low = Math.min(top, mouth) - 0.011, lim = K.drawn || close ? -0.02 : -0.001, lips = offLips(K.lips?.length ? K.lips : Array.from({ length: 32 }, (_, i) => (i & 1 ? (edge + foot) / 2 + ((edge - foot) / 2) * Math.sin((i >> 1) * 0.3927) : (half + 0.002) * Math.cos((i >> 1) * 0.3927))), edge, half - 0.002);
  
  const thick = (nose - 0.0018 - edge) / 2 + 0.0006, stroke = [[0, edge + thick, thick], [0.6 * half, edge + thick - 0.001, thick], [half + 0.0035, Math.min(edge + thick - 0.003, corner + 0.004), 0.0047], [half + 0.008, corner - 0.005, 0.0042], [half + 0.0085, corner - 0.013, 0.0018]], hung = (x, y) => { let s = -1; for (let i = 0; i < 4; i++) { const [ax, ay, a] = stroke[i], [bx, by, b] = stroke[i + 1], t = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)); s = Math.max(s, mix(a, b, t) - Math.hypot(x - mix(ax, bx, t), y - mix(ay, by, t))); } return s; };
   if (far || word === FULL) word = SHORT;
  return (x, y, z, out) => {
    out[0] = 0; out[1] = -0.02; out[2] = -1; out[3] = soft ? 0 : 1;
    
    const ax = Math.abs(x), t = clamp((front - 0.014 - z) / (front - 0.027)), line = mouth + 0.006 + 0.011 * t + (0.034 + 0.02 * wide) * t ** 3 - y, throat = y - chin + (close ? mix(0.004, 0.011, smooth(0.03, 0.06, z)) : beard ? 0.003 : 0.017) - 0.5 * Math.max(0, back - z); if (word !== GOATEE && (nose - y < lim || y - low < lim) && (line < lim || throat < lim || z < lim)) return;
    const ear = Math.min(z - mix(far ? 0.016 : 0, 0.009, smooth(-0.058, -0.036, y)),  (K.side ?? 0.0735 * (K.wide ?? 1) + Math.max(0, z - 0.012)) - ax),  hole = ax > half + 0.025 || y > edge + 0.025 || y < foot - 0.025 ? 0.05 : lips(ax, y) - 0.0008;
    let s = Math.min(line, ear, throat);
    if (word === GOATEE) s = close ? Math.min(throat, 0.016 - Math.hypot(ax * (1 + 0.9 * smooth(chin + 0.012, foot, y)) - 0.003, Math.max(0, y - foot + 0.018), Math.max(0, 0.074 - z))) : Math.min(z - (K.drawn ? back - 0.004 : 0.06), Math.max(Math.min(0.021 - ax + 0.1 * (mouth - y), throat, mouth - 0.006 - y), (1 - Math.hypot(ax / (half + 0.01), (y - mouth + 0.006) / 0.034)) * 0.018));
    if (word === CHOPS) { const in2 = ax - half - (K.drawn && !close ? 0.012 : 0.002) - 0.16 * Math.max(0, mouth - y), end2 = y - chopsEnd(ax, half, chin); s = Math.min(s, 0.02 - Math.hypot(Math.max(0, 0.02 - in2), Math.max(0, 0.02 - end2))); }
    
    const end = half + (word === MOUSTACHE ? 0.011 - 0.008 * slim : word === HANDLE ? 0.002 : word === SHORT ? 0.014 : close ? (word === CHOPS ? 0 : 0.012) : K.drawn && word === CHOPS ? 0.016 : 0.008), over = !lip ? -1 : alone ? Math.min(mix(nose - 0.0015, top + 0.006, 0.7 * slim) - mix(0.012, 0.003, slim) * (ax / end) ** 2 - y, end - ax, y - mix(top - 0.006, word === MOUSTACHE ? mix(mouth - 0.01, top - 0.001, slim) : top - 0.004, smooth(0.5 * half, end, ax)), z - 0.035) : word === GOATEE && close ? Math.min(nose - 0.0018 - y, z - 0.05, hung(ax, y)) : close ? Math.min(Math.max(Math.min(mix(nose - 0.0018, mouth - (word === SHORT ? 0.003 : 0), (ax / end) ** 3) - y, 1.2 * (end - ax)),  word === SHORT ? Math.min(0.0065 - hole, nose - 0.0018 - y) : -1), z - 0.05, word === SHORT ? 1 : y - mouth + 0.009) : Math.min(nose - 0.0032 - y, end - ax, y - top + 0.004, z - 0.05) + (K.drawn ? 0.0018 * smooth(0.0, 0.004, y - top) - (word === CHOPS ? 0.002 : 0.009) * (ax / end) ** 2 * smooth(0.0, 0.004, y - top) : 0); const both =  word === SHORT ? Math.max(0, 0.008 - Math.abs(s - over)) ** 2 / 0.032 : 0, whole = Math.min(alone ? over : Math.max(s, over) + both, K.drawn ? (Math.hypot(ax / (0.76 * half), (y - (top + foot) / 2) / ((top - foot) / 2 + 0.0014)) - 1) * 0.008 : 1); 
    if (soft) {
      const up = smooth(mouth - 0.002, mouth + 0.003, y), thins = word === GOATEE ? 0 : 0.004 * (1 - 0.9 * up * smooth(half + 0.035, half + 0.015, ax)), off = hole + 0.0016, inside = whole - thins;
      out[0] = mix(0.75, 1, smooth(0.006, 0.012, whole)) * smooth(0.001 - 2.3 * thins, 0.008 - 1.5 * thins, whole) * smooth(-0.003, -0.001, hole); out[1] = Math.min(inside, off); out[2] = over;
      out[3] = thins ? mix(mix(0.72, 0.9, up), 1, smooth(0, mix(0.007, 0.002, up), inside)) : 1; out[4] = thins ? 3 : (inside - 0.0012) / mix(0.0035, 0.0014, smooth(mouth - 0.0125, mouth - 0.0095, y)); out[5] = word === GOATEE ? mix(0.016, 0.006, smooth(foot - 0.004, foot, y)) : 0.006;
      return;
    }
    s = Math.min(whole, hole);
    const c = K.drawn ? clamp(0.5 + (close ? s : whole) / (beard ? 0.04 : 0.02)) : beard ? smooth(0.001, 0.008, s) : smooth(0.0005, 0.005, s); if (c <= 0) { out[1] = s; return; } out[0] = beard ? c : -stubble * c; out[1] = s; out[2] = over;
  };
}
const NAMES = { SHORT, FULL, LONG, BRAID, GOATEE, HANDLE, MOUSTACHE, CHOPS };

const closely = (a, word) => word >= 0 && word !== MOUSTACHE && word !== HANDLE && !!locks9.tubed;

export function grownOn(a, word, p, ...of) {
  const [kind, K, hs = 1, hc = [0, 0, 0]] = of.slice(-4), n = kind.length, cover = new Float32Array(n), f = growing(a, word, Object.assign(K, { lips: lipsAt(kind, p, hs, hc) })), whole = closely(a, word) && !K.drawn, out = [0, 0, 0];
  for (let v = 0; v < n; v++) { if (kind[v] & 8 || (!whole && (kind[v] & 7) === 3)) continue; const o = v * 3; f((p[o] - hc[0]) / hs, (p[o + 1] - hc[1]) / hs, (p[o + 2] - hc[2]) / hs, out); cover[v] = out[0]; }
  return cover;
}

export const hangs = (P) => (P.beard && !P.hide.includes("head") ? beardOf(P) : -1);

export function beardTables(P, made) { if (!made || hangs(P) < 0) return []; const f = facesOf(P, worn(P)); return ["avatar/head", "avatar/face/" + (f[0] + 1), "avatar/face/" + (f[1] + 1)]; }

function madeFace(m, P, who, T, wide, long, far) {
  const W = worn(P), rest = rested(P, who.face, W).slice(); rest[FI.open] = 0; rest[FI.curve] = 0.4; const f = facesOf(P, W), H = headOf(T[0]), g = shaped(P, W, rest, f, faceOf(T[1], H.nv), faceOf(T[2], H.nv), H), K = Object.assign(markedAt(H, g.p), { wide: P.head.wide, lips: lipsAt(H.kind, g.p) }), [faces, lies] = far ? skinsOf(H, H.farFaces, H.farCorners, g.p, K[MARK.under][1] + 0.1) : skinsOf(H, H.faces, H.corners, g.p, K[MARK.under][1] + 0.1), goes = new Float32Array(H.nv * 4), jaw = g.said.jaw;
  for (let v = 0; v < H.nv; v++) { goes[v * 4] = jaw[v * 3 + 1]; goes[v * 4 + 1] = jaw[v * 3 + 2]; goes[v * 4 + 2] = lies[v * 2]; goes[v * 4 + 3] = lies[v * 2 + 1]; }
  if (wide !== 1 || long !== 1) for (let o = 0; o < g.p.length; o += 3) { g.p[o] /= wide; g.p[o + 1] /= long; }
  const same = (a, b) => { for (let i = 0; i < b.length; i++) if (a[i] !== b[i]) return false; return true; }; if (last?.faces !== faces || !same(last.p, g.p) || !same(last.goes, goes)) last = { faces, p: g.p, goes, S: skinOf(g.p, (f, k) => faces[f * 3 + k], faces.length / 3, goes, far ? 2 : 1) }; m.rests?.(forgets);
  return [K, last.S]; }

let last = null; const forgets = () => { last = null; };

const skins = new WeakMap();
function skinsOf(H, F, C, p, high) {
  let has = skins.get(F); if (has) return has; const faces = new Int32Array(F.length), lies = new Float32Array(H.nv * 2), K = H.kind; let n = 0;
  for (let i = 0; i < F.length; i += 3) { const a = F[i] * 3, b = F[i + 1] * 3, c = F[i + 2] * 3, u = C[a], v = C[b], w = C[c], over = Math.min(p[u * 3 + 1], p[v * 3 + 1], p[w * 3 + 1]) > high; if ((K[u] | K[v] | K[w]) & 8 || over) continue; for (const k of [a, b, c]) { const v = C[k]; faces[n++] = v; lies[v * 2] = (0.4484 - C[k + 2] / 65535) / 0.066; lies[v * 2 + 1] = (0.61 - C[k + 1] / 65535) / 0.036; } }
  skins.set(F, (has = [faces.subarray(0, n), lies])); return has;
}

function wordFace(P, wide, long, flat) {
  const H = P.head, C = STD.headCentre, out = outOf(H), U = flat ? 36 : 72, V = flat ? 24 : 48, p = new Float32Array((U + 1) * (V + 1) * 3), [y, half] = mouthAt(P), z = out(v3.norm([0, y, 0.1]))[2] - C[2], K = [];
  for (const [k, at] of Object.entries({ lipUp: [0, y, z], lipLow: [0, y, z], cornerA: [half, y, z], cornerB: [-half, y, z], lipTop: [0, y + 0.008, z], lipFoot: [0, y - 0.012, z], under: [0, noseLow(H), z], chin: [0, chinLow(H), z / 2] })) K[MARK[k]] = at; K.side = 0.85 * SKULL[0] * H.wide;
  for (let v = 0; v <= V; v++) for (let u = 0; u <= U; u++) { const e = mix(-1.5, 0.5, v / V), s = ((2 * u) / U - 1) * 2.2, r = out([Math.sin(s) * Math.cos(e), Math.sin(e), Math.cos(s) * Math.cos(e)]), o = (v * (U + 1) + u) * 3; for (let k = 0; k < 3; k++) p[o + k] = (r[k] - C[k]) / [wide, long, 1][k]; }
  return [K, skinOf(p, (f, k) => { const c = f >> 1, u = c % U, v = (c / U) | 0, i = v * (U + 1) + u; return (f & 1 ? [i, i + U + 2, i + U + 1] : [i, i + 1, i + U + 2])[k]; }, U * V * 2, null)];
}

const MASKED = [[0, -0.055, 0.11], [0, -0.095, 0.095], [0.055, -0.06, 0.06], [-0.055, -0.06, 0.06], [0.078, -0.03, 0], [-0.078, -0.03, 0]];
const masks = (a) => { if (a.on !== "head" || a.join === "skin" || a.fx || a.unseen || a.clear || a.matter === "glass" || !a.shapes?.length) return false; const all = a.shapes.map((s) => [formOf(s), s.carve]); return MASKED.every((p) => all.some(([f, cut]) => !cut && f.d(p) < 0) && !all.some(([f, cut]) => cut && f.d(p) < 0)); };



export function beardsOn(m, P, who, { made, far, fine, hung, rides, from, lowOf, flat = false, heads }) {
  const older = fine !== undefined, bonesAt = older ? rides : (q, w) => ridesBy(q, w, who.sk.u, rides, from); fine ??= 4 ** -far;
  const word = hangs(P), T = beardTables(P, made).map((name) => m.table(name)); if (word < 0 || T.some((b) => !b) || (beardDown(P.beard, word) <= 0.02 && word !== HANDLE && P.also.some(masks))) return null;
  const a = P.beard, sk = who.sk, C = STD.headCentre, down = beardDown(a, word), close = closely(a, word),  falls = down > 0.02, lines = beardLines(P),  [wide, long] = close ? [1, 1] : [P.head.wide, P.head.long], [K, S] = made ? madeFace(m, P, who, T, wide, long, fine < 1) : wordFace(P, wide, long, flat), grow = growing(a, word, Object.assign(K, { crisp: flat || (made && !!heads && facesOf(P, worn(P), heads)[0] >= FIRST) })), mass = close ? locks9.massOf(falls ? 0.015 : a.length, K, S, grow, fine, falls) : [], locks = close && !falls ? [] : locksOf({ word, aside: lines?.[2]?.[0][0], ...NAMES }, a, K.map(([x, y, z]) => [x / wide, y / long, z]), S, (x, y, z, out) => grow(x * wide, y * long, z, out), down / long, fine, long), chin = K[MARK.chin];
  const at = (x, y, z) => (made && !sk.r.sure ? [who.headC[0] + x * who.headS, who.headC[1] + y * who.headS, who.headC[2] + z * who.headS] : place(sk, BI.head, [x + C[0], y + C[1], z + C[2]], made ? 1 : 0)), o0 = at(0, 0, 0), size = v3.len(v3.sub(at(0, 0.1, 0), o0)) / 0.1;
  const faced = ([x, y, z], u, p) => v3.norm(v3.sub(at(x + 0.01 * u[0], y + 0.01 * u[1], z + 0.01 * u[2]), p));
  for (const t of mass) { if (t.tone) continue; const p = at(t.p[0], t.p[1], t.p[2]); t.n = faced(t.p, t.n, p); t.p = p; t.tone = (P.fell ?? P.skin.tone).map((v, k) => mix(v, a.tone[k], t.full ?? 1)); }
  for (const l of locks) {
    const { n, q, up } = l, T = q.map((_, k) => v3.norm(v3.sub(q[Math.min(n - 1, k + 1)], q[Math.max(0, k - 1)]))), out = ([x, y, z]) => [x * wide, y * long, z], way = ([x, y, z]) => [x / wide, y / long, z]; l.on = null;
    for (let k = 0; k < n; k++) { const across = v3.norm(v3.cross(T[k], up[k])), to = out(q[k]), p = at(...to); l.w[k] *= size * v3.len(out(across)); l.d[k] *= size / v3.len(way(v3.cross(across, T[k]))); up[k] = faced(to, v3.norm(way(up[k])), p); q[k] = p; }
  }
  
  if (lines) {
    const u = sk.u, root = at(0, chin[1] + 0.004, 0)[1], bent = hung(lines.map((l) => l.map(([x, y, z, r]) => [...at(x - C[0], y - C[1], z - C[2]), r * size])));
    const moved = [], along = (v, down, up) => { for (let k = 1; k < v.length; k++) v[k] = Math.max(v[k], down * v[k - 1]); for (let k = v.length - 2; k >= 0; k--) v[k] = Math.max(v[k], up * v[k + 1]); }; for (const l of locks) { if (!(l.q[l.n - 1][1] < root)) continue; l.on = []; const by = new Float64Array(l.n), lies = new Float64Array(l.n), over = [];
      for (let k = 0; k < l.n; k++) { const p = l.q[k], r = bent(p), t = smooth(root, root - 0.02 * u, p[1]), e = bent([p[0] + 0.01 * l.up[k][0], p[1] + 0.01 * l.up[k][1], p[2] + 0.01 * l.up[k][2]]); l.on.push(four(bonesAt(word === LONG ? [...r.slice(0, 5), asOne(r[5], (lines[1][5][1] - lines[0][5][1]) / down)] : r, t), lowOf && t > 0 ? lowOf(r[1]) : 0)); if (t > 0) for (let c = 0; c < 3; c++) { l.up[k][c] = mix(l.up[k][c], (e[c] - r[c]) * 100, t); p[c] = mix(p[c], r[c], t); }
        const s = t > 0 ? bent.out(p) : null; over.push(s && [...s, t]); if (s) lies[k] = t * smooth(1.5 * l.w[k], 0.5 * l.w[k], s[0]); }
      
      along(word === LONG && !l.tube ? lies.fill(0) : lies, 0.8, 0.6); for (let k = 0; k < l.n; k++) { const s = over[k]; if (!s) continue; if (lies[k] > 0) l.up[k] = v3.norm(l.up[k].map((v, c) => mix(v, s[1 + c], lies[k])));
        
        const flat = Math.min(1, Math.abs(v3.dot(l.up[k], s.slice(1, 4)))), need = Math.hypot(l.d[k] * flat, l.w[k] * Math.sqrt(1 - flat * flat)) + 0.003 * u, x = s[0] - need, R = 0.03 * u; if (s[4] > 0.5 && x < R) by[k] = Math.min((x > -R ? (R - x) ** 2 / (4 * R) : -x) / Math.max(0.4, s[3]), 0.09 * u); }
      along(by, 0.8, 0.6); moved.push([l, word === LONG && !l.tube ? by.fill(0) : by]); }
    
    for (const tube of new Set(moved.map(([l]) => l.tube))) if (tube) {
      const of = moved.filter(([l]) => l.tube === tube), m = of.length, mid = m >> 1, beside = (i, j, least) => { if (j < 0 || j >= m) return; const [l, by] = of[i], [{ q }, with_] = of[j]; for (let k = 0, e = 0; k < l.n; k++) { const [, y, z] = l.q[k]; while (e + 1 < q.length && q[e + 1][1] >= y) e++; if (y > q[0][1] || e + 1 >= q.length) continue; const t = (q[e][1] - y) / Math.max(1e-9, q[e][1] - q[e + 1][1]); by[k] = Math.max(by[k], least(mix(with_[e], with_[e + 1], t), z - mix(q[e][2], q[e + 1][2], t))); } along(by, 0.8, 0.6); };
      for (let i = 1; i <= mid; i++) for (const [a, way] of [[i, -1], [m - 1 - i, 1]]) for (const j of [1, 2]) beside(a, a + way * j, (by, before) => by - 0.67 * Math.max(0, before));
      for (let i = mid - 1; i >= 0; i--) for (const [a, way] of [[i, 1], [m - 1 - i, -1]]) beside(a, a + way, (by) => 0.9 * by);
    }
    
    if (word === LONG) { const mass = moved.filter(([l]) => l.tube);
      for (const [l, by] of moved) if (!l.tube) {
        for (let k = 0; k < l.n; k++) { const [x, y] = l.q[k]; let all = 0, sum = 0; for (const [{ q }, with_] of mass) for (let e = 0; e + 1 < q.length; e++) if (q[e][1] >= y && q[e + 1][1] < y) { const t = (q[e][1] - y) / (q[e][1] - q[e + 1][1]), w = 1 / ((mix(q[e][0], q[e + 1][0], t) - x) ** 2 + 1e-5); all += w; sum += w * mix(with_[e], with_[e + 1], t); } by[k] = all > 0 ? sum / all : k ? by[k - 1] : 0; }
        for (let it = 0; it < 3; it++) { const b = [...by]; for (let k = 1; k + 1 < l.n; k++) by[k] = (b[k - 1] + 2 * b[k] + b[k + 1]) / 4; }
      }
    }
    for (const [l, by] of moved) for (let k = 0; k < l.n; k++) l.q[k][2] += by[k];
    
    for (const l of locks) if (l.even) for (let it = 0; it < 4 * fine; it++) { const q = l.q; l.q = q.map((p, k) => (k < 2 || k === l.n - 1 ? p : p.map((v, c) => (q[k - 1][c] + 2 * v + q[k + 1][c]) / 4))); }
  }
  const ONE = [[BI.head, 0, 0, 0], [1, 0, 0, 0]], jaws = made && who.headS, goes = (j, s) => (s > 0 ? [j[0] * s, j[1] * s, j[2], j[3]] : null);
  return { word: BEARDS[word], alone: word === MOUSTACHE || word === HANDLE, lays: (lay9, again) => { const lay = older ? (p, n, high, tone, b, w, across, jaw) => lay9(p, n, high, across, b, w, jaw) : lay9, rows = new Map(),  once = (p, how) => { const row = again ? rows.get(p) : undefined; if (row === undefined) rows.set(p, how()); else if (row >= 0) again(row); }; for (const t of mass) once(t.p, () => lay(t.p, t.n, t.high, t.tone, ONE[0], ONE[1], t.across, goes(t.jaw, jaws), t.along, t.ends ? (P.fell ?? P.skin.tone) : undefined)); const put = (p, n, high, across, k, l) => once(p, () => { const [b, w] = l.on ? l.on[k] : ONE; return lay(p, n, high, a.tone, b, w, across, goes(l.jaw, jaws ? jaws * w[b.indexOf(BI.head)] : 0), l.along?.[k]); }); for (const l of locks) if (!l.tube) sided(l, (...c) => put(...c, l)); for (const lines of new Set(locks.map((l) => l.tube))) if (lines) locks9.tubed(lines, put, at(0, chin[1] + 0.004, 0)[1]); } };
}

function asOne(of, less) { const to = []; let all = 0, at = 0; for (let c = 0; c < of.length; c += 4) { const [k, i, f, w] = of.slice(c, c + 4), own = k ? 0.35 * w : 0; if (own > 0) to.push(k, i, f, own); all += w - own; at += (w - own) * (i + f) * (k ? 1 - less : 1); } const j = Math.min(4, Math.floor(at / all)); to.push(0, j, at / all - j, all); return to; }

function four(of, low) { const b = [0, 0, 0, 0], w = [0, 0, 0, 0]; of.forEach(([q, v], k) => { b[k] = q; w[k] = v; if (q === BI.chest && low > 0) { w[k] = v * (1 - low); b[3] = BI.spine; w[3] = v * low; } }); return [b, w]; }

;$run.rule=2;$module("avatar/beards.js",$m,{});
