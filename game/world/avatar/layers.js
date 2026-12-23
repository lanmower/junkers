import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./layers.js";$run.rule=3;

import { dresses, handsBack, SAYS } from "./dressed.js";
import { asked } from "./asked.js";
import { onBones } from "./posed.js";
import { asDressed, figure, place, unplace, clamp, v3, mix8, partOf, woven, BI, CORNER, HANGS, J0, LIMB, MATTER, MATTERS, PARTS, PRINTS, STD, TALL, TRIM, eyesAt, toneGap } from "./person.js";
import { avatarPrint } from "./prints.js";
import { headCore } from "./features.js";
import { numbers, skinnedAt, paintedAt, avatarOnBody, dyedAt } from "./skins.js";
import * as skins9 from "./skins.js";
import { OVERS, LOOKN } from "./covers.js";
import { tables as dressesTables, homed as dressesHome, words as dressesWords } from "./homes.js";
import { FACED, hairCut, hairWord, headLike } from "./words.js";
import { lacks as lacks9, locked } from "./packs.js";
import { avatarScalp } from "./hairline.js";
import { TONES, toneTables, tonesHome, toneWords } from "./tones.js";
export { TONES as tones } from "./tones.js";
import { plainly } from "./bins.js";
export { came } from "./homes.js";
export const tables = new Proxy(toneTables, { get: (t, k) => t[typeof k === "string" ? plainly(k) : k] ?? dressesTables[k] });
export { none, holds, lacks } from "./packs.js";

export const words = (P) => dressesWords(P, false).concat(toneWords(P));
export const homed = (P, _, all) => dressesHome(P, false, all) && tonesHome(P);

const bits = (names) => names.reduce((m, n) => m | (1 << BI[n]), 0);
export const M_TRUNK = bits(LIMB.trunk), M_HEAD = bits(["head"]);

const SIDES = ["leftUpperArm", "rightUpperArm", "leftUpperLeg", "rightUpperLeg"].map((n) => HANGS.slice(0, PARTS).reduce((m, up, b) => (up >= 0 && (m >> up) & 1 ? m | (1 << b) : m), 1 << BI[n])), M_ARMS = SIDES[0] | SIDES[1], M_LEGS = SIDES[2] | SIDES[3];

const RUNGS = ["leftFoot", "leftLowerLeg", "leftUpperLeg", "hips", "chest", "neck", "head"], rungs = (J, hs) => [0, ...RUNGS.map((b) => J[BI[b]][1]), J[BI.head][1] + STD.head * hs], STDY = rungs(J0, 1);
const carried = (y, from, to) => { let i = 1; while (i < 8 && y > from[i]) i++; return to[i - 1] + ((to[i] - to[i - 1]) * (y - from[i - 1])) / (from[i] - from[i - 1]); };



const WAYS = 128, TURN = WAYS / (2 * Math.PI), SINS = Float64Array.from({ length: WAYS }, (_, k) => Math.sin(k / TURN));

const SPOTS = [[1 / 3, 1 / 3], [0, 0], [1, 0], [0, 1], [0.5, 0], [0, 0.5], [0.5, 0.5]];
const LOOSE = /cape|veil/, FREE = /cape|veil|skirt/, DEEP = 0.05, DEEPER = 0.012, BEARD = 0.009, DRAPE = 0.035, SEWN = 0.014, WITHIN = 0.12;
export function person(m, P9, art, level) {
  const P0 = woven(P9), worn = dresses(m, art.lod ?? level, P0,{ G: art.body, home: art.home !== false,  sure: art.home !== false && art.lost === 0, toned: true, tiny: art.tiny, squares: art.squares, cubed: art.cubed, tones: TONES }), got = worn ?? farOff(P0, art.body), P = got.P, F = got.who, sk = F.sk, u = sk.u, J = sk.J, HS = F.headS, headC = F.headC, d = got.d;
  const own = got.layers.findIndex((L) => L.role === "also" && L.kind === "head") >= 0, hide = new Set(own ? [...P.hide, "head"] : P.hide), hasHead = !hide.has("head");
  
  const rows = got.layers.map(() => []); for (let v = 0; v < got.n; v += 3) rows[got.on[v]].push(v);
  
  const faces = (list) => { const at = new Float64Array(list.length * 9), way = new Float64Array(list.length * 9); list.forEach((ran[3] = (v, f) => { for (let c = 0; c < 3; c++) { const o = (v + c) * SAYS, q = f * 9 + c * 3; at[q] = -d[o] * TALL; at[q + 1] = (d[o + 1] + 0.5) * TALL; at[q + 2] = -d[o + 2] * TALL; way[q] = -d[o + 3]; way[q + 1] = d[o + 4]; way[q + 2] = -d[o + 5]; } })); return [at, way]; };
  
  const fine = art.cubed ? 0.03 : 0.012, skinned = (list) => {
    const [at, way] = faces(list);
    const all = asked(at, way), on = [], ways = [], of = [], inn = (n, x, y, z) => all.round(x + n[0] * 0.002, y + n[1] * 0.002, z + n[2] * 0.002) > 0.5, far = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), by = (n, q, x, y, z) => inn(n, q[0] + (x - q[0]) * 0.1, q[1] + (y - q[1]) * 0.1, q[2] + (z - q[2]) * 0.1), put = (v, a, b, c, n) => {
      const l0 = far(a, b), l1 = far(b, c), l2 = far(c, a), k = l0 >= l1 && l0 >= l2 ? 0 : l1 >= l2 ? 1 : 2, l = k === 0 ? l0 : k === 1 ? l1 : l2, x = (a[0] + b[0] + c[0]) / 3, y = (a[1] + b[1] + c[1]) / 3, z = (a[2] + b[2] + c[2]) / 3, m = l <= 0.06 && inn(n, x, y, z);
      if (l > 0.06 || (l > fine && (by(n, a, x, y, z) !== m || by(n, b, x, y, z) !== m || by(n, c, x, y, z) !== m))) { const s = k === 0 ? a : k === 1 ? b : c, t = k === 0 ? b : k === 1 ? c : a, u = k === 0 ? c : k === 1 ? a : b, e = v3.mix(s, t, 0.5); put(v, s, e, u, n); put(v, e, t, u, n); } else if (!m) { on.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); ways.push(n[0], n[1], n[2], n[0], n[1], n[2], n[0], n[1], n[2]); of.push(v); }
    };
    list.forEach((v, f) => { const o = f * 9; put(v, [at[o], at[o + 1], at[o + 2]], [at[o + 3], at[o + 4], at[o + 5]], [at[o + 6], at[o + 7], at[o + 8]], v3.norm([0, 1, 2].map((e) => way[o + e] + way[o + 3 + e] + way[o + 6 + e]))); });
    const q = asked(Float64Array.from(on), Float64Array.from(ways)); q.round = all.round; q.inside = all.inside; return [q, of];
  };
  const net = (list) => { const [at, way] = faces(list); return asked(at, way); };
  
  const pieces = (list) => {
    const of = new Map(), up = [], top = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, id = (c) => { const o = c * SAYS, k = (Math.round(d[o] * 1e4) + 65536) * 17179869184 + (Math.round(d[o + 1] * 1e4) + 65536) * 131072 + Math.round(d[o + 2] * 1e4) + 65536; let i = of.get(k); if (i === undefined) { i = up.length; of.set(k, i); up.push(i); } return i; };
    const first = list.map((v) => { const a = top(id(v)), b = top(id(v + 1)); up[b] = a; const c = top(id(v + 2)); up[c] = top(a); return a; }), by = new Map(); list.forEach((v, n) => { const t = top(first[n]); if (!by.has(t)) by.set(t, []); by.get(t).push(v); });
    const all = [...by.values()].sort((a, b) => b.length - a.length), big = all.filter((l, n) => n === 0 || l.length >= 24); for (const l of all) if (!big.includes(l)) big[0].push(...l); return big;
  };
  
  const B = got.body, bone = new Uint8Array(B.at.length / 3), seen = [], ran = []; for (let i = 0; i < bone.length; i++) { let w = -1; for (let k = 0; k < 4; k++) if (B.weights[i * 4 + k] > w) { w = B.weights[i * 4 + k]; bone[i] = partOf(B.bones[i * 4 + k]); } }
  for (let f = 0; f < B.tri.length; f += 3) if (B.shows[B.tri[f]] && B.shows[B.tri[f + 1]] && B.shows[B.tri[f + 2]]) seen.push(f);
  const bodyAt = new Float64Array(seen.length * 9), bodyWay = new Float64Array(seen.length * 9); seen.forEach((ran[2] = (f, n) => { for (let c = 0; c < 9; c++) bodyAt[n * 9 + c] = B.at[B.tri[f + ((c / 3) | 0)] * 3 + (c % 3)]; const o = n * 9, x = v3.cross([bodyAt[o + 3] - bodyAt[o], bodyAt[o + 4] - bodyAt[o + 1], bodyAt[o + 5] - bodyAt[o + 2]], [bodyAt[o + 6] - bodyAt[o], bodyAt[o + 7] - bodyAt[o + 1], bodyAt[o + 8] - bodyAt[o + 2]]); for (let c = 0; c < 9; c++) bodyWay[o + c] = x[c % 3]; }));
  let whole = null; const body = () => (whole ??= seen.length ? asked(bodyAt, bodyWay) : null), bodyD = (p) => { if (!body()) return 9; const x = whole.ask(p[0], p[1], p[2]); return x < 0 && (whole.rim || (x < -DEEPER && !whole.inside(p, -x))) ? -x : x; };
  
  
  
  
  const CLEAR = 0.03, OFF = -0.0499, cutAt = (C, f, b, c) => {
    const i = B.tri[f], j = B.tri[f + 1], k = B.tri[f + 2], x = C.d[i], y = C.d[j], z = C.d[k]; if (x > CLEAR && y > CLEAR && z > CLEAR) return (1 - b - c) * x + b * y + c * z;
    if ((x <= OFF && y <= OFF && z <= OFF) || x < -1.5 || y < -1.5 || z < -1.5 || (C.net && !(B.clothed[i] || B.clothed[j] || B.clothed[k]))) return OFF; const q = B.placed(i, j, k, b, c); return C.cut(B.n, q[0], q[1], q[2]);
  }, offAt = (C, f, b, c) => (1 - b - c) * C.h[B.tri[f]] + b * C.h[B.tri[f + 1]] + c * C.h[B.tri[f + 2]];
  
  const boxed = (box, C) => { let any = false; const put = (i, j, t) => { const r = (C.h[i] + (C.h[j] - C.h[i]) * t) * u; any = true; for (let e = 0; e < 3; e++) { const v = B.at[i * 3 + e] + (B.at[j * 3 + e] - B.at[i * 3 + e]) * t, o = e === 1 ? 0 : r; if (v - o < box[0][e]) box[0][e] = v - o; if (v + o > box[1][e]) box[1][e] = v + o; } };
    for (const f of seen) for (let k = 0; k < 3; k++) { const i = B.tri[f + k], j = B.tri[f + (k === 2 ? 0 : k + 1)], x = C.d[i], y = C.d[j]; if (x <= -1.5 || y <= -1.5 || (x <= 0 && y <= 0)) continue; if (x > 0) put(i, i, 0); if (y > 0) put(j, j, 0); if (x > 0 !== y > 0) put(i, j, x / (x - y)); }
    if (!any) for (const f of seen) for (const [b, c] of SPOTS) if (cutAt(C, f, b, c) > 0) { put(B.tri[f], B.tri[f], 0); put(B.tri[f + 1], B.tri[f + 1], 0); put(B.tri[f + 2], B.tri[f + 2], 0); } };
  
  const cutD = (C, p) => { const x = bodyD(p); if (!whole) return 9; const f = seen[whole.face], d = cutAt(C, f, whole.u, whole.v); C.dd = d; C.off = Math.max(0, offAt(C, f, whole.u, whole.v)) * u; return Math.max(x - C.off, -d * u); };
  const A0 = () => ({ tone: [200, 200, 200], tone2: [255, 255, 255], matter: 0, print: 0, psize: 0.04, u: 0, v: 0, flag: 0, edge: 9 });
  
  
  const hairOf = (L) => { if (L.hair === undefined) { let low = 9; for (const v of L.rows) for (let k = 0; k < 3; k++) low = Math.min(low, (d[(v + k) * SAYS + 1] + 0.5) * TALL); const f = (headC[1] - low) / HS + 0.08; L.hair = { ...P.hair, falls: f > 0.25 ? f : P.hair.falls }; } return L.hair; }, ends = (L, o) => skins9.hairShare?.(hairOf(L), (-d[o] * TALL - headC[0]) / HS, ((d[o + 1] + 0.5) * TALL - headC[1]) / HS, (-d[o + 2] * TALL - headC[2]) / HS) > 0.62;
  const ofHair = [P.hair?.tone, P.hair?.tone2, P.hair?.other, P.hair?.front, P.hair?.streaks, P.hair?.roots].filter(Boolean), ofBeard = P.beard ? [P.beard.tone] : [], asLock = (own, A) => { if (!own.length) return; const q = own.reduce((m, x) => (toneGap(x, A.tone) < toneGap(m, A.tone) ? x : m)); if (A.matter === MATTER.hair || toneGap(q, A.tone) < 0.3) A.tone = q.slice(); };
  const reads = (L, v, A) => {
    const o = v * SAYS; A.tone = [Math.round(d[o + 7] * 255), Math.round(d[o + 8] * 255), Math.round(d[o + 9] * 255)]; A.matter = Math.round(d[o + 10] * 255); A.tone2 = [Math.round(d[o + 11] * 255), Math.round(d[o + 12] * 255), Math.round(d[o + 13] * 255)]; A.print = Math.round(d[o + 14] * 255); A.psize = (d[o + 30] || 20) / CORNER.psize; A.u = d[o + 17]; A.v = d[o + 18]; if (L.role === "hair") { asLock(L.kind === "beard" ? ofBeard : ofHair, A); if (P.hair?.ends && L.kind !== "beard" && ends(L, o)) A.tone = P.hair.ends.slice(); }
    A.edge = L.role === "cloth" ? d[o + 29] / 2550 : 9; A.flag = ((L.role !== "skin" && !FACED[L.name]) || L.joined ? 0 : L.kind === "head" ? CORNER.skin : CORNER.body) | (Math.round(d[o + 28]) >> 6) << CORNER.clear; if (A.print === CORNER.trim || A.print >= PRINTS.length) { if (A.print === CORNER.trim && L.role === "cloth") return true; A.print = 0; } return false;
  };
  
  const layers = [], cuts = got.layers.map(() => []); for (const C of got.cuts) cuts[C.on].push(C);
  got.layers.forEach((L0, i) => {
    const cut = cuts[i]; if (L0.sewn || L0.role === "mark") return; const main = rows[i], over = L0.role === "cloth" ? rows[i + 1] : [], own = cut.length ? main.filter((v) => !cut.some((C) => v >= C.from && v < C.to)) : main; if (!main.length && !over.length && !cut.length && i > 0) return;
    const L = { ...L0, of: i, rows: main.concat(over), main, cuts: cut, cell: 0.02, over: 0, seen: [0, 0, 0, -9] }; layers.push(L);
    if (art.flat) { let all = null; L.rounds = (p) => (all ??= asked(...faces(main), true)).round(p[0], p[1], p[2]); } else {
    const solid = L0.carries && L0.carries.shapes.length > 1 && main.length ? skinned(main) : null, lists = solid ? [solid[1]] : i === 0 && body() ? [main] : L0.role === "cloth" ? [...(own.length ? pieces(own) : []), ...(over.length ? [over] : [])] : [main], nets = solid ? [solid[0]] : i === 0 && whole ? [whole] : lists.map(net), deep = LOOSE.test(L.kind) ? DEEP * (L.kind === "veil" ? HS : u) : 0, sheet = L.role === "cloth", free = FREE.test(L.kind); L.box = [[0, 1, 2].map((k) => Math.min(...nets.map((q) => q.lo[k])) - deep), [0, 1, 2].map((k) => Math.max(...nets.map((q) => q.hi[k])) + deep)]; for (const C of cut) boxed(L.box, C); if (!nets.length && !cut.length) { L.box = [[9, 9, 9], [9, 9, 9]]; L.field = () => 9; L.least = () => 9; L.attr = () => {}; return; }
    
    
    const beside = (q, cloth) => { cloth.way(cloth.face, way4); const n = q.px * way4[0] + q.py * way4[1] + q.pz * way4[2]; return Math.sqrt(Math.max(0, q.px * q.px + q.py * q.py + q.pz * q.pz - n * n)); }, way4 = [0, 0, 0];
    const thick = L.kind === "beard" ? BEARD * HS : 0, told = (q, p) => { if (!sheet) { const x = q.ask(p[0], p[1], p[2]); if (thick > 0) return Math.abs(x) - thick; if (q === whole) return bodyD(p); const a = Math.abs(x); if (q.sure && solid === null && x > -DEEPER) return x; return q.inside(p, a) ? -a : a; } const x = q.ask(p[0], p[1], p[2]); return q.rim ? Math.abs(x) : deep ? Math.abs(x + deep / 2) - deep / 2 : x; };
    
    const sewn = over.length && nets.length + cut.length > 1 ? nets[nets.length - 1] : null, hangs = nets.filter((q) => q !== sewn); let last = nets[0], lastCut = null; const furred = L.wear?.edge === "fur", on = [0, 0, 0], way3 = [0, 0, 0]; L.field = (p) => {
      let x = 9; lastCut = null; for (const q of hangs) { const y = told(q, p); if (y < x) { x = y; last = q; } }
      if (sheet && !free && hangs.length && x > 0 && x < WITHIN * u) { let w = 0; for (const q of hangs) w += q.round(p[0], p[1], p[2]); if (w > 0.6) x = -x; }
      for (const C of cut) { const y = cutD(C, p); if (y < x) { x = y; lastCut = C; last = whole; } }
      if (sewn !== null && x <= 0) { on[0] = p[0] - last.px; on[1] = p[1] - last.py; on[2] = p[2] - last.pz; if (lastCut !== null) { whole.way(whole.face, way3); for (let e = 0; e < 3; e++) on[e] += way3[e] * lastCut.off; } told(sewn, on); if (Math.abs(sewn.d) <= DRAPE * u && beside(sewn, last) <= SEWN * u) last = sewn; }
      else if (sewn !== null && !furred) { const y = told(sewn, p); if (y < x && y > -DRAPE * u) { x = y; last = sewn; } }
      return x;
    };
    
    
    const stands = cut.reduce((m, C) => C.h.reduce((a, v) => Math.max(a, v), m), 0) * u; L.least = (p) => { let x = i === 0 || cut.length ? bodyD(p) - stands : 9; if (i > 0) for (const q of nets) x = Math.min(x, Math.abs(q.ask(p[0], p[1], p[2])) - deep); return x; };
    L.out = () => last;
    L.rounds = (p) => nets[0].round(p[0], p[1], p[2]);
    L.near = (p) => { let x = 9; for (const q of nets) x = Math.min(x, Math.abs(q.ask(p[0], p[1], p[2]))); for (const C of cut) x = Math.min(x, Math.abs(cutD(C, p))); return x; };
    
    L.spots = () => { const out = (own.length || cut.length ? own : over).flatMap((v) => [corner(v), corner(v + 1), corner(v + 2)]); for (const C of cut) for (const f of seen) for (const [b, c] of SPOTS) if (cutAt(C, f, b, c) > 0) out.push([0, 1, 2].map((e) => (1 - b - c) * B.at[B.tri[f] * 3 + e] + b * B.at[B.tri[f + 1] * 3 + e] + c * B.at[B.tri[f + 2] * 3 + e])); return out; };
    
    const faced = L.word && L.rides === BI.head ? nets[0].outward(headC) : L.word && L.kind === "shoe" ? nets[0].outward(nets[0].lo.map((v, k) => (v + nets[0].hi[k]) / 2)) : null;
    L.attr = (p, A, had) => {
      if (!had) L.field(p); if (faced) faced.ask(p[0], p[1], p[2], -1, true);
      if (lastCut !== null && last === whole) {
        const C = lastCut; if (sheetAt(C, seen[whole.face], whole.u, whole.v, p, A, C.dd) && A.edge < TRIM * u) A.tone = C.trim; A.u = Math.atan2(p[0], p[2]) * 0.13 * u; A.v = p[1]; return;
      }
      if (last === whole && !B.toned) { A.tone = P.skin.tone; A.tone2 = P.skin.print?.tone ?? P.skin.tone; A.matter = skinM; A.print = P.skin.print ? PRINTS.indexOf(P.skin.print.kind) : 0; A.psize = P.skin.print?.size ?? 0.04; A.u = Math.atan2(p[0], p[2]) * 0.13 * u; A.v = p[1]; A.flag = CORNER.body; A.edge = 9; return; }
      
      const v0 = lists[nets.indexOf(last)][last.face], s = 1 - last.u - last.v, like = (a, b) => d[(v0 + a) * SAYS + 7] === d[(v0 + b) * SAYS + 7] && d[(v0 + a) * SAYS + 8] === d[(v0 + b) * SAYS + 8] && d[(v0 + a) * SAYS + 9] === d[(v0 + b) * SAYS + 9], w = [s, last.u, last.v], sum = [0, 1, 2].map((a) => w[a] + (like(a, (a + 1) % 3) ? w[(a + 1) % 3] : 0) + (like(a, (a + 2) % 3) ? w[(a + 2) % 3] : 0)), c = sum[0] >= sum[1] && sum[0] >= sum[2] ? 0 : sum[1] >= sum[2] ? 1 : 2, trim = reads(L, v0 + c, A), at = (e) => s * d[v0 * SAYS + e] + last.u * d[(v0 + 1) * SAYS + e] + last.v * d[(v0 + 2) * SAYS + e];
      A.u = at(17); A.v = at(18); if (sheet && last !== sewn) A.edge = at(29) / 2550; if (trim) { if (A.edge < TRIM * u) A.tone = A.tone2; A.print = 0; }
    };
    }
    
    
    L.faces = !cut.length ? null : (least, put, is = () => -2) => {
      
      const ways = bodyWays(), A = A0(), ids = new Int32Array(12), has = new Float64Array(36), sum = new Float64Array(12), kept = []; let C = null, f = 0, i = 0, j = 0, k = 0, many = 0, now = 0;
      const at = (b, c) => {
        const q = (kept[b * 20 + c * 4] ??= { p: [0, 0, 0], n: [0, 0, 0], bones: [0, 0, 0, 0], w: [0, 0, 0, 0], of: 0 }); if (q.of === now) return q; const a = 1 - b - c, h = Math.max(0, offAt(C, f, b, c)) * u, d = cutAt(C, f, b, c), n = q.n, p = q.p, bones = q.bones, w = q.w; let l = 0, all = 0;
        for (let e = 0; e < 3; e++) { n[e] = a * ways[i * 3 + e] + b * ways[j * 3 + e] + c * ways[k * 3 + e]; l += n[e] * n[e]; } l = Math.sqrt(l) || 1; for (let e = 0; e < 3; e++) { n[e] /= l; p[e] = a * B.at[i * 3 + e] + b * B.at[j * 3 + e] + c * B.at[k * 3 + e] + n[e] * h; }
        for (let e = 0; e < many; e++) { let w = 0; for (let q = 0; q < 3; q++) { const v = has[e * 3 + q] * (q === 0 ? a : q === 1 ? b : c); if (v > 0.002) w += v; } sum[e] = w; }
        for (let q = 0; q < 4; q++) { let is = -1; for (let e = 0; e < many; e++) if (sum[e] > 0 && (is < 0 || sum[e] > sum[is] || (sum[e] === sum[is] && ids[e] < ids[is]))) is = e; bones[q] = is < 0 ? 0 : ids[is]; w[q] = is < 0 ? 0 : sum[is]; if (is >= 0) { all += sum[is]; sum[is] = 0; } } for (let q = 0; q < 4; q++) w[q] /= all || 1;
        q.b = b; q.c = c; q.e = d * u; q.d = d; q.h = h; q.tone = -1; q.of = now; return q;
      };
      const toneAt = (q) => { if (q.tone < 0) { sheetAt(C, f, q.b, q.c, q.p, A, q.d); q.tone = A.tone[0] * 65536 + A.tone[1] * 256 + A.tone[2]; } return q.tone; }, mids = (q, r) => at((q.b + r.b) / 2, (q.c + r.c) / 2), far = (q, r) => { const x = r.p[0] - q.p[0], y = r.p[1] - q.p[1], z = r.p[2] - q.p[2]; return Math.sqrt(x * x + y * y + z * z); };
      const lay = (q, r, s, left) => {
        if (left > 0) { const long = Math.max(far(q, r), far(r, s), far(s, q)); if (long > least) { const inside = (q.d > 0 ? 1 : 0) + (r.d > 0 ? 1 : 0) + (s.d > 0 ? 1 : 0); if (inside === 1 || inside === 2 || Math.min(Math.abs(q.d), Math.abs(r.d), Math.abs(s.d)) * u < long || (inside === 3 && (toneAt(q) !== toneAt(r) || toneAt(r) !== toneAt(s)))) { const x = mids(q, r), y = mids(r, s), z = mids(s, q), a = lay(q, x, z, left - 1), b = lay(x, r, y, left - 1), c = lay(z, y, s, left - 1), e = lay(x, y, z, left - 1); if (a >= 0 && a === b && a === c && a === e && a === is(C, f, q, r, s)) return a; one(a, q, x, z); one(b, x, r, y); one(c, z, y, s); one(e, x, y, z); return -1; } } }
        const mb = (q.b + r.b + s.b) / 3, mc = (q.c + r.c + s.c) / 3, dd = cutAt(C, f, mb, mc); if (dd <= 0) return -1; const h = offAt(C, f, mb, mc); for (const D of got.cuts) if (D.on !== C.on && !got.layers[D.on].clear && offAt(D, f, mb, mc) > h && cutAt(D, f, mb, mc) > 0.012) return -1; return left > 1 ? -2 : is(C, f, q, r, s, dd);
      }, one = (t, q, r, s) => { if (t !== -1) put(C, f, q, r, s); };
      for (const X of cut) seen.forEach((ran[0] = (g) => {
        C = X; f = g; i = B.tri[f]; j = B.tri[f + 1]; k = B.tri[f + 2]; if (C.d[i] <= OFF && C.d[j] <= OFF && C.d[k] <= OFF) return;
        many = 0; has.fill(0); for (let q = 0; q < 3; q++) { const v = q === 0 ? i : q === 1 ? j : k; for (let e = 0; e < 4; e++) { const w = B.weights[v * 4 + e]; if (w <= 0) continue; const b = B.bones[v * 4 + e]; let n = 0; while (n < many && ids[n] !== b) n++; if (n === many) ids[many++] = b; has[n * 3 + q] += w; } }
        now++; one(lay(at(0, 0), at(1, 0), at(0, 1), 2), at(0, 0), at(1, 0), at(0, 1));
      })); };
  });
  let bodyN = null; const bodyWays = () => { if (bodyN) return bodyN; bodyN = new Float32Array(B.at.length); seen.forEach((ran[1] = (f, n) => { for (let k = 0; k < 3; k++) for (let e = 0; e < 3; e++) bodyN[B.tri[f + k] * 3 + e] += bodyWay[n * 9 + e]; })); return bodyN; }, sheetAt = (C, f, b, c, p, A, dd = cutAt(C, f, b, c)) => { const q = B.placed(B.tri[f], B.tri[f + 1], B.tri[f + 2], b, c); A.flag = (C.flag >> 6) << CORNER.clear; A.edge = dd * u; A.tone = C.tone(q[0], q[1], q[2], B.n, dd); A.tone2 = C.print ? C.print2.tone : C.trim ?? A.tone; A.matter = C.matter; A.print = C.print && !C.plain?.(q[0], q[1], q[2], B.n, dd) ? C.print : 0; A.psize = A.print ? C.print2.size : 0.04; return C.bare?.(q[0], q[1], q[2], B.n, dd) ? null : C.trim; };
  const skinM = layers.length ? MATTERS.indexOf(P.skin.matter) : 0, RANK = { skin: 0, cloth: 1, hair: 2, also: 3 }; layers.sort((a, b) => RANK[a.role] - RANK[b.role]);
  let under = 0; for (const L of layers) { L.over = under; if (L.role === "cloth") under++; if (art.flat) continue; const k = L.role === "also" ? Math.max(...[0, 1, 2].map((e) => L.box[1][e] - L.box[0][e])) / 30 : L.kind === "head" ? 0.011 : 0.02; L.cell = clamp(k, 0.004, 0.16) * (L.role === "also" ? 1 : Math.sqrt(u)); }
  const head = layers.find((L) => L.role === "skin" && L.kind === "head"), hairs = layers.filter((L) => L.role === "hair"), trunk = layers.find((L) => L.name === "body"), marks = got.layers.findIndex((L) => L.role === "mark");
  
  const locks = head && P.hair ? hairs.filter((h) => h.kind === "hair") : [], hairM = MATTERS.indexOf("hair"), brow = P.face ? eyesAt(P)[1] + 0.03 : -9,  bareFace = (p) => p[2] - headC[2] > 0.03 * HS && p[1] - headC[1] < brow * HS && Math.abs(p[0] - headC[0]) < 0.064 * HS, hair9 = locks.length ? hairWord(P, P.raw ?? {}, lacks9) : null, cut9 = locked(P, hair9) ? hairCut(P, hair9) : -1, grows = (p) => cut9 >= 0 && avatarScalp((p[0] - headC[0]) / HS, (p[1] - headC[1]) / HS - 0.015, (p[2] - headC[2]) / HS + 0.005, cut9, 0.5, 0.5) > 0.5, scalp = (p) => !bareFace(p) && (grows(p) || locks.some((h) => h.rounds(p) > (p[2] < headC[2] ? 0.3 : 0.45))), haired = (A) => { A.tone = P.hair.tone; A.tone2 = P.hair.tone; A.matter = hairM; A.print = 0; };
  if (locks.length) { const bare = head.attr; head.attr = (p, A, had) => { bare(p, A, had); if (scalp(p)) haired(A); }; head.paint = (A, p) => { if (scalp(p)) haired(A); }; }
  
  const round = hasHead ? headCore(P.head) : null;
  const skull = (p) => (round ? round(unplace(sk, BI.head, p)) * HS : 9); if (head) { const f = head.field; head.field = (p) => { const x = f(p); return x <= 0 ? x : Math.min(x, skull(p)); }; }
  
  let ox = NaN, oy = 0, oz = 0, ob = 0; const owner = (p) => { if (p[0] !== ox || p[1] !== oy || p[2] !== oz) { ox = p[0]; oy = p[1]; oz = p[2]; ob = ownerOf(p); } return ob; }, ownerOf = (p) => { const a = bodyD(p); if (head && p[1] > headC[1] - 0.2 * HS && skull(p) < a) return BI.head; if (!whole) return BI.chest; const f = seen[whole.face], s = 1 - whole.u - whole.v, c = s >= whole.u && s >= whole.v ? 0 : whole.u >= whole.v ? 1 : 2; return bone[B.tri[f + c]]; };
  const FY = rungs(J, HS), sy = (y) => carried(y, FY, STDY), fy = (y) => carried(y, STDY, FY);
  
  const NW = 32, ring = (o, X, Y, Z, mask) => {
    
    const list = [], rest = [], of = [], arm = (mask & M_ARMS) !== 0, trunk = (mask & M_TRUNK) !== 0; for (let n = 0; n < seen.length; n++) { const f = seen[n]; let k = 0, g = 0; for (let c = 0; c < 3; c++) { if ((mask >> bone[B.tri[f + c]]) & 1) k++; if ((M_ARMS >> bone[B.tri[f + c]]) & 1) g++; } if (k < 2 && (g > 1 || arm)) continue; const q = []; for (let c = 0; c < 3; c++) { const x = B.at[B.tri[f + c] * 3] - o[0], y = B.at[B.tri[f + c] * 3 + 1] - o[1], z = B.at[B.tri[f + c] * 3 + 2] - o[2]; q.push(x * X[0] + y * X[1] + z * X[2], x * Y[0] + y * Y[1] + z * Y[2], x * Z[0] + y * Z[1] + z * Z[2]); } if (k < 2 && !trunk) rest.push(q); else { list.push(q); of.push(n); } }
    
    const roots = []; for (let b = 1; b < PARTS; b++) if (!((mask >> b) & 1) && (mask >> HANGS[b]) & 1 && J[b]) { const q = v3.sub(J[b], o); roots.push([v3.dot(q, X), v3.dot(q, Y), v3.dot(q, Z)]); }
    const kept = new Map(), at = (yk) => { let R = kept.get(yk); if (R) return R; const r = new Float32Array(NW), cuts = [], more = [], far = new Float32Array(WAYS), face = new Int32Array(WAYS), y = yk / 500; kept.set(yk, (R = { r, cuts, more, far, face }));
      for (const q of rest) { if ((q[1] > y) === (q[4] > y) && (q[4] > y) === (q[7] > y)) continue; for (let k = 0; k < 3; k++) { const i = k * 3, j = ((k + 1) % 3) * 3; if (q[i + 1] > y === q[j + 1] > y) continue; const t = (y - q[i + 1]) / (q[j + 1] - q[i + 1]); more.push(q[i] + (q[j] - q[i]) * t, q[i + 2] + (q[j + 2] - q[i + 2]) * t); } }
      for (let w = 0; w < list.length; w++) { const q = list[w]; if ((q[1] > y) === (q[4] > y) && (q[4] > y) === (q[7] > y)) continue; const n = cuts.length; for (let k = 0; k < 3; k++) { const i = k * 3, j = ((k + 1) % 3) * 3; if (q[i + 1] > y === q[j + 1] > y) continue; const t = (y - q[i + 1]) / (q[j + 1] - q[i + 1]); cuts.push(q[i] + (q[j] - q[i]) * t, q[i + 2] + (q[j + 2] - q[i + 2]) * t); } for (let k = 0; k < 5; k++) { const x = cuts[n] + ((cuts[n + 2] - cuts[n]) * k) / 4, z = cuts[n + 1] + ((cuts[n + 3] - cuts[n + 1]) * k) / 4, b = ((Math.floor((Math.atan2(x, z) / (2 * Math.PI)) * NW + 0.5) % NW) + NW) % NW, l = Math.hypot(x, z); if (l > r[b]) r[b] = l; }
        
        { const x0 = cuts[n], z0 = cuts[n + 1], x1 = cuts[n + 2], z1 = cuts[n + 3], a0 = Math.atan2(x0, z0) * TURN; let d = Math.atan2(x1, z1) * TURN - a0; if (d > WAYS / 2) d -= WAYS; else if (d < -WAYS / 2) d += WAYS; const from = Math.min(a0, a0 + d), to = Math.max(a0, a0 + d); for (let k = Math.ceil(from); k <= to; k++) { const e = k & (WAYS - 1), wx = SINS[e], wz = SINS[(e + WAYS / 4) & (WAYS - 1)], s0 = x0 * wz - z0 * wx, s1 = x1 * wz - z1 * wx, t = s0 === s1 ? 0 : s0 / (s0 - s1), l = (x0 + (x1 - x0) * t) * wx + (z0 + (z1 - z0) * t) * wz; if (l > far[e]) { far[e] = l; face[e] = of[w]; } } } }
      const open = []; if (cuts.length) for (let k = 0; k < NW; k++) if (r[k] === 0) open.push(k);
      if (open.length) for (let it = 0; it < NW && r.some((v) => v === 0); it++) { const s = r.slice(); for (let k = 0; k < NW; k++) if (s[k] === 0) { const a = s[(k + NW - 1) % NW], c = s[(k + 1) % NW]; r[k] = a && c ? Math.min(a, c) : a || c; } }
      if (open.length) for (const q of roots) if (Math.abs(q[1] - y) < 0.06 * u) { const l = Math.hypot(q[0], q[2]), b0 = (Math.atan2(q[0], q[2]) / (2 * Math.PI)) * NW; for (const k of open) if (Math.abs(((k - b0 + 1.5 * NW) % NW) - NW / 2) < NW / 8) r[k] = Math.max(r[k], l); }
      return R; };
    
    const rim = (way, y) => {
      const { r, cuts, more, far, face } = at(Math.round(y * 500)), l = Math.sqrt(way[0] * way[0] + way[2] * way[2]) || 1, wx = way[0] / l, wz = way[2] / l, turn = Math.atan2(wx, wz), b = turn * TURN, b0 = Math.floor(b), f0 = far[b0 & (WAYS - 1)], f1 = far[(b0 + 1) & (WAYS - 1)]; if (f0 > 0 && f1 > 0) { rim.face = face[(b - b0 < 0.5 ? b0 : b0 + 1) & (WAYS - 1)]; return f0 + (f1 - f0) * (b - b0); }
      rim.face = -1; const meets = (cuts) => { let far = 0; for (let k = 0; k < cuts.length; k += 4) { const s0 = cuts[k] * wz - cuts[k + 1] * wx, s1 = cuts[k + 2] * wz - cuts[k + 3] * wx; if (s0 > 0 === s1 > 0) continue; const t = s0 / (s0 - s1), e = (cuts[k] + (cuts[k + 2] - cuts[k]) * t) * wx + (cuts[k + 1] + (cuts[k + 3] - cuts[k + 1]) * t) * wz; if (e > far) far = e; } return far; };
      const own = meets(cuts); if (own > 0 || !cuts.length) return own; const a = (turn / (2 * Math.PI)) * NW, i = Math.floor(a), t = a - i, near = r[((i % NW) + NW) % NW] * (1 - t) + r[(((i + 1) % NW) + NW) % NW] * t; return clamp(meets(more), near, 1.5 * near);
    }; rim.face = -1; return rim;
  };
  const shod = (p) => { bodyD(p); if (!whole || !B.shod) return false; const f = seen[whole.face]; return B.shod[B.tri[f]] + B.shod[B.tri[f + 1]] + B.shod[B.tri[f + 2]] > 1; };
  
  const under9 = (p) => { if (!B.made) return null; bodyD(p); if (!whole) return null; const f = seen[whole.face], i = B.made[B.tri[f]]; return i && B.made[B.tri[f + 1]] && B.made[B.tri[f + 2]] ? layers.find((L) => L.of === i) ?? null : null; };
  
  const shoes = layers.filter((L) => L.kind === "shoe"), helm = layers.find((L) => L.shut), order = layers.slice().reverse(), tmpA = A0(), SK = numbers(P, F);
  
  
  const room = { far: 0, asked: false };
  function at(p, grows = 0, only = null, of = order) {
    
    const far = typeof grows === "function" ? grows.reach || 0 : Math.max(grows, 0);
    const px = p[0], py = p[1], pz = p[2]; room.far = 0; if (py < 0 && !sk.stance) return null;   
    let free = 9;
    for (let n = 0; n < of.length; n++) {
      let L = of[n]; const lo = L.box[0], hi = L.box[1], gap = Math.max(lo[0] - px, px - hi[0], lo[1] - py, py - hi[1], lo[2] - pz, pz - hi[2]) - far; if (gap > 0) { if (gap < free) free = gap; continue; }
      
      const s = L.seen, dx = px - s[0], dy = py - s[1], dz = pz - s[2]; if (s[3] > far) { const left = s[3] - Math.sqrt(dx * dx + dy * dy + dz * dz) - far; if (left > 0) { if (left < free) free = left; continue; } }
      
      const skin = L.role === "skin", said = skin && typeof grows === "function" ? grows(L) : 0; if (said === null) continue; if (only && !only(L)) { if (room.asked) { const x = L.least(p) - far; if (x < free) free = x; } continue; }
      const grow = typeof grows !== "function" ? grows : skin ? said : grows(L); if (grow === null) continue;
      const x = L.field(p); if (L.role !== "cloth" || !L.cuts.length) { s[0] = px; s[1] = py; s[2] = pz; s[3] = L.role === "cloth" ? x - WITHIN * u : x; } if (x > grow) { const left = x - grow; if (left < free) free = left; continue; }
      
      const worn9 = L === trunk || L.cuts?.length ? under9(p) : null; if (worn9 && (L === trunk || worn9.over > L.over)) { L = worn9; L.field(p); } else if (L === head && helm) { L = helm; L.field(p); } else if (L === trunk && shod(p)) { let near = 9; for (const o of shoes) { const x = o.near(p); if (x < near) { near = x; L = o; } } L.field(p); }
      L.attr(p, tmpA, true);
      const bare = L.role === "skin" && !L.joined, tn = SK ? overAt(p, printed(tmpA), bare, L) : printed(tmpA);
      return { layer: L, role: L.role, name: L.name, tone: tn, base: tmpA.tone, matter: MATTERS[tmpA.matter], face: (tmpA.flag & 63) === CORNER.skin, joined: !!L.joined, edge: tmpA.edge, print: tmpA.print ? { kind: PRINTS[tmpA.print], tone: tmpA.tone2, size: tmpA.psize } : null };   
    }
    room.far = free; return null;
  }
  
  function overAt(p, tone, bare, L) {
    if (MATTERS[tmpA.matter] === "hair" && P.hair && L.role === "hair" && L.kind !== "beard") { const h = [0, 1, 2].map((i) => (p[i] - headC[i]) / HS); return dyedAt(SK, hairOf(L), tone, h[0], h[1], h[2]); }
    if (!bare && !SK.subarray(0, OVERS * 8).some((v, i) => i % 8 === 7 && (v & 1) === 1)) return tone; const b = owner(p), onHead = b === BI.head, mq = OVERS * 8 + LOOKN * 8, h = onHead ? [0, 1, 2].map((i) => (p[i] - headC[i]) / HS) : null;
    const q = onHead ? [3, h[0] >= 0 ? 1 : -1, Math.atan2(h[0], h[2]) * 0.09, 1.595 + h[1]] : avatarOnBody((M_ARMS >> b) & 1, (M_LEGS >> b) & 1, p[0], p[1], p[2], SK[mq], SK[mq + 1], SK[mq + 2], SK[mq + 3], SK[mq + 4], SK[mq + 5], SK[mq + 6], SK[mq + 7], 1);
    const t = skinnedAt(SK, tone, q[0], q[1], q[2], q[3], bare ? 0 : L.role === "hair" ? 1.25 : 1, bare || onHead ? null : p); return bare && onHead && h[2] > 0 ? paintedAt(SK, t, h[0] * 1500, (h[1] - (P.face ? eyesAt(P)[1] : 0)) * 1450 - 8) : t;
  }
  
  const said = (L, p) => { L.attr(p, tmpA); return { layer: L, role: L.role, name: L.name, tone: tmpA.tone, base: tmpA.tone, matter: MATTERS[tmpA.matter], face: false, joined: false, print: null }; }; function corner(v) { return [-d[v * SAYS] * TALL, (d[v * SAYS + 1] + 0.5) * TALL, -d[v * SAYS + 2] * TALL]; }
  
  function printed(A) { if (!A.print) return A.tone; const k = avatarPrint(A.print, A.u / A.psize, A.v / A.psize, 0.001); return k <= 0 ? A.tone : k >= 1 ? A.tone2 : mix8(A.tone, A.tone2, k); }
  
  const shaded = (p, L) => { let x = L === trunk ? L.near(p) : Math.max(0, bodyD(p)); if (head) x = Math.min(x, L === head ? L.near(p) : Math.max(0, head.field(p))); for (const o of hairs) if (p[1] > o.box[0][1] - 0.05) x = Math.min(x, o.near(p)); return L === trunk || L === head || hairs.includes(L) ? x : Math.min(x, L.near(p)); };
  return { P: own ? { ...P, hide: [...hide], face: null } : P,  faceSaid: P.face, sk, u, J, joints: F.joints, layers, room,  studs: got.studs.flatMap((s) => { const on = layers.find((L) => L.of === s.on); return on ? [{ ...s, on }] : []; }), marks: marks < 0 ? [] : rows[marks],  placed: got.placed ?? [], d, limbs: B, sheetAt,  flesh: { at: bodyAt, bone: Uint8Array.from(seen, (f) => bone[B.tri[f]]), seen, ways: bodyWays, cutAt }, over: SK && ((p, tone, of, bare, L) => { tmpA.matter = of.matter; return overAt(p, tone, bare, L); }), done: () => worn && handsBack(m, worn), reads, said, corner, at, order, owner, inside: bodyD,  under: (p, n) => body().ask(p[0], p[1], p[2], n), skull, ring, shaded, face: F.face, glance: () => F.glance, headC, headS: HS, sy, fy, hide, hasHead, place: (b, p) => place(sk, BI[b], p), fromHead: (p) => place(sk, BI.head, p), top: place(sk, BI.head, [0, TALL, 0])[1], A0 };
}

const WORN = { 0: 0, 2: 1, 3: 1, 4: 2, 5: 2, 17: 3, 15: 4, 16: 5 }, THINGS = [["skin", "head"], ["hair", "hair"], ["also", "hat"], ["hair", "beard"], ["cloth", "skirt"], ["cloth", "cape"]];
function farOff(P, G) {
  const rows = [], on = [], layers = [{ role: "skin", kind: "", name: "body", clear: P.skin.clear }], its = [], beast = headLike(P.raw) !== null; let now = 0;
  
  const starts = (role, kind, w) => { const L = { role: !w && beast ? "also" : role, kind, name: kind, clear: w ? 0 : P.skin.clear, ...(role === "cloth" ? { wear: P.wear.findLast((g) => g.kind === kind) ?? P.wear.findLast((g) => g.kind === "top") ?? {} } : { word: true, rides: BI.head }) }; layers.push(L); if (role === "cloth") layers.push({ ...L, sewn: true }); return layers.indexOf(L); };
  const F = asDressed(figure(P, G)); onBones({ dye: () => {}, part: (part) => { const w = WORN[part]; now = w === undefined ? 0 : (its[w] ??= starts(...THINGS[w], w)); }, vertex: (...a) => { on.push(now); rows.push(a); } }, P, JSON.stringify(P.raw), G);
  
  const n = on.length, d = new Float64Array(n * SAYS), at = new Float32Array(n * 3), bones = new Uint8Array(n * 4), weights = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const a = rows[i], o = i * SAYS; for (let k = 0; k < 17; k++) d[o + k] = a[k]; for (let k = 0; k < 8; k++) d[o + 19 + k] = a[17 + k]; d[o + 29] = 255; at[i * 3] = -a[0] * TALL; at[i * 3 + 1] = (a[1] + 0.5) * TALL; at[i * 3 + 2] = -a[2] * TALL; for (let k = 0; k < 4; k++) { bones[i * 4 + k] = a[17 + k]; weights[i * 4 + k] = a[21 + k]; } }
  return { d, n, on: Uint16Array.from(on), cuts: [], studs: [], layers, body: { at, tri: Uint32Array.from(on.keys()).filter((i) => on[i] === 0), bones, weights, shows: new Uint8Array(n).fill(1), toned: true }, who: F, P };
}

;$run.rule=2;$module("avatar/layers.js",$m,{});
