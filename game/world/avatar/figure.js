import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./figure.js";$run.rule=3;


import { read, faceBlock, hashOf, unpack8, FI, FACE_BIT, BI, BONES, NB, HANGS, MARK_ON, toneOn, MATTER as M, PRINTS, TALL, TRIM, shares, clamp, pack8, smooth } from "./person.js";
import { FACED, beardOf } from "./words.js";

import * as person9 from "./person.js";
import * as words9 from "./words.js";
import { blocksOf } from "./font.js";
import { person } from "./layers.js";
import { SAYS } from "./dressed.js";
import { fewer } from "./fewer.js";
import { avatarPlain, avatarPrint, avatarHash, avatarBlot, avatarStar, avatarHeart, avatarFlower } from "./prints.js";
import { RIGGED, hangsOn, softens } from "./soft.js";
import { jointOf } from "./limbof.js";
import { markAt, markInSquares, markTakes } from "./marks.js";
import { markSquare, markSquares } from "./marksquares.js";
import { stoodIn } from "./plans.js";
import { aparts, pixelLab, pixelRgb, pixelTone, CLOTH, SKIN, HAIR, GLOW } from "./inks.js";
import { listed as boned } from "../motion/skin.js";
import { SENDS } from "./corner.js";
void boned;
export { tables } from "./layers.js";

export const TALLS = 96, SIDE = 156, FOOT = 16, RES = 4, SLOTS = 6, ACROSS = 3;

export const DOWN = SLOTS / ACROSS, CELLS = SIDE * SIDE, PLACE = 2147482000, AWAY = 255;
const FACES = 3500;

let rowed = null, ran = []; const rests = () => rowed?.buffer.transfer?.(0);


const NARROW = [0.744, 0.848, 1], LOW = [0.925, 0.98, 1], manly = (P) => +(P.face?.kind === "man"), whose = (P) => (words9.facedOf?.(words9.headLike?.(P.raw ?? P)) ? 2 : manly(P)), headed = (P) => { P.head.wide *= NARROW[whose(P)]; P.head.long *= LOW[whose(P)]; return P; };



const GROWS = [28, 28, 28, 28, 24, 16, 16, 4];
export const schema = { of: "thing", drawn: "text", home: "bool", head: "u8", seat: "u16", slot: "u8", across: "f32", along: "f32", rim: "u32", lens: "u32", beard: "u32", kinds: "u8", dark: "u32", iris: "u32", white: "u32", lid: "u32", brow: "u32", lip: "u32", half: "u32", under: "u32", deep: "u32", own: "u32", lipSmall: "u32", halfSmall: "u32" };


const mixed = (a, b, t) => { const p = pixelLab(a[0], a[1], a[2]), q = pixelLab(b[0], b[1], b[2]); return pixelRgb(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t); };
const faced = (P, kinds) => {
  const f = faceBlock(P), of = (t) => unpack8(t).map((v) => v / 255), lab = (t) => pixelLab(t[0], t[1], t[2]), skin = P.skin?.tone?.length===3 ? Array.from(P.skin.tone,v=>v/255) : of(f[FI.skinTone]), iris = of(f[FI.iris]), il = lab(iris), bl = lab(of(f[FI.browTone])), ml = lab(of(f[FI.mouthTone])), L = lab(skin)[0], pale = L > 0.55, glow = (f[FI.bits] & FACE_BIT.glow) !== 0, woman = (kinds & 1) !== 0;
  const [deep, under, own] = [1, 2, 3].map((k) => pixelTone(skin[0], skin[1], skin[2], SKIN, k)), lit = 0.18 + 0.81 * ml[0], dim = f[FI.lips] > 0.4 ? lit : Math.min(lit, 0.01 + 0.81 * L), lip = pixelRgb(dim, (ml[1] * 1.1 * dim) / lit, (ml[2] * 1.1 * dim) / lit), lipSmall = mixed(lip, own, 0.3);
  const dark = glow ? iris : pixelRgb(pale ? 0.22 : 0.14, il[1] * 0.6, il[2] * 0.6), brow = pixelRgb(clamp(bl[0], 0.15, Math.max(L - 0.15, 0.15)), bl[1], bl[2]), beard = of(P.beard ? pack8(P.beard.tone) : 0);
  const is = { dark, iris: glow ? iris : kinds & 64 ? dark : pixelRgb(clamp(il[0] * 0.9, 0.2, 0.52), il[1] * 1.2, il[2] * 1.2), white: mixed([0.988, 0.976, 0.957], skin, pale ? 0.14 : 0.26), lid: woman && !(kinds & 128) ? mixed(dark, skin, 0.2) : mixed(under, dark, 0.2), brow: woman ? mixed(brow, skin, 0.25) : brow, lip, half: mixed(lip, own, 0.4), under, deep: mixed(under, deep, 0.6), own, beard: pixelTone(beard[0], beard[1], beard[2], HAIR, 2), lipSmall, halfSmall: mixed(lipSmall, own, 0.4) };
  for (const n in is) is[n] = pack8(is[n].map((v) => clamp(v) * 255 + 0.5)); return is;
};

export const headOf = (P) => { const G = P.face?.glasses, man = manly(P), is = whose(P), kinds = (P.face && !man ? 1 : 0) | (P.face?.age >= 55 ? 2 : 0) | (GROWS[beardOf(P)] ?? 0) | (P.face && words9.hides?.(P, unpack8(faceBlock(P)[FI.mouthTone])) ? 32 : 0) | (is === 2 ? 64 : 0) | (P.child ? 128 : 0); return { across: Math.fround(P.head.wide * NARROW[is]), along: Math.fround(P.head.long * LOW[is]), rim: G ? pack8(G.tone) + 1 : 0, lens: G && G.clear < 0.5 ? pack8(G.lens) + 1 : 0, kinds, ...faced(P, kinds) }; };
export const local = true;
export const pointerEvents = "none";
export const bounds = 4;
export const lods = [1];
export const pipeline = { cullMode: "none" };
export const attributes = { normal: "snorm8x4", tone: "unorm8x4", tone2: "unorm8x4", spec: "uint8x4", print: "float16x2", bones: "uint8x4", weights: "unorm8x4" };

export const TRUNK = 1, HEAD = 2, ARM = 3, HAND = 4, LEG = 7, FOOT_ = 8, HANGS_ = 11, LOCKS = 12, HAT = 13, WORN = 14, HELD = 15,  CAP = 16;

export const SIGN = 15;

const AHEAD = 0, EVEN = 5, SHOULDER = 0.06, GROUP = BONES.map((b) => { const r = b.startsWith("right") ? 1 : 0; return b === "head" ? HEAD : /Arm/.test(b) ? ARM + 2 * r : /Hand|Thumb|Index|Middle|Ring|Little/.test(b) ? HAND + 2 * r : /Leg/.test(b) ? LEG + 2 * r : /Foot/.test(b) ? FOOT_ + 2 * r : TRUNK; });  for (let b = NB; b < RIGGED; b++) GROUP[b] = GROUP[jointOf(b)] ?? [ARM, ARM + 2][[BI.leftLowerArm, BI.rightLowerArm].indexOf(hangsOn(b))];
const BOTH = /cape|veil|skirt|top/, WRAPS = /skirt|top/, sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };



export const ONE = 1, CLEAR = 2, UNDER = 4, MARKS = 8, FACE = 4, STRAIGHT = 64, IS = 128;
const TRIMMED = 255, FOLDS = 1.1,  SAID = [0, 1, 2, 7, 8, 9, 10, 11, 12, 13, 14, 29, 30];
export const markOf = (g) => (hashOf(g.drawn) + 2 * g.head + g.home) & 32767;
export const mesh = (m, lod, thing) => {
  const g = thing["avatar/figure"]; if (!g.drawn) return; form(m, g.drawn, g); const k = markOf(g);
  for (const [x, y] of [[0, 0], [1.5, 0], [0, 1.5]]) m.vertex(0, 0, 0, 0, 0, 1, 1, (k & 127) / 255, (k >> 7) / 255, 0, IS / 255, 0, 0, 0, 0, 0, 0, 1, MARKS, x, y, 0, 0, 0, 0, 1, 0, 0, 0);
};

export function form(m, text, a, how = body()) {
  const P = headed(read(text, how)), who = person(m, P, { body: how, home: a.home, head: a.head, lost: a.lost ?? 0, lod: 3, flat: true, squares: true }, 3), d = who.d, J = who.J, A = who.A0(), c = TALL / TALLS, u = who.u, give = who.sk.stance ? null : softens(P, who.sk), out = stoodIn(m, who.sk, hangsOn, 21), given = { b: [0, 0, 0, 0], w: [0, 0, 0, 0] };
  
  const solid = (L) => !person9.held(P) && (L.role === "skin" || (who.hide.has("head") && BONES[L.rides] === "head"));
  const sure = person9.surely?.(P) ?? false, own9 = whose(P) === 2, legs = P.wear.some((w) => w.kind === "legs" && !w.under), told = person9.held(P) && P.skin.matter === "skin" ? aparts(P.skin.tone) : null, straight = !!P.hair && !/curl|coil|afro|locs|braid|fade|buzz/.test(`${P.hair.kind} ${P.hair.like}`), hip = J[BI.hips][1], [armX, armY] = J[BI.leftUpperArm] ? [Math.abs(J[BI.leftUpperArm][0]), J[BI.leftUpperArm][1]] : [9, 0];
  const ends = BONES.map((n, b) => { const j = J[b]; if (!j) return null; const kid = BONES.findIndex((k, i) => HANGS[i] === b && J[i] && /Arm|Leg|Hand|Foot/.test(k)); return /Hand$/.test(n) ? [j[0] + Math.sign(j[0]) * 0.1, j[1] - 0.1, j[2]] : /Foot/.test(n) ? [j[0], j[1] - 0.05, j[2] + 0.12] : kid < 0 ? j : J[kid]; });
  
  const F = [], signs = [], Ls = [...who.layers, { role: "mark", kind: "", mark: true, rows: who.marks }], of = new Int32Array(16384); let X = new Float64Array(1 << 19), n = 0, slot = 0;
  const seek = (p, li) => { const x = Math.round(p[0] * 1e4), y = Math.round(p[1] * 1e4), z = Math.round(p[2] * 1e4); X[5] = (((x + 32768) * 65536 + y + 32768) * 65536 + z + 32768) * 16 + li; return of[(slot = (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ (z * 16 + li)) & 16383)] - 1; }, say = (tone, tone2, matter, print, per, flags, face, edge) => { X[6] = matter; X[7] = print; X[11] = edge; X[12] = per; X[13] = flags; X[14] = face; for (let e = 0; e < 3; e++) { X[8 + e] = tone[e]; X[15 + e] = tone2[e]; } };
  const corner = (la, li, g, p, w, y, B, bo, W, wo, o = -1, first = seek(p, li)) => {
    for (let i = first; i >= 0; i = X[32 * i + 32]) { const q = 32 * i + 32; if (X[q + 5] === X[5] && X[q + 3] === g && X[q + 6] === X[y + 6] && X[q + 7] === X[y + 7] && X[q + 8] === X[y + 8] && X[q + 9] === X[y + 9] && X[q + 10] === X[y + 10]) { X[q + 21] += w[0]; X[q + 22] += w[1]; X[q + 23] += w[2]; return i; } }
    const q = 32 * ++n; if (q + 64 > X.length) { const t = new Float64Array(2 * q + 64); t.set(X); X = t; } X[q] = first; X[q + 1] = o; X[q + 2] = la; X[q + 3] = g; X[q + 4] = li; X[q + 5] = X[5]; for (let e = 6; e < 18; e++) X[q + e] = X[y + e]; for (let e = 0; e < 3; e++) { X[q + 18 + e] = p[e]; X[q + 21 + e] = w[e]; } for (let e = 0; e < 4; e++) { X[q + 24 + e] = B[bo + e]; X[q + 28 + e] = W[wo + e]; } return (of[slot] = n) - 1;
  };
  const ridden = (list) => { list.sort((x, y) => y[1] - x[1] || x[0] - y[0]); const s = list.slice(0, 4).reduce((t, x) => t + x[1], 0) || 1; return [[0, 1, 2, 3].map((e) => list[e]?.[0] ?? 0), [0, 1, 2, 3].map((e) => (list[e] ? list[e][1] / s : 0))]; };
  
  const kindOf = (L) => ({ hair: L.role === "hair", also: L.role === "also", held: L.kind === "held" || /Hand$/.test(BONES[L.rides] ?? ""), shoe: /shoe/.test(L.kind), cape: /cape|veil/.test(L.kind), hangs: L.role === "cloth" && BOTH.test(L.kind) && !L.wear?.leg, none: L.role === "cloth" ? TRUNK : LOCKS }),  groupOf = (as, b0, b1, b2, matter, x, y) => { let g = GROUP[b0 === b1 || b0 === b2 ? b0 : b1 === b2 ? b1 : b0] ?? as.none; if ((g === ARM || g === ARM + 2) && (Math.abs(x) - armX - y + armY) * Math.SQRT1_2 < SHOULDER * u) g |= CAP; if (as.hair || matter === M.hair) return LOCKS; if (as.also) return as.held ? HELD : g === HEAD ? HAT : as.shoe ? g : WORN; return as.cape ? WORN : as.hangs && (g < ARM || (g > HAND + 2 && g < CAP)) && y < hip - 0.02 ? HANGS_ : g; };
  const ps = [0, 1, 2].map(() => [0, 0, 0]), bn = [0, 0, 0], N = [0, 0, 0], mid = [0, 0, 0], heaviest = (w, o = 0) => { let e = 0; for (let k = 1; k < 4; k++) if (w[o + k] > w[o + e]) e = k; return e; }, same = (a, b) => { for (let e = 0; e < 13; e++) if (d[a + SAID[e]] !== d[b + SAID[e]]) return false; return true; };
  const lately = Array.from({ length: 8 }, () => ({ C: null, f: -1, q0: null, q1: null, q2: null, g: 0, said: new Float64Array(12) })); let turn = 0;
  const cased = Ls.some((L) => L.made);
  Ls.forEach((ran[0] = (L, at) => {
    
    if (L.name === "lenses" || L.name === "glasses") return; const li = Math.min(at, SIGN - 1), face = L.kind === "beard" ? FACE : 0, ofHead = L.kind === "head" && (L.role === "skin" || FACED[L.name] !== undefined), as = ofHead ? { ...kindOf(L), also: false } : kindOf(L), close = L.role === "cloth" || (L.role === "also" && /shoe|neck|waist|shoulder|wrist|back/.test(L.kind)) ? (!legs && /shoe|socks/.test(L.kind) ? 0.18 : sure && legs && (/shoe|waist/.test(L.kind) || L.kind === "belt") ? -1 : L.role === "also" || /shoe|socks|gloves|belt|band/.test(L.kind) ? 0.17 : 0) : -1;
    
    const tied9 = L.kind === "necktie" ? Ls.findLastIndex((q, i) => i < at && q.role === "cloth" && q.kind === "top") : at, out9 = !person9.held(P) && L.role === "cloth" && (L.kind === "top" || L.kind === "necktie") && Ls.some((q, i) => i < tied9 && q.role === "cloth" && (q.kind === "top" || q.wear?.straps?.length > 0)) ? c : 0;
    const says = (trim, p, edge) => {
      if (L.paint) L.paint(A, p); const skin = L.role === "skin" && !L.joined; let tone = A.tone; if (who.over) tone = who.over(p, tone, A, skin, L); const hair = A.matter === M.hair; let tone2 = A.tone2, flags = 0; const print = trim ? TRIMMED : A.print;
      if (told && !skin && !hair) { const q = told(tone, close, L); tone = q.tone; flags = q.flags; if (print) { const p = told(tone2, close, L); tone2 = p.tone; flags |= p.flags; } }
      say(ofHead && skin && !hair && P.skin.matter === "skin" ? P.skin.tone : tone, tone2, A.matter, print, clamp(Math.round(A.psize / c), 3, 40), flags, ofHead && !hair ? FACE : face, edge);
    };
    L.rows.forEach((ran[1] = (v) => {
      
      if (cased && L.role === "skin" && L.kind !== "head" && [0, 1, 2].every((k) => d[(v + k) * SAYS + SAYS - 1] % 0.25 > 0)) return;
      const x = (-TALL * (d[v * SAYS] + d[(v + 1) * SAYS] + d[(v + 2) * SAYS])) / 3, y = TALL * ((d[v * SAYS + 1] + d[(v + 1) * SAYS + 1] + d[(v + 2) * SAYS + 1]) / 3 + 0.5);
      for (let k = 0; k < 3; k++) { const o = (v + k) * SAYS, p = ps[k]; p[0] = -d[o + 3] * out9 - d[o] * TALL; p[1] = (d[o + 1] + 0.5) * TALL + d[o + 4] * out9; p[2] = -d[o + 5] * out9 - d[o + 2] * TALL; bn[k] = d[o + 19 + heaviest(d, o + 23)]; }
      for (let k = 0; k < 3; k++) {
        
        const o = (v + k) * SAYS, l = Math.sqrt(d[o + 3] * d[o + 3] + d[o + 4] * d[o + 4] + d[o + 5] * d[o + 5]) || 1, first = seek(ps[k], li); let trim = false, q = 32 * first + 32; while (q > 0 && !(X[q + 2] === at && X[q + 1] >= 0 && same(X[q + 1], o))) q = 32 * X[q] + 32;
        if (q === 0) { if (L.mark) { A.tone2 = A.tone = [0, 1, 2].map((e) => Math.round(d[o + 7 + e] * 255)); A.print = 0; A.psize = 0.04; A.matter = Math.round(d[o + 10] * 255); A.edge = 9; } else trim = who.reads(L, v + k, A); says(trim, ps[k], A.edge); }
        N[0] = -d[o + 3] / l; N[1] = d[o + 4] / l; N[2] = -d[o + 5] / l; F.push(corner(at, li, groupOf(as, bn[0], bn[1], bn[2], X[q + 6], x, y), ps[k], N, q, d, o + 19, d, o + 23, o, first));
      }
    }));
    let g = 0; const cut = (C, f, q0, q1, q2, dd) => { for (let e = 0; e < 3; e++) mid[e] = (q0.p[e] + q1.p[e] + q2.p[e]) / 3; says(who.sheetAt(C, f, (q0.b + q1.b + q2.b) / 3, (q0.c + q1.c + q2.c) / 3, mid, A, dd), mid, A.edge); g = groupOf(as, q0.bones[heaviest(q0.w)], q1.bones[heaviest(q1.w)], q2.bones[heaviest(q2.w)], X[6], mid[0], mid[1]); const h = lately[(turn = (turn + 1) & 7)]; h.C = C; h.f = f; h.q0 = q0; h.q1 = q1; h.q2 = q2; h.g = g; for (let e = 0; e < 12; e++) h.said[e] = X[6 + e]; return X[8] + 1024 * (X[9] + 1024 * (X[10] + 1024 * (X[7] + 256 * (X[13] + 256 * g)))); }, lays = (x) => { X[11] = x.e; X[14] = 0; F.push(corner(at, li, g, out9 ? x.p.map((v, e) => v + x.n[e] * out9) : x.p, x.n, 0, x.bones, 0, x.w, 0)); };
    
    L.faces?.(c, (ran[2] = (C, f, q0, q1, q2) => { let h = null; for (const x of lately) if (x.q0 === q0 && x.q1 === q1 && x.q2 === q2 && x.f === f && x.C === C) h = x; if (h === null) cut(C, f, q0, q1, q2); else { g = h.g; for (let e = 0; e < 12; e++) X[6 + e] = h.said[e]; } lays(q0); lays(q1); lays(q2); }), cut);
  }));
  
  
  const those = (ran[3] = (g) => { const l = []; for (let q = 32; q <= 32 * n; q += 32) if (X[q + 3] === g) l.push(q); return l; }), LM = Ls.push({ role: "also", kind: "mark", clear: 0 }) - 1, squares = (wide, tall, on, tone, g, bone, s, at) => { const put = (col, row, low) => corner(LM, SIGN, g, at(col, row, low), [0, 0, s], 0, [bone, 0, 0, 0], 0, [1, 0, 0, 0], 0); say(tone, tone, M.cloth, 0, 8, 0, 0, 9); for (let row = 0; row < tall; row++) for (let col = 0; col < wide; col++) if (on(col, row)) { const a = put(col, row, 1), b = put(col + 1, row, 1), e = put(col + 1, row, 0); signs.push(a, b, e, a, e, put(col, row, 0)); } };
  { const cloth = P.wear.filter((w) => w.kind === "top" && !w.under).pop()?.tone, trunk = those(TRUNK).filter((v) => Ls[X[v + 2]].role === "cloth");
    for (const K of P.marks) {
      const B = K.letters && (K.on === "back" || K.on === "chest") && (K.side === "front" || K.side === "back") ? blocksOf(K.letters.chars) : null; if (!B || !trunk.length || !cloth) continue;
      
      const mates = P.marks.filter((o) => o !== K && o.letters && o.side === K.side && (o.on === "back" || o.on === "chest")).map((o) => blocksOf(o.letters.chars)).filter(Boolean), pair = mates.some((o) => o.name !== B.name);
      const s = K.side === "front" ? 1 : -1, cs = (B.wide > 7 ? 1 : 2) * c; let lo = 9, hi = -9; for (const v of trunk) { lo = Math.min(lo, X[v + 19]); hi = Math.max(hi, X[v + 19]); }
      const cy = lo + (B.name ? (pair ? 0.82 : 0.68) : pair ? 0.4 : K.side === "front" ? 0.58 : 0.56) * (hi - lo), hw = (B.wide * cs) / 2, hh = 2.5 * cs; let z = -9; for (const v of trunk) if (Math.abs(X[v + 18]) < hw + 0.02 && Math.abs(X[v + 19] - cy) < hh + 0.02) z = Math.max(z, s * X[v + 20]); if (z < -8) continue;
      squares(B.wide, 5, B.on, toneOn(K.letters.tone, cloth), TRUNK, BI.chest, s, (col, row, low) => [s * (col - B.wide / 2) * cs, cy + (2.5 - row) * cs - low * cs, s * (z + 0.012)]);
    } }
  
  {  let high = null; const limb = (g) => g >= ARM && g <= FOOT_ + 2, rowsOf = () => { const R = []; for (let q = 32; q <= 32 * n; q += 32) { const g = X[q + 3], role = Ls[X[q + 2]].role; if ((role === "cloth" || role === "skin") && g !== HEAD && g !== LOCKS) (R[Math.max(0, Math.floor(X[q + 19] / c))] ??= []).push(q); } return R; }, nets = (O, U, W, N, x0, y1, wide, tall, deep, of) => { const R = wide + 1, z = new Float32Array(R * (tall + 1)).fill(-9), by = new Int32Array(z.length), all = (f) => { for (let j = 0; j <= tall; j++) for (let i = 0; i <= wide; i++) f(j * R + i, i, j); };
      const far = Math.hypot(wide, tall) / 2 + 2, mid = O[1] / c + (U[1] * (x0 / c + wide / 2) + W[1] * (y1 / c - tall / 2)), reach = far * Math.hypot(U[1], W[1]) + (deep / c) * Math.abs(N[1]); high ??= rowsOf(); for (let h9 = Math.max(0, Math.floor(mid - reach)); h9 <= mid + reach; h9++) for (const q of high[h9] ?? []) { const g = X[q + 3]; if ((limb(of) ? (g & (CAP - 1)) !== of : limb(g)) || X[q + 21] * N[0] + X[q + 22] * N[1] + X[q + 23] * N[2] <= 0) continue; const dx = X[q + 18] - O[0], dy = X[q + 19] - O[1], dz = X[q + 20] - O[2], h = dx * N[0] + dy * N[1] + dz * N[2]; if (h > deep || h < -deep) continue; const x = (dx * U[0] + dy * U[1] + dz * U[2] - x0) / c, y = (y1 - dx * W[0] - dy * W[1] - dz * W[2]) / c; if (x < -1 || y < -1 || x > wide + 1 || y > tall + 1) continue; for (let j = Math.max(0, Math.ceil(y - 1)); j <= Math.min(tall, y + 1); j++) for (let i = Math.max(0, Math.ceil(x - 1)); i <= Math.min(wide, x + 1); i++) if (h > z[j * R + i]) { z[j * R + i] = h; by[j * R + i] = q; } }
      for (let go = true; go; ) { go = false; const had = []; all((k, i, j) => { if (by[k]) return; for (const [a, b] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) if (a >= 0 && b >= 0 && a <= wide && b <= tall && by[b * R + a]) { had.push([k, b * R + a]); return; } }); for (const [k, f] of had) { z[k] = z[f]; by[k] = by[f]; go = true; } }
      return by[0] ? (i, j, g) => { const k = j * R + i, q = by[k], x = x0 + i * c, y = y1 - j * c; return corner(LM, SIGN, g ?? X[q + 3], [0, 1, 2].map((e) => O[e] + U[e] * x + W[e] * y + N[e] * (z[k] + 0.012)), N, 0, X, q + 24, X, q + 28); } : null; };
    const lays = (put, i, j, g) => { const a = put(i, j + 1, g), b = put(i + 1, j + 1, g), e = put(i + 1, j, g); signs.push(a, b, e, a, e, put(i, j, g)); };
    for (const M9 of P.marks) { if (!markInSquares(M9)) continue; const K = markAt(who.sk, M9, 0.25 * c, false, null), S = markSquares(K), [wide, tall] = [K.bx1 - K.bx0, K.by1 - K.by0].map((v) => Math.max(1, Math.round(v / c))), x0 = K.mx - (wide * c) / 2, y1 = K.my + (tall * c) / 2, put = nets(K.O, K.U, K.W, K.N, x0, y1, wide, tall, 0.36 * K.s, GROUP[BI[MARK_ON[M9.on][0]]]); if (!put) continue;
      let some = false, best = null; for (let j = 0; j < tall; j++) for (let i = 0; i < wide; i++) { const t = markSquare(S, x0 + (i + 0.5) * c, y1 - (j + 0.5) * c, c, null, markTakes); if (t.top > (best?.top ?? 0)) best = { i, j, ...t }; if (!t.tone) continue; some = true; say(t.tone, t.tone, t.matter < 0 ? M.cloth : t.matter, 0, 8, 0, 0, 9); lays(put, i, j); }
      if (!some && best) { const { fill, line } = S[0].S; say(fill || line, fill || line, M.cloth, 0, 8, 0, 0, 9); lays(put, best.i, best.j); } }
    
    const had = []; for (const s of who.studs) { const p = s.at; if (!s.row && had.some((o) => Math.hypot(o[0] - p[0], o[1] - p[1], o[2] - p[2]) < 1.9 * c)) continue; had.push(p); const N = norm([p[0] / 0.0289, 0, (p[2] + 0.01) / 0.0196]), put = nets(p, [N[2], 0, -N[0]], [0, 1, 0], N, -c / 2, c / 2, 1, 1, 0.05, TRUNK); if (put) { say(s.tone, s.tone, M.metal, 0, 8, 0, 0, 9); lays(put, 0, 0); } }
  }
  
  { const hat = those(HAT);
    P.marks.forEach((K, i) => {
      const at = who.placed[i]?.mid, s = K.side === "front" ? 1 : K.side === "back" ? -1 : 0; if (!at || !K.letters || !s || !hat.length) return; const near = hat.filter((v) => s * X[v + 20] > 0 && Math.abs(X[v + 19] - at[1]) < 2 * c); if (!near.length) return;
      const half = near.reduce((m, v) => Math.max(m, Math.abs(X[v + 18] - at[0])), 0), B = blocksOf(K.letters.chars), fits = !!B && B.wide * c <= 1.8 * half, wide = fits ? B.wide : Math.max(2, Math.round(Math.min(K.letters.size, 1.4 * half) / c)), tall = fits ? 5 : 1, z = near.reduce((m, v) => (Math.abs(X[v + 18] - at[0]) < (wide * c) / 2 + 0.02 ? Math.max(m, s * X[v + 20]) : m), -9) + 0.012, mid = s > 0 && P.face?.brows ? Math.max(at[1], who.headC[1] + who.headS * (who.face[FI.eyeY] + Math.max(who.face[FI.browHigh], 0.028) + who.face[FI.browThick]) + (tall / 2 + 2.5) * c) : at[1]; if (z < -8) return;
      squares(wide, tall, (col, row) => !fits || B.on(col, row), toneOn(K.letters.tone, X.subarray(near[0] + 8)), HAT, BI.head, s, (col, row, low) => [at[0] + s * (col - wide / 2) * c, mid + (tall / 2 - row) * c - low * c, s * z]);
    }); }
  
  const H = 0.05, rings = [], Ks = Ls.map((L) => ({ role: L.role, kind: L.kind, joined: L.joined, clear: L.clear && !solid(L), wear: L.wear })), faces = (f) => { for (let i = 0; i < F.length; i += 3) f(32 * F[i] + 50, 32 * F[i + 1] + 50, 32 * F[i + 2] + 50); }; faces((ran[4] = (a, b, e) => { const L = Ks[X[a - 16]]; if (X[a - 15] !== HANGS_ || !WRAPS.test(L.kind) || L.wear?.open > 0 || L.wear?.slit || L.clear) return; for (let s = 0; s < 6; s++) for (let t = 0; t < 6 - s; t++) { const k = s / 5, l = t / 5, o = 1 - k - l, r = Math.floor((X[a + 1] * o + X[b + 1] * k + X[e + 1] * l) / H); (rings[r] ??= []).push(X[a] * o + X[b] * k + X[e] * l, X[a + 2] * o + X[b + 2] * k + X[e + 2] * l); } }));
  const closed = (p) => { let seen = 0; const R = rings[Math.floor(p[1] / H)]; if (!R) return false; for (let k = 42; k; k = k > 2 ? 2 : 0) for (let i = 0; i < R.length && seen !== 255; i += k) { const x = R[i] - p[0], z = R[i + 1] - p[2]; seen |= 1 << ((x > 0 ? 1 : 0) + (z > 0 ? 2 : 0) + (Math.abs(x) > Math.abs(z) ? 4 : 0)); } return seen === 255; };
  const at = new Float32Array(n * 3), hue = new Float64Array(n * 3), kin = new Int32Array(n); kin.forEach((ran[5] = (_, i) => { const q = 32 * i + 32; for (let e = 0; e < 3; e++) { at[i * 3 + e] = X[q + 18 + e]; hue[i * 3 + e] = X[q + 8 + e]; } kin[i] = X[q + 4] | (X[q + 6] << 4) | (X[q + 3] << 12); }));
   const most = FACES - signs.length / 3, keep = F.length > 3 * most ? fewer(at, new Uint32Array(F), most, (ran[6] = (x, y) => (kin[x] !== kin[y] ? 1 : Math.min(1, (Math.abs(hue[3 * x] - hue[3 * y]) + Math.abs(hue[3 * x + 1] - hue[3 * y + 1]) + Math.abs(hue[3 * x + 2] - hue[3 * y + 2])) / 128)))) : F;
  
  const trousers = (L) => L.role === "cloth" && L.kind === "legs", clad = Ks.map(trousers), on9 = [[], []]; faces((ran[7] = (p, q, s) => { const g = X[p - 15]; if ((g === LEG || g === LEG + 2) && clad[X[p - 16]]) on9[(g - LEG) / 2].push(p, q, s); })); const even = [LEG, LEG + 2].map((g, e9) => {
    const top = J[g === LEG ? BI.leftUpperLeg : BI.rightUpperLeg], low = J[g === LEG ? BI.leftFoot : BI.rightFoot]; if (!top || !low) return null; const n = Math.ceil(top[1] / c) + 1, out = new Float32Array(4 * n), down = top[1] - low[1] || 1, ax = (low[0] - top[0]) / down, az = (low[2] - top[2]) / down, at = (y) => clamp((top[1] - y) / down) * down;
    const goes = (x, y, z) => { const r = Math.floor(y / c); if (r < 0 || r >= n) return; const t = at(y), dx = x - top[0] - ax * t, dz = z - top[2] - az * t, i = (dx > 0 ? 0 : n) + r, j = (dz > 0 ? 2 * n : 3 * n) + r; if (Math.abs(dx) > out[i]) out[i] = Math.abs(dx); if (Math.abs(dz) > out[j]) out[j] = Math.abs(dz); };
    for (let f = 0, l9 = on9[e9]; f < l9.length; f += 3) { const p = l9[f], q = l9[f + 1], s = l9[f + 2]; for (let k = 0; k < 4; k++) for (let l = 0; l < 4 - k; l++) { const o = 3 - k - l; goes((X[p] * o + X[q] * k + X[s] * l) / 3, (X[p + 1] * o + X[q + 1] * k + X[s + 1] * l) / 3, (X[p + 2] * o + X[q + 2] * k + X[s + 2] * l) / 3); } }
    const by = new Float32Array(4 * n).fill(1), wide = new Float32Array(n); for (let e = 0; e < 4; e++) { const a = out.subarray(e * n, e * n + n); for (let r = 0; r < n; r++) { wide[r] = 0; if (a[r] > 0) for (let k = -EVEN; k <= EVEN; k++) wide[r] = Math.max(wide[r], a[r + k] ?? 0); } for (let r = 0; r < n; r++) { if (!(a[r] > 0)) continue; let s = 0, m = 0; for (let k = -EVEN; k <= EVEN; k++) if (wide[r + k] > 0) { s += wide[r + k]; m++; } by[e * n + r] = clamp(s / m / a[r], 1, 1.3); } }
    return (p) => { const r = p[1] / c - 0.5, i = Math.max(0, Math.min(n - 2, Math.floor(r))), t = clamp(r - i), d = at(p[1]), x = top[0] + ax * d, z = top[2] + az * d, dx = p[0] - x, dz = p[2] - z, k = clamp((top[1] - p[1]) / (4 * c)), f = (e) => 1 + (by[e + i] + (by[e + i + 1] - by[e + i]) * t - 1) * k; return [x + dx * f(dx > 0 ? 0 : n), p[1], z + dz * f(dz > 0 ? 2 * n : 3 * n)]; };
  });
  const D = (rowed = new Float64Array(29 * n)), row = out.vertex.row, B = [0, 0, 0, 0], W = [0, 0, 0, 0], knee = J[BI.leftLowerLeg][1]; m.rests?.(rests);
  for (const list of [keep, signs]) list.forEach((ran[8] = (i) => {
    const r = 29 * i;
    
    if (D[r + 6] === 0) {
      const q = 32 * i + 32, L = Ks[X[q + 2]], v = X[q + 3] & (CAP - 1), print = X[q + 7], face = X[q + 14]; let p = [X[q + 18], X[q + 19], X[q + 20]], f; for (let e = 0; e < 4; e++) { B[e] = X[q + 24 + e]; W[e] = X[q + 28 + e]; } const b = B[heaviest(W)];
      if (v === HEAD || v === LOCKS || v === HAT) f = norm([p[0] - who.headC[0], p[1] < who.headC[1] - 0.08 ? 0.05 : (p[1] - who.headC[1]) / 1.15, (p[2] - who.headC[2]) / 1.1]);
      else if (v === TRUNK || v === HANGS_ || v === WORN || !ends[b]) f = norm([p[0] / 0.0289, 0, (p[2] + 0.01) / 0.0196]);
      else { const j = J[b], ab = sub(ends[b], j), t = clamp(dot(sub(p, j), ab) / (dot(ab, ab) || 1), -0.2, 1.2); f = norm([p[0] - j[0] - ab[0] * t, p[1] - j[1] - ab[1] * t, p[2] - j[2] - ab[2] * t]); }
      
      const falls = v === HANGS_ && (print === 0 || print === TRIMMED), arm = v === ARM || v === ARM + 2, s = v === ARM ? 1 : -1, j = arm ? J[v === ARM ? BI.leftUpperArm : BI.rightUpperArm] : null, pu = print === TRIMMED ? X[q + 11] : arm ? p[2] : p[0], pv = falls ? Math.abs(Math.atan2(p[0], p[2])) : arm ? -((p[0] - j[0]) * s - (p[1] - j[1])) * Math.SQRT1_2 : p[1], hang = falls ? clamp((Math.hypot(p[0], p[2]) / c - 7) / 5) : 0;
      let [b4, w4] = give && give(p, B, W, X[q + 6], given, L.role === "skin" || L.role === "cloth") ? [given.b, given.w] : [B, W];
      
      if (v === HANGS_ && b4[heaviest(w4)] < NB) { const low = who.hide.has("legs") || !WRAPS.test(L.kind) ? 0 : 0.9 * smooth(knee + 0.2, knee - 0.02, p[1]), left = 0.5 + clamp(2 * p[0], -0.25, 0.25), list = []; const adds = (b, w) => { if (w <= 0.004) return; for (const x of list) if (x[0] === b) { x[1] += w; return; } list.push([b, w]); }; for (let e = 0; e < 4; e++) adds(b4[e], w4[e] * (1 - low)); adds(BI.leftLowerLeg, low * left); adds(BI.rightLowerLeg, low * (1 - left)); [b4, w4] = ridden(list); }
      const under = v !== HANGS_ && v >= LEG && v <= FOOT_ + 2 && closed(p), e = trousers(L) && even[(v - LEG) / 2]; if (e) p = e(p);
      const g = X[q + 3] >= CAP ? TRUNK : v, o = norm([X[q + 21], X[q + 22], X[q + 23]]), k = v === LOCKS && L.role === "hair" ? 0.86 : L.role === "also" ? 0 : v === HEAD || v === LOCKS ? 0.48 : 0.24, w = norm([o[0] * (1 - k) + f[0] * k, v === TRUNK ? o[1] : o[1] * (1 - k) + f[1] * k, o[2] * (1 - k) + f[2] * k]), kind = X[q + 6] === M.glow ? GLOW : v === LOCKS ? HAIR : (L.role === "skin" && !L.joined) || (face === FACE && L.kind === "head") ? SKIN : CLOTH;
      D[r] = -p[0] / TALL; D[r + 1] = p[1] / TALL - 0.5; D[r + 2] = -(p[2] + (own9 && L.kind === "head" ? AHEAD * Math.max(0, o[2]) : 0)) / TALL; D[r + 3] = -w[0]; D[r + 4] = w[1]; D[r + 5] = -w[2]; D[r + 6] = 1; D[r + 7] = X[q + 8] / 255; D[r + 8] = X[q + 9] / 255; D[r + 9] = X[q + 10] / 255; D[r + 10] = (kind | face | X[q + 13] | (((v === HAND || v === HAND + 2) && /Index|Ring/.test(BONES[b])) || (straight && v === LOCKS && !face) ? STRAIGHT : 0) | IS) / 255; D[r + 11] = X[q + 15] / 255; D[r + 12] = X[q + 16] / 255; D[r + 13] = X[q + 17] / 255; D[r + 14] = hang; D[r + 15] = g | (X[q + 4] << 4); D[r + 16] = print === TRIMMED || (print < PRINTS.length && print > 0) ? print : 0; D[r + 17] = X[q + 12]; D[r + 18] = (L.role === "skin" ? ONE : 0) | (L.clear ? CLEAR : 0) | (under ? UNDER : 0) | (X[q + 6] === M.metal ? 128 : 0); D[r + 19] = pu; D[r + 20] = pv; D[r + 21] = b4[0]; D[r + 22] = b4[1]; D[r + 23] = b4[2]; D[r + 24] = b4[3]; D[r + 25] = w4[0]; D[r + 26] = w4[1]; D[r + 27] = w4[2]; D[r + 28] = w4[3];
    }
    if (row) row(D, i, 29); else out.vertex(...D.subarray(r, r + 29));
  }));
  X.buffer.transfer?.(0);
  who.done(); m.dye(...shares(who.glance().tones));
}




export const body = () => (void TALLS, void SIDE, void FOOT, void RES, { head: 1.31, legs: 1.22, arms: 1.1, torso: 1.04, bulk: 1.08, wide: 1.1, hands: 1.15, feet: 1.4, neck: 1.1 });

export const WAYS = 32, RISES = 24;

const STANDS = `
struct FigureSaid { @location(0) tone: vec4f, @location(1) form: vec4f }
struct FigureStand { across: vec3f, upward: vec3f, to: vec3f, wide: f32, size: vec3f, tall: f32, low: f32 }
// (tall: squares they are tall; low: how many over their floor the drawing begins)
fn figureStand(o: Thing, own: vec3f, tall: f32, low: f32) -> FigureStand {
  let size = max(vec3f(size_x(o), size_y(o), size_z(o)), vec3f(1.0e-9));
  let d=own/max(.00001,dot(abs(own),vec3f(1.)));
  let uv=round(24.*select(d.xz,(1.-abs(d.zx))*select(vec2f(-1.),vec2f(1.),d.xz>=vec2f(0.)),d.y<0.));
  let y=24.-abs(uv.x)-abs(uv.y);let xz=select(uv,(24.-abs(uv.yx))*sign(uv),y<0.);
  let to=normalize(vec3f(xz.x,y,xz.y));let across=normalize(select(cross(to,vec3f(0,1,0)),vec3f(1,0,0),abs(to.y)>.9999)); return FigureStand(across, cross(across, to), to, size.y / tall, size, tall, low);
}
fn figureOwn(o: Thing, sight: vec3f) -> vec3f { return vec3f(dot(sight, rotate(vec3f(1.0, 0.0, 0.0), o)), dot(sight, rotate(vec3f(0.0, 1.0, 0.0), o)), dot(sight, rotate(vec3f(0.0, 0.0, 1.0), o))); }
`;

export const SEEN = `figureStand(o, portraitDirection(slot), ${TALLS}.0, -${FOOT}.0)`;

export const text = (prop, stand, skin) => `
struct VertexOutput { at: vec3f, skull:vec3f, surfaceUV:vec2f, roomLight:vec3f, square: vec2f, way: vec3f, print: vec2f, deep: f32, @interpolate(flat) fine: f32, @interpolate(flat) tone: u32, @interpolate(flat) second: u32, @interpolate(flat) spec: u32 }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  var c: VertexOutput; c.at = vec3f(0.0, -1.0e4, 0.0); let slot = u32(${prop}_slot(k) + 0.5); if (slot >= ${SLOTS}u) { return c; }
  if ((v.spec.w & ${MARKS}u) != 0u) { c.fine=-1.; c.square = v.print - vec2f(${SIDE / 2}.0, 0.0); c.way = vec3f(0.0, 0.0, 1.0); c.tone = pack4x8unorm(v.tone); c.at = toWorld(vec3f(0.0), k) + vec3f(c.square.x, c.square.y - ${SIDE / 2}.0, 0.0) / 64.0; return c; }
  let o = ${prop}_of(k); let s = ${stand}; let posed = ${skin}(v.at, v.normal.xyz, v.bones, v.weights, ${skin === "motionSkin" ? "o" : "k"}); if (dot(posed.normal, posed.normal) < 1.0e-6) { return c; }
  let p = posed.at * s.size + vec3f(0.0, 0.5 * s.size.y, 0.0); let n = normalize(posed.normal); let q = vec2f(dot(p, s.across), dot(p, s.upward)) / s.wide; var deep = dot(p, s.to) / s.wide; if ((v.spec.w & ${UNDER}u) != 0u) { deep += 5.0; }
  c.square = q - vec2f(0.0, s.low); c.deep = deep; c.way = vec3f(dot(n, s.across), dot(n, s.upward), -dot(n, s.to)); c.print = v.print * (${TALLS}.0 / avatarTall); c.fine = s.tall / ${TALLS}.0;
  c.surfaceUV=vec2f(v.at.x+.63*v.at.z,v.at.y+.27*v.at.z)*s.size.y;
  if(at_space(o)==2u){
   let world=toWorld(vec3f(0),o)+rotate(p,o);
   let normal=rotate(select(n,-n,dot(n,s.to)>0.),o);
   c.roomLight=deepLamp(world,normal)*(.62+.38*smoothstep(.01,.35,p.y))*(.87+.13*normal.y);
  }
  let center=vec3f(avatar_face(o,${FI.headX}),avatar_face(o,${FI.headY}),avatar_face(o,${FI.headZ}));
  let scale=max(.001,avatar_face(o,${FI.headS}));
  c.skull=((v.at+vec3f(0,.5,0))*vec3f(-1,1,-1)*avatarTall-center)/scale;
  c.skull.x/=max(.1,avatar_figure_across(k));
  c.skull.y=(c.skull.y-avatar_face(o,${FI.eyeY}))/max(.1,avatar_figure_along(k));
  c.tone = pack4x8unorm(v.tone); c.second = pack4x8unorm(v.tone2); c.spec = v.spec.x | (v.spec.y << 8u) | (v.spec.z << 16u) | (v.spec.w << 24u);
  c.at = toWorld(vec3f(0.0), k) + vec3f(c.square.x, c.square.y - ${SIDE / 2}.0, -deep) / 64.0; return c;
}
${SENDS}fn figureSaid(c: VertexOutput) -> FigureSaid {
  let q = c.square; if (q.x < -${SIDE / 2}.0 || q.x >= ${SIDE / 2}.0 || q.y < 0.0 || q.y >= ${SIDE}.0) { discard; }
  let w = c.spec >> 24u;
  // Keep the head closed on both windings. A culled cheek shows the
  // dark cap behind the skin, and has no face flag to receive features.
  let faceSkin=((c.tone>>24u)&7u)==${FACE|SKIN}u;
  if (!c.frontFacing && !faceSkin && (w & ${ONE}u) != 0u) { discard; }
  // (seen through: every second square)
  let cell = vec2i(floor(q)); if ((w & ${CLEAR}u) != 0u && ((cell.x + cell.y) & 1) != 0) { discard; }
  var n = normalize(c.way); if (n.z < 0.0) { n = -n; }
  let hang = f32(c.second >> 24u) / 255.0; if (hang > 0.0) { let round = c.print.y * (avatarTall / ${TALLS}.0); n = normalize(n + vec3f(${FOLDS} * hang * sin(9.0 * round + 0.9 * sin(2.0 * round + 0.6)), 0.0, 0.0)); }
  // A PRINT is one tone a square: its place at the square's own middle, so no line of it is broken
  var tone = unpack4x8unorm(c.tone); let kind = (c.spec >> 8u) & 255u;
  let pr = c.print;
  if (kind != 0u && figurePrints(kind, pr * c.fine, round(f32((c.spec >> 16u) & 255u) * c.fine))) { tone = vec4f(unpack4x8unorm(c.second).rgb, tone.a); }
  // Paint on the unposed head surface itself, before the depth test.
  // No view-space span fitting, no second pass over the captured pixels.
  if(faceSkin && c.skull.z>.018){
   let k=c.thing;let owner=avatar_figure_of(k);
   let bits=u32(avatar_face(owner,${FI.bits})+.5);
   if((bits&${FACE_BIT.face}u)!=0u){
    let x=abs(c.skull.x);let y=c.skull.y;let dx=x-.035;
    let dark=unpack4x8unorm(u32(avatar_figure_dark(k))).rgb;
    let iris=unpack4x8unorm(u32(avatar_figure_iris(k))).rgb;
    let white=unpack4x8unorm(u32(avatar_figure_white(k))).rgb;
    let brow=unpack4x8unorm(u32(avatar_figure_brow(k))).rgb;
    let lips=unpack4x8unorm(u32(avatar_figure_lip(k))).rgb;
    var col=tone.rgb;
    let eye=length(vec2f(dx/.018,(y-.001)/.009));
    col*=1.-.18*saturate(1.-eye*.46);
    if(eye<1.){col=mix(white,col,.25);let d=length(vec2f(dx+.002,y));if(d<.009){col=mix(iris,dark,select(.1,.85,d<.005));}if(d<.006&&y>.002&&dx< -.002){col=white;}}
    if(abs(dx)<.018 && abs(y-.009+dx*dx*23.)<.0028){col=dark;}
    if(abs(dx)<.022 && abs(y-.023+abs(dx-.003)*.31)<clamp(avatar_face(owner,${FI.browThick}),.003,.006)){col=brow;}
    if(abs(x-.006)<.004&&abs(y+.029)<.0025){col*=.58;}
    let mouth=avatar_face(owner,${FI.mouthWide});
    if(mouth>0. && x<clamp(mouth*.5,.015,.029)&&abs(y+.049-x*x*6.)<.004+avatar_face(owner,${FI.open})*.004){col=mix(lips,dark,.27);}
    let glasses=u32(avatar_figure_rim(k));
    if(glasses!=0u && (abs(length(vec2f(dx,y))-.024)<.003 || (x<.012&&abs(y-.003)<.002))){col=unpack4x8unorm(glasses-1u).rgb;}
    tone=vec4f(col,tone.a);
   }
  }
  // Rest-space weave travels with each bone, never with the capture plane.
  let fabric=((c.tone>>24u)&3u)==${CLOTH}u && (w&128u)==0u;
  if(fabric && c.fine>=0.){
   let thread=tradeMap(c.surfaceUV*vec2f(.78,1.13));
   let crease=sin(59.*c.surfaceUV.y+2.5*sin(16.*c.surfaceUV.x)+.5*thread.a);
   n=normalize(n+vec3f(.13*(thread.rg-.5)+vec2f(.025,.082)*crease,0.));
   tone=vec4f(tone.rgb*(.87+.18*thread.b+.043*crease),tone.a);
  }
  if(c.fine>=0. && at_space(${prop}_of(c.thing))==2u){
   let luminance=dot(c.roomLight,vec3f(.213,.715,.072));
   let soft=mix(c.roomLight,vec3f(luminance),.29)+.075;
   let lamp=select(c.roomLight,soft,((c.tone>>24u)&3u)==${SKIN}u);
   tone=vec4f(tone.rgb*pow(max(lamp,vec3f(.001)),vec3f(.4545)),tone.a);
  }
  // The old deep-ink veto bit is free in the outline-free palette.
  tone.a = f32((u32(round(tone.a*255.0)) & ~32u) | ((w & 128u) >> 2u)) / 255.0;
  return FigureSaid(tone, vec4f(n.xy * 0.5 + 0.5, f32(c.spec & 255u) / 255.0, clamp((c.deep + 127.5) / 255.0, 0.0, 1.0)));
}
`;

const P = Object.fromEntries(PRINTS.map((n, i) => [n, i])), PRINTED = `
${avatarHash.wgsl}
${avatarBlot.wgsl}
${avatarStar.wgsl}
${avatarHeart.wgsl}
${avatarFlower.wgsl}
${avatarPlain.wgsl}
${avatarPrint.wgsl}
fn figurePrints(kind: u32, at: vec2f, per: f32) -> bool {
  if (kind == ${TRIMMED}u) { return at.x < ${Math.max((TRIM * TALLS) / TALL, 1).toFixed(3)}; }
  let f = fract(at / per);
  if (kind == ${P.stripes}u) { return fract(at.y / max(4.0, 2.0 * round(per * 0.5))) >= 0.5; }
  if (kind == ${P.pins}u) { return fract(at.x / per + 0.5) < 1.0 / per; }
  if (kind == ${P.checks}u) { let h = max(2.0, round(per * 0.5)); let i = floor(at / h); return (i32(i.x + i.y) & 1) != 0; }
  if (kind == ${P.dots}u) { let h = max(4.0, per); let g = fract(at / h); return g.x < 1.01 / h && g.y < 1.01 / h; }
  if (kind == ${P.plaid}u) { let h = max(5.0, per); let g = fract(at / h); return g.x < 1.01 / h || g.y < 1.01 / h; }
  // (a star too small to have its points is a cross of five squares, every second row of them half a step aside)
  if (kind == ${P.stars}u && per < 8.0) { let row = floor(at.y / 6.0); let m = vec2f(at.x + 3.0 * (row - 2.0 * floor(row * 0.5)), at.y); let d = abs(floor(m - 6.0 * floor(m / 6.0)) - 3.0); return d.x + d.y < 1.5; }
  let h = max(per, 5.0); let m = (floor(at) + 0.5) / h; return avatarPrint(f32(kind), m.x, m.y, 0.001) > 0.5;
}
`;
export const listed = ["portraitDirection", "FigureSaid", "FigureStand", "figureStand", "figureOwn", "figurePrints", "figureSaid"];
export const shader = `var<storage, read> figureSights: array<vec4f>;
var<storage, read> portraitViews: array<vec4f>;
fn portraitDirection(slot:u32)->vec3f {let v=portraitViews[slot];return select(figureSights[slot].xyz,v.xyz,v.w>.5);}
` + STANDS + PRINTED + text("avatar_figure", SEEN, "motionSkin");

;$run.rule=2;$module("avatar/figure.js",$m,{"game":true});
