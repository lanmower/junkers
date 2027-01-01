import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./styles.mjs";$run.rule=3;const $z=(v)=>{$run.add=0;return v};


import { P, EVERY, LAY_WORDS, INK_WORDS, LAY_FACE, INK_BITS, INK_PARTS, WORDS, EXPR, TURN, TURNS, TURN_WORDS, BIT_TURNS, BIT_CLIPS_X, BIT_CLIPS_Y, BIT_HIDDEN, BIT_FIXED, BIT_PLACED, BIT_HOLDS, BIT_WILLS, BIT_ROUND, BIT_FADES, INK, UNDER, LETTERS, ORDER, PLACED, MEDIA, CURRENT, HOLE, PART_LAYERS, PART_SHADOWS, PART_INSIDE, PART_WORD_SHADOWS, PART_SOFT, PART_FILL, PART_BORDER, PART_FRAME, SHADOW_HEAD, SHADOW_WORDS, HUES_HEAD, HUE_WORDS, WORD_SHADOW_WORDS, LAYER, FIT, REACH, LAYER_HEAD, LAYER_WORDS, L_HOW, L_STOPS, L_N, L_TURN, L_SPOT, L_FIT, L_MID, L_REACH, STOP_WORDS, FRAME_WORDS, F_CELL, F_MIDDLE, F_SLICE, SHAPE, SHAPE_HEAD, BIT_SHAPED, BIT_CASTS, SHADOWS_MOST, longer } from "./form.mjs";

import { store as stores, room as rooms, grown as growns, INKS as INK_STORE } from "./pane.js";
export const store = stores, room = rooms, grown = growns, LAY = store(LAY_WORDS * 64), INKS = INK_STORE;
INKS.u.fill(0); INKS.n = 0;

export const S = { lay: [0], ink: [0], inh: [0], vars: [null], own: [0], n: 1, made: 0, due: 4096 };

export const KEPT = [null]; const keptStr = new Map(), keptAt = new Map();

const freeS = [], freeRow = [[], [], []], freeK = [], freeE = []; let keptN = 0, exprN = 0;
const H_F64 = new Float64Array(1), H_I32 = new Int32Array(H_F64.buffer), hMix = (h, v) => Math.imul(h ^ v, 0x01000193) >>> 0;
function hashVal(v) {
  if (v === null) return 1;
  if (v === undefined) return 2;
  const t = typeof v;
  if (t === "boolean") return v ? 3 : 4;
  if (t === "number") { if (v !== v) return 5; H_F64[0] = v + 0; return hMix(hMix(0x811c9dc5, H_I32[0]), H_I32[1]); }
  if (t === "string") { let h = 0x811c9dc5; for (let i = 0; i < v.length; i++) h = Math.imul(h ^ v.charCodeAt(i), 0x01000193); return h >>> 0; }
  if (Array.isArray(v)) { let h = hMix(0x5a5a5a5a, v.length); for (let i = 0; i < v.length; i++) h = hMix(h, hashVal(v[i])); return h; }
  let acc = 0, n = 0;
  for (const k in v) { const x = v[k]; if (x === undefined) continue; acc = (acc + hMix(hashVal(k), hashVal(x))) | 0; n++; }
  return hMix(hMix(0x6b6b6b6b, n), acc);
}
function eqVal(a, b) {
  if (a === b) return true;
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return a !== a && b !== b;
  const isA = Array.isArray(a); if (isA !== Array.isArray(b)) return false;
  if (isA) { const n = a.length; if (n !== b.length) return false; for (let i = 0; i < n; i++) if (!eqVal(a[i], b[i])) return false; return true; }
  let na = 0, nb = 0;
  for (const k in a) { if (a[k] === undefined) continue; na++; if (!eqVal(a[k], b[k])) return false; }
  for (const k in b) if (b[k] !== undefined) nb++;
  return na === nb;
}
export function kept(v) {
  if (v === null || v === undefined || v === "none" || (Array.isArray(v) && v.length === 0)) return 0;
  if (typeof v === "string") { let i = keptStr.get(v); if (i === undefined) { i = freeK.length ? freeK.pop() : KEPT.length; keptStr.set(v, i); KEPT[i] = v; S.made++; keptN++; } return i; }
  const h = hashVal(v); let list = keptAt.get(h);
  if (list !== undefined) { for (let j = 0; j < list.length; j++) if (eqVal(KEPT[list[j]], v)) return list[j]; } else keptAt.set(h, (list = []));
  const i = freeK.length ? freeK.pop() : KEPT.length; list.push(i); KEPT[i] = v; S.made++; keptN++; return i;
}

export const EXPRS = []; const exprAt = new Map();

function exprOf(l) {
  const h = hashVal(l); let list = exprAt.get(h);
  if (list !== undefined) { for (let j = 0; j < list.length; j++) if (eqVal(EXPRS[list[j]], l)) return list[j]; } else exprAt.set(h, (list = []));
  const i = freeE.length ? freeE.pop() : EXPRS.length; list.push(i); EXPRS[i] = l; S.made++; exprN++; return i;
}

export const HELD = new Float64Array(64);
export function exprTo(i) { held(EXPRS[i], 1); }
export function expr(i, base) { HELD[0] = base; held(EXPRS[i], 1); return HELD[1]; }
function held(t, at) {
  if (typeof t[0] === "number") { HELD[at] = t[0] + t[1] * HELD[0]; return; }
  const op = t[0]; held(t[1], at);
  if (op === "clamp") { held(t[2], at + 1); held(t[3], at + 2); HELD[at] = Math.max(HELD[at], Math.min(HELD[at + 1], HELD[at + 2])); return; }
  for (let k = 2; k < t.length; k++) { held(t[k], at + 1); const a = HELD[at], b = HELD[at + 1]; HELD[at] = op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : op === "/" ? a / b : op === "min" ? Math.min(a, b) : Math.max(a, b); }
}



const CX = { em: 16, vw: 0, vh: 0, safe: [0, 0, 0, 0], holes: null, face: -1, lh: -1 };



let facing = null, lining = null, lineRow = -1;
const LH = new Float32Array(2), LINE_AT = P["line-height"].w;

const rootFace = () => { READ |= OF_FACE; return pick(null, 400, 0); }, rootLine = () => { LH[0] = NaN; LH[1] = 0; };
const faceNow = () => { READ |= OF_FACE; if (CX.face < 0) CX.face = facing(); return CX.face; };
function lineNow() {
  if (CX.lh >= 0) return CX.lh;
  let lp, part;
  if (lineRow >= 0) { lp = LAY.f[lineRow + LINE_AT]; part = LAY.f[lineRow + LINE_AT + 1]; } else { lining(); lp = LH[0]; part = LH[1]; }
  if (lp !== lp) { const m = metrics(faceNow()), px = CX.em; CX.lh = Math.round(m[0] * px) + Math.round(m[1] * px) + Math.round(m[2] * px); }
  
  else CX.lh = lp + Math.fround(part * CX.em);
  return CX.lh;
}

export const OF_GLASS = 1, OF_FACE = 2; let READ = 0;
const glass = (v) => { READ |= OF_GLASS; return v / 100; };
const UNITS = { em: () => CX.em, rem: () => 16, vw: () => glass(CX.vw), vh: () => glass(CX.vh), vmin: () => glass(Math.min(CX.vw, CX.vh)), vmax: () => glass(Math.max(CX.vw, CX.vh)), ch: () => advance(faceNow(), 48) * CX.em, ex: () => metrics(faceNow())[3] * CX.em, cap: () => metrics(faceNow())[4] * CX.em, ic: () => advance(faceNow(), 0x6c34) * CX.em, lh: lineNow,
  
  rch: () => advance(rootFace(), 48) * 16, rex: () => metrics(rootFace())[3] * 16, rcap: () => metrics(rootFace())[4] * 16, ric: () => advance(rootFace(), 0x6c34) * 16, rlh: () => { const m = metrics(rootFace()); return Math.round(m[0] * 16) + Math.round(m[1] * 16) + Math.round(m[2] * 16); } };

function lin(t) {
  if (typeof t === "number") return [t, 0, 0];
  const op = t[0];
  if (op === "n") return [typeof t[1] === "number" ? t[1] : lin(t[1])[0], 0, 1];
  
  if (op === "%") return [0, (typeof t[1] === "number" ? t[1] : lin(t[1])[0]) / 100 || 1e-45, 0];
  if (op === HOLE) return [CX.holes ? +CX.holes[t[1]] || 0 : 0, 0, 0];
  if (UNITS[op]) return [(typeof t[1] === "number" ? t[1] : lin(t[1])[0]) * UNITS[op](), 0, 0];
  if (op === "env") { asks(t[1]); return [CX.safe[t[1]], 0, 0]; }
  const a = lin(t[1]), b = t.length > 2 ? lin(t[2]) : null, flat = (x) => typeof x[0] === "number";
  if (op === "+" || op === "-") { const s = op === "+" ? 1 : -1; return flat(a) && flat(b) ? [a[0] + s * b[0], a[1] + s * b[1], a[2] & b[2]] : [op, a, b]; }
  if (op === "*") { if (flat(a) && flat(b)) return a[2] ? [a[0] * b[0], a[0] * b[1], b[2]] : [a[0] * b[0], a[1] * b[0], 0]; return [op, a, b]; }
  if (op === "/") return flat(a) && flat(b) ? [a[0] / b[0], a[1] / b[0], a[2]] : [op, a, b];
  const all = t.slice(1).map(lin);
  if (all.every((x) => flat(x) && x[1] === 0)) { const v = all.map((x) => x[0]); return [op === "min" ? Math.min(...v) : op === "max" ? Math.max(...v) : Math.max(v[0], Math.min(v[1], v[2])), 0, all[0][2]]; }
  return [op, ...all];
}


let LX = 0, LP = 0, LN = 0;
function flat(t) {
  if (typeof t === "number") { LX = t; LP = 0; LN = 0; return true; }
  const op = t[0];
  if (op === HOLE) { LX = CX.holes ? +CX.holes[t[1]] || 0 : 0; LP = 0; LN = 0; return true; }
  if (op === "n" || op === "%" || UNITS[op] !== undefined) {
    let v = t[1]; if (typeof v !== "number") { if (!flat(v)) return false; v = LX; }
    if (op === "n") { LX = v; LP = 0; LN = 1; } else if (op === "%") { LX = 0; LP = v / 100 || 1e-45; LN = 0; } else { LX = v * UNITS[op](); LP = 0; LN = 0; }
    return true;
  }
  if (op === "env") { asks(t[1]); LX = CX.safe[t[1]]; LP = 0; LN = 0; return true; }
  if (op === "+" || op === "-" || op === "*" || op === "/") {
    if (!flat(t[1])) return false; const ax = LX, ap = LP, an = LN; if (!flat(t[2])) return false;
    if (op === "+") { LX = ax + LX; LP = ap + LP; LN = an & LN; } else if (op === "-") { LX = ax - LX; LP = ap - LP; LN = an & LN; }
    else if (op === "*") { if (an) { LX = ax * LX; LP = ax * LP; } else { LP = ap * LX; LX = ax * LX; LN = 0; } } else { LP = ap / LX; LX = ax / LX; LN = an; }
    return true;
  }
  
  let m = 0, lo = 0, n1 = 0;
  for (let i = 1; i < t.length; i++) { if (!flat(t[i]) || LP !== 0) return false; if (i === 1) { m = lo = LX; n1 = LN; } else if (op === "min") m = Math.min(m, LX); else if (op === "max") m = Math.max(m, LX); else if (i === 2) m = LX; else m = Math.max(lo, Math.min(m, LX)); }
  LX = m; LP = 0; LN = n1; return true;
}
function len(t, F, U, at) {
  if (typeof t === "string") { F[at] = NaN; U[at + 1] = WORDS.indexOf(t); return; }
  if (flat(t)) { F[at] = held25(LX); F[at + 1] = LP === LP ? LP : 0; } else { F[at] = NaN; U[at + 1] = EXPR + exprOf(lin(t)); }
}


const held25 = (x) => (x !== x ? 0 : x > 33554432 ? 33554432 : x < -33554432 ? -33554432 : x);
const px = (t) => (flat(t) ? LX : 0);

const pair = (t) => { if (typeof t === "string") return t; const l = lin(t); return typeof l[0] === "number" ? [l[0], l[1]] : ["expr", exprOf(l)]; };



export const GLASS = { wide: 0, high: 0, safe: [0, 0, 0, 0], coarse: false, dense: 1, parts: 4, round: 0, news: null, share: 0, lens: null };




export const CLEAR = 65536;
export const beside = { at: 0, off: 0, asks: 0, read: 0 };
const SAFE = [0, 0, 0, 0], PADDING = P["padding-right"]; let padding = false;
const asks = (side) => { READ |= OF_GLASS; beside.asks |= (4096 << side) | (side !== 1 ? 0 : padding ? 1 : 2); };

const SIDES = ["", "margin-", "padding-"].map((by) => [P[by + "left"], P[by + "right"]]), CENTER = P["text-align"].words.indexOf("center"), MIDDLE = P["align-items"].words.indexOf("center"), ACROSS = ["inline-flex", "grid"].map((word) => P.display.words.indexOf(word));
const centers = (U) => { const d = U[P.display.w]; return U[P["text-align"].w] === CENTER || (d > ACROSS[0] ? d < ACROSS[1] + 2 && (U[P["justify-items"].w] === MIDDLE || U[P["justify-content"].w] === MIDDLE) : d > ACROSS[0] - 2 && U[P[U[P["flex-direction"].w] < 2 ? "justify-content" : "align-items"].w] === MIDDLE); };
function safes() { const s = GLASS.safe, at = beside.at; if (at === 0) return s; SAFE[0] = s[0]; SAFE[1] = Math.max(s[1], at); SAFE[2] = s[2]; SAFE[3] = Math.max(s[3], at); return SAFE; }

const ASKED = new Map(); let askedOn = -1;


const MQ = new Map();
export function browsers(q) { let m = MQ.get(q); if (m === undefined) { MQ.set(q, (m = matchMedia(q))); m.addEventListener("change", () => { if (GLASS.news !== null) GLASS.news(); }); } return m.matches; }
function answers(q) {
  if (askedOn !== GLASS.round) { ASKED.clear(); askedOn = GLASS.round; }
  const test = (t) => {
    const f = t[0], how = t[1], v = t[2], not = t[3]; let is;
    if (f === "width" || f === "height" || f === "aspect-ratio") { const have = f === "width" ? GLASS.wide : f === "height" ? GLASS.high : GLASS.wide / GLASS.high, want = typeof v === "number" ? v : px(v); is = how === "min" || how === ">=" ? have >= want : how === "max" || how === "<=" ? have <= want : how === "<" ? have < want : how === ">" ? have > want : Math.abs(have - want) < 0.5; }
    else if (f === "orientation") is = (v === "portrait") === GLASS.high >= GLASS.wide;
    else if (f === "pointer" || f === "any-pointer") is = v === (GLASS.coarse ? "coarse" : "fine") || v === "";
    else if (f === "hover" || f === "any-hover") is = v === (GLASS.coarse ? "none" : "hover") || (v === "" && !GLASS.coarse);
    else if (f === "resolution") is = how === "min" ? GLASS.dense >= v : how === "max" ? GLASS.dense <= v : GLASS.dense === v;
    
    
    else { is = ASKED.get(t); if (is === undefined) { is = typeof matchMedia !== "function" ? (f === "prefers-color-scheme" ? v === "dark" : f === "prefers-reduced-motion" && v === "no-preference") : typeof v === "string" && how.length > 1 && browsers("(" + (how === "is" ? "" : how + "-") + f + (v === "" ? "" : ": " + v) + ")"); ASKED.set(t, is); } }
    return not ? !is : is;
  };
  return q.some((tests) => tests.every(test));
}
export const holds = (qs) => !qs || qs.every(answers);





export const late = { reads: null, wrote: null, grids: null };
const startOf = (p) => (p.how === "S" ? null : p.starts);
function vars(v, of, seen) {
  for (let at; (at = v.search(/\bvar\(/i)) >= 0; ) {
    let deep = 1, end = at + 4; while (end < v.length && deep) { const c = v[end++]; if (c === "(") deep++; else if (c === ")") deep--; }
    const inner = v.slice(at + 4, end - 1), cut = inner.indexOf(","), name = (cut < 0 ? inner : inner.slice(0, cut)).trim(), is = deep || seen.includes(name) ? undefined : of[name];
    const to = is !== undefined ? vars(is, of, [...seen, name]) : cut < 0 || deep ? null : vars(inner.slice(cut + 1).trim(), of, seen);
    if (to === null) return null;
    v = v.slice(0, at) + to + v.slice(end);
  }
  return v;
}

let marked = false;
const filled = (text, holes) => { if (!text.includes(HOLE)) return text; marked = true; let out = ""; for (let i = 0; i < text.length; i++) { if (text[i] === HOLE) { out += holes ? +holes[text.charCodeAt(++i) - 48] || 0 : 0; } else out += text[i]; } return out; };


let turn = 0, many = 0, OWN = null, OVER = null; const NOVARS = { __proto__: null };
const nthOf = (name) => { let i = NTH.get(name); if (i === undefined) { NTH.set(name, (i = NTH.size)); VAL.push(null); ON.push(0); LISTED.push(0); HEED.push(heeds(name)); } return i; };


const numbered = (d) => { const n = new Int16Array(d.length >> 1); for (let i = 0; i < n.length; i++) { const name = d[i * 2]; n[i] = name === MEDIA ? -1 : name[0] === "-" && name[1] === "-" ? -2 : nthOf(name); } d.by = NTH; return (d.nths = n); };
function says(i, val) { if (ON[i] !== turn) { ON[i] = turn; LISTED[many++] = i; } VAL[i] = val; }
function lays(d, lacks, holes) {
  const nths = d.by === NTH ? d.nths : numbered(d);
  for (let k = 0; k < nths.length; k++) {
    const i = nths[k], val = d[k * 2 + 1];
    if (i === -1) { READ |= OF_GLASS; if (answers(val.q)) lays(val.says, lacks, holes); }
    
    else if (i === -2) Object.defineProperty((OWN ??= { __proto__: OVER }), d[k * 2], { value: val, writable: true, enumerable: true, configurable: true });
    else if (typeof val === "object" && val !== null && !Array.isArray(val) && val.late !== undefined) { const name = d[k * 2], text = vars(filled(val.late, holes), OWN ?? OVER ?? NOVARS, []), got = text === null || late.reads === null ? null : late.reads(name + ":" + text).d; if (got === null || got.length === 0) lacks?.push(name); else for (let j = 0; j < got.length; j += 2) says(nthOf(got[j]), got[j + 1]); }
    else says(i, val);
  }
}
const TL = store(LAY_WORDS), TI = store(INK_WORDS);

function hash(u, n) {
  let a = 0x811c9dc5, b = a, c = a, d = a, i=0;
  const m = 16777619;
  for (; i+4<=n; i+=4) {
    a=Math.imul(a^u[i],m); b=Math.imul(b^u[i+1],m);
    c=Math.imul(c^u[i+2],m); d=Math.imul(d^u[i+3],m);
  }
  a ^= a>>>16; b ^= b>>>16; c ^= c>>>16; d ^= d>>>16;
  let v = Math.imul(Math.imul(Math.imul(a,m)^b,m)^c,m)^d;
  for (; i<n; i++) v=Math.imul(v^u[i],m);
  return v>>>0;
}


const GIVEN = [0, 1].map((where) => EVERY.filter((p) => p.where === where && p.inherits).flatMap((p) => Array.from({ length: p.wide }, (_, i) => p.w + i))), INH_LINE = GIVEN[0].length + GIVEN[1].length, INH_CASTS = INH_LINE + 2, INH_VARS = INH_LINE + 3, INH_WORDS = INH_LINE + 4;
const TH = store(INH_WORDS), INHS = store(INH_WORDS * 16);
const rowsAt = [new Map(), new Map(), new Map()];

function keep(s, t, words, which) {
  const h = hash(t.u, words), at = rowsAt[which]; let list = at.get(h);
  if (list) for (const id of list) { let same = true; for (let i = 0, o = id * words; same && i < words; i++) same = s.u[o + i] === t.u[i]; if (same) return id; }
  const fr = freeRow[which], id = fr.length ? fr.pop() : (s.n ||= 1), o = id * words; if (id === s.n) $z(s.n += $adds(1)); S.made++; room(s, o + words); s.u.set(t.u, o);
  if (list) list.push(id); else at.set(h, [id]);
  return id;
}



export const wrote = { f: new Float64Array(16), n: 0 };
const R26 = 67108864;
export function notes(w, from, to) {
  const n = w.n;
  if (n !== 0) { const v = w.f[n - 1], a = Math.floor(v / R26), b = a + (v % R26); if (from <= b && to >= a) { const lo = from < a ? from : a; w.f[n - 1] = lo * R26 + ((to > b ? to : b) - lo); return; } }
  if (n === w.f.length) w.f = longer(w.f, n * 2);
  w.f[n] = from * R26 + (to - from); w.n = n + 1;
}
export function handed(w, store, words, give) {
  const f = w.f, n = w.n; if (n === 0) return;
  
  if (n > 16) { f.fill(Infinity, n); f.sort(); } else for (let i = 1; i < n; i++) { const v = f[i]; let j = i; while (j > 0 && f[j - 1] > v) { f[j] = f[j - 1]; j--; } f[j] = v; }
  let a = Math.floor(f[0] / R26), b = a + (f[0] % R26);
  for (let i = 1; i < n; i++) { const c = Math.floor(f[i] / R26), d = c + (f[i] % R26); if (c <= b) { if (d > b) b = d; } else { give(store, a * words, (b - a) * words); a = c; b = d; } }
  give(store, a * words, (b - a) * words); w.n = 0;
}
function told(o, n) { notes(wrote, (o / INK_WORDS) | 0, Math.ceil((o + n) / INK_WORDS)); }


let pageAt = 0, pageUsed = INK_WORDS;

let lending = null;
const spareAt = new Map(), lentFor = [], treesFor = [];

export function spares(o, n) { let sp = spareAt.get(n); if (sp === undefined) spareAt.set(n, (sp = [])); sp.push(o); }
export function lends(n) {
  const sp = spareAt.get(n); let o;
  if (sp !== undefined && sp.length !== 0) { o = sp.pop(); INKS.u.fill(0, o, o + n); }
  else if (n > INK_WORDS - pageUsed) {
    const rows = Math.ceil(n / INK_WORDS), id = (INKS.n ||= 1); $z(INKS.n += $adds(rows)); room(INKS, INKS.n * INK_WORDS);
    o = id * INK_WORDS; pageAt = o + (rows - 1) * INK_WORDS; pageUsed = n - (rows - 1) * INK_WORDS;
  } else { o = pageAt + pageUsed; pageUsed += n; }
  if (lending !== null) lending.push(o, n);
  return o;
}

const laid = [0];





export const pics = [null];
const picAt = new Map();
function pictured(address) {
  let id = picAt.get(address); if (id !== undefined) return id;
  id = pics.length; picAt.set(address, id); pics.push({ address, bitmap: null, w: 0, h: 0, keeps: false, wide: 0, high: 0, lines: false, shape: false, sized: new Map(), by: new Set() });
  return id;
}
function laysShadows(list, k, wide) {
  const n = list.length, o = lends(SHADOW_HEAD + n * wide), F = INKS.f, U = INKS.u;
  U[o] = n; U[o + 1] = k;
  for (let i = 0; i < n; i++) { const s = list[i], a = o + SHADOW_HEAD + i * wide; F[a] = s[0]; F[a + 1] = s[1]; F[a + 2] = s[2]; if (wide === SHADOW_WORDS) { F[a + 3] = s[3]; U[a + 4] = s[4]; U[a + 5] = s[5]; } else { U[a + 3] = s[3]; U[a + 4] = s[4] ?? 0; } }
  
  if (wide === WORD_SHADOW_WORDS) told(o, SHADOW_HEAD + n * wide); return o;
}

function hueOf(name, k) {
  const of = (r, g, b) => [...r, ...g, ...b, name === "opacity" ? k : 1], line = (a, b) => of([a, 0, 0, b], [0, a, 0, b], [0, 0, a, b]), j = 1 - k;
  if (name === "brightness") return line(k, 0); if (name === "contrast") return line(k, 0.5 - 0.5 * k); if (name === "invert") return line(1 - 2 * k, k); if (name === "opacity") return line(1, 0);
  if (name === "grayscale") return of([0.2126 + 0.7874 * j, 0.7152 - 0.7152 * j, 0.0722 - 0.0722 * j, 0], [0.2126 - 0.2126 * j, 0.7152 + 0.2848 * j, 0.0722 - 0.0722 * j, 0], [0.2126 - 0.2126 * j, 0.7152 - 0.7152 * j, 0.0722 + 0.9278 * j, 0]);
  if (name === "sepia") return of([0.393 + 0.607 * j, 0.769 - 0.769 * j, 0.189 - 0.189 * j, 0], [0.349 - 0.349 * j, 0.686 + 0.314 * j, 0.168 - 0.168 * j, 0], [0.272 - 0.272 * j, 0.534 - 0.534 * j, 0.131 + 0.869 * j, 0]);
  if (name === "saturate") return of([0.213 + 0.787 * k, 0.715 - 0.715 * k, 0.072 - 0.072 * k, 0], [0.213 - 0.213 * k, 0.715 + 0.285 * k, 0.072 - 0.072 * k, 0], [0.213 - 0.213 * k, 0.715 - 0.715 * k, 0.072 + 0.928 * k, 0]);
  const c = Math.cos(k), s = Math.sin(k);
  return of([0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928, 0], [0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.14, 0.072 - c * 0.072 - s * 0.283, 0], [0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072, 0]);
}
function laysHues(list, k) {
  const n = list.length - 1, o = lends(HUES_HEAD + n * HUE_WORDS), F = INKS.f, U = INKS.u; U[o] = n; U[o + 1] = k; U[o + 2] = list[0]; U[o + 3] = 0;
  for (let i = 0; i < n; i++) { const a = o + HUES_HEAD + i * HUE_WORDS; for (let j = 0; j < HUE_WORDS; j++) F[a + j] = list[i + 1][j] ?? 0; }
  told(o, HUES_HEAD + n * HUE_WORDS); return o;
}

const enc1 = (v) => Math.max(0, Math.min(255, Math.round((v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055) * 255)));
const LIGHT = [0, 0, 0];
export function fromLab([L, a, b, al]) {
  if (al <= 0) return 0; oklab(L / al, a / al, b / al, LIGHT);
  return (enc1(LIGHT[0]) | (enc1(LIGHT[1]) << 8) | (enc1(LIGHT[2]) << 16) | (Math.round(al * 255) << 24)) >>> 0;
}

const two = (l, a) => { const F = INKS.f; if (typeof l[0] === "number") { F[a] = l[0]; F[a + 1] = l[1]; } else { F[a] = NaN; INKS.u[a + 1] = l[0] === "expr" ? EXPR + l[1] : 0; } };

export const isLength = (a) => INKS.f[a] === INKS.f[a] || INKS.u[a + 1] >= EXPR;
export function lengthOf(a, base) {
  const px = INKS.f[a]; if (px === px) return px + INKS.f[a + 1] * base;
  const t = EXPRS[INKS.u[a + 1] - EXPR]; if (t === undefined || t === null) return NaN;
  HELD[0] = base; held(t, 1); return HELD[1];
}

const treeOf = (l) => (l[0] === "expr" ? EXPRS[l[1]] : l);
function between(p, q, f, k) { if (typeof p[0] === "number" && typeof q[0] === "number") return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; const id = exprOf(["+", ["*", treeOf(p), [1 - f, 0]], ["*", treeOf(q), [f, 0]]]); (treesFor[k] ??= []).push(id); return ["expr", id]; }
function laysLayers(list, k) {
  const n = list.length, o = lends(LAYER_HEAD + n * LAYER_WORDS), U = INKS.u;
  U[o] = n; U[o + 1] = k;
  for (let i = 0; i < n; i++) {
    const y = list[i], g = y.image, a = o + LAYER_HEAD + i * LAYER_WORDS; let how = (y.repeat[0] << 16) | (y.repeat[1] << 18) | (y.origin << 20) | (y.clip << 22), stops = 0, count = 0;
    
    if (g.kind === "none") { U.fill(0, a, a + LAYER_WORDS); U[a + L_HOW] = how; continue; }
    if (g.url !== undefined) { how |= LAYER.picture | (y.near ? 128 : 0); stops = pictured(g.url); }
    else {
      how |= LAYER[g.kind] | (g.repeats ? 16 : 0) | (Array.isArray(g.to) ? 1024 : 0) | (g.form === "circle" ? 2048 : 0) | ((Array.isArray(g.reach) ? REACH.said : REACH[g.reach]) << 12);
      
      const at = g.stops.filter((st) => st[0] !== null).map((st) => [st[0], st[1], st[2]]); count = at.length;
      if (at[0][1] === null) at[0][1] = [0, 0]; if (at[count - 1][1] === null) at[count - 1][1] = [0, 1];
      for (let j = 1, from = 0; j < count; j++) if (at[j][1] !== null) { const p = at[from][1], q = at[j][1]; for (let m = from + 1; m < j; m++) { at[m][1] = between(p, q, (m - from) / (j - from), k); } from = j; }
      
      for (let j = count - 1; j > 0; j--) { const p = at[j - 1], q = at[j]; if (p[2] && (p[1][0] !== q[1][0] || p[1][1] !== q[1][1])) at.splice(j, 0, ...p[2].map(([f, c]) => [c, between(p[1], q[1], f, k)])); }
      count = at.length;
      stops = lends(count * STOP_WORDS);
      for (let j = 0; j < count; j++) { INKS.u[stops + j * STOP_WORDS] = at[j][0]; two(at[j][1], stops + j * STOP_WORDS + 1); }
    }
    const F = INKS.f, V = INKS.u;
    V[a + L_HOW] = how | ((y.fit === "cover" ? FIT.cover : y.fit === "contain" ? FIT.contain : FIT.auto) << 8); V[a + L_STOPS] = stops; V[a + L_N] = count;
    F[a + L_TURN] = g.kind === "conic" ? g.from : typeof g.to === "number" ? g.to : 0;
    two(y.spot[0], a + L_SPOT); two(y.spot[1], a + L_SPOT + 2);
    const fit = typeof y.fit === "string" ? ["auto", "auto"] : y.fit; two(fit[0], a + L_FIT); two(fit[1], a + L_FIT + 2);
    if (g.url === undefined) {
      two(g.spot[0], a + L_MID); two(g.spot[1], a + L_MID + 2);
      if (Array.isArray(g.to)) { F[a + L_REACH] = g.to[0]; F[a + L_REACH + 1] = g.to[1]; }
      else if (Array.isArray(g.reach)) { two(g.reach[0], a + L_REACH); two(g.reach[g.reach.length > 1 ? 1 : 0], a + L_REACH + 2); }
    }
  }
  return o;
}
function laysShape(s, k) {
  const n = s.v.length, m = n >> 1, by = s.kind === SHAPE.polygon || s.kind === SHAPE.evenodd ? Math.ceil(Math.sqrt(m)) : 0, all = SHAPE_HEAD + n * 2 + (by && 1 + 4 * Math.ceil(m / by)), o = lends(all), U = INKS.u, F = INKS.f, a = o + SHAPE_HEAD;
  U[o] = m; U[o + 1] = k; U[o + 2] = s.kind; for (let i = 0; i < n; i++) two(s.v[i], a + i * 2);
  
  if (by) U[a + n * 2] = by;
  for (let j = 0, r = a + n * 2 + 1; by && j < m; j += by, r += 4) for (let i = j - 1; i < j + by && i < m; i++) for (let w = 0; w < 2; w++) { const y = F[a + 4 * ((i + m) % m) + 2 + w]; F[r + w] = i < j ? y : Math.min(F[r + w], y); F[r + 2 + w] = i < j ? y : Math.max(F[r + 2 + w], y); }
  told(o, all); return o;
}

const SIDE4 = ["top", "right", "bottom", "left"], B_WIDTH = SIDE4.map((s) => P[`border-${s}-width`].w), B_LINE = SIDE4.map((s) => P[`border-${s}-style`].w);
const GROUND = P["background-color"].w, LAYERS = P["background-image"].w, FRAMED = P["border-image-source"].w, SHADOWS = P["box-shadow"].w, WORD_SHADOWS = P["text-shadow"].w, FILTER = P.filter.w, HUED = P.hued.w, TONE = P.color.w, CLIP = P["clip-path"].w;
function bare(U, F, o) {
  if (U[o + GROUND] >>> 24 !== 0 || U[o + LAYERS] !== 0 || U[o + FRAMED] !== 0) return false;
  for (let i = 0; i < 4; i++) if (U[o + B_LINE[i]] > 1 && F[o + B_WIDTH[i]] > 0) return false;
  return true;
}

function partsOf(F, U, o) {
  const V = INKS.u, at = (f) => f[0], bs = U[o + SHADOWS], ws = U[o + WORD_SHADOWS], bg = U[o + LAYERS];
  let parts = (bg ? V[bg] << at(PART_LAYERS) : 0) | (bs ? V[bs] << at(PART_SHADOWS) : 0) | (ws ? V[ws] << at(PART_WORD_SHADOWS) : 0);
  for (let i = 0, n = bs ? V[bs] : 0; i < n; i++) if (V[bs + SHADOW_HEAD + i * SHADOW_WORDS + 5]) parts |= 1 << (at(PART_INSIDE) + i);
  for (let i = 0, n = ws ? V[ws] : 0; i < n; i++) if (INKS.f[ws + SHADOW_HEAD + i * WORD_SHADOW_WORDS + 2] !== 0) parts |= 1 << (at(PART_SOFT) + i);
  if (U[o + GROUND] >>> 24) parts |= 1 << at(PART_FILL);
  for (let i = 0; i < 4; i++) if (F[o + B_WIDTH[i]] > 0) parts |= 1 << at(PART_BORDER);
  if (U[o + FRAMED]) parts |= 1 << at(PART_FRAME);
  return parts >>> 0;
}
const stylesAt = new Map();

import { pick, metrics, advance } from "./faces.mjs";
import { oklab } from "../light/oklab.mjs";
const DLINE = P["text-decoration-line"].w, DTONE = P["text-decoration-color"].w;

export function styled(shapes, up, holes = null, lacks = null) {
  
  if (holes !== null) return cascade(shapes, up, holes, lacks, 0);
  const inh = S.inh[up], fresh = lists, key = keyOf(shapes, inh, null), known = fresh === lists, had = known ? stands(key, shapes, inh, null) : undefined;
  if (had !== undefined) return had[0];
  const sid = cascade(shapes, up, null, lacks, 0);
  
  if (known) stays(key, sid, shapes, inh, null);
  return sid;
}

const BITS_F = new Float64Array(1), BITS_I = new Int32Array(BITS_F.buffer);
function keyOf(shapes, inh, holes) {
  let key = Math.imul(inh ^ beside.at ^ (beside.off << 3), 0x9e3779b1);
  for (let i = 0; i < shapes.length; i++) key = Math.imul(key ^ (shapes[i].nth ??= ++lists), 0x01000193);
  if (holes !== null) for (let i = 0; i < holes.length; i++) { BITS_F[0] = holes[i]; key = Math.imul(key ^ BITS_I[0], 0x01000193); key = Math.imul(key ^ (key >>> 15) ^ BITS_I[1], 0x01000193); }
  return key;
}

function stands(key, shapes, inh, holes) {
  const had = found.get(key), n = shapes.length, m = holes === null ? 0 : holes.length;
  if (had === undefined || had.length !== n + m + 7 || had[1] !== inh || (had[5] !== 0 && had[2] !== GLASS.round) || had[3] !== beside.at + beside.off * CLEAR || had[6] !== late.reads) return undefined;
  for (let i = 0; i < n; i++) if (had[i + 7] !== shapes[i]) return undefined;
  for (let i = 0; i < m; i++) if (had[i + n + 7] !== holes[i]) return undefined;
  beside.asks = had[4]; beside.read = had[5]; return had;
}
function stays(key, sid, shapes, inh, holes) {
  if (TOOK) return false; if (found.size >= 8192) found.clear();
  const is = [sid, inh, GLASS.round, beside.at + beside.off * CLEAR, beside.asks, beside.read, late.reads, ...shapes]; if (holes !== null) for (let i = 0; i < holes.length; i++) is.push(holes[i]);
  found.set(key, is); return true;
}
const found = new Map(); let lists = 0;

const LAID_NAMES = ["box-shadow", "text-shadow", "background-image", "border-image-source", "clip-path", "filter", "hued", "backdrop-filter"], placed = (is) => [0, 1].map((where) => EVERY.filter((p) => p.where === where && is(p)).map((p) => p.w)), LEN_AT = placed((p) => p.how === "L"), KEPT_AT = placed((p) => p.how === "S" && !LAID_NAMES.includes(p.name)), LAID_AT = LAID_NAMES.map((n) => P[n].w);
let liveS = null, liveI = null, liveK = null, liveE = null;
const markS = (sid) => { if (sid < liveS.length) liveS[sid] = 1; }, markI = (row) => { if (row < liveI.length) liveI[row] = 1; };
function trees(v) { if (v === null || typeof v !== "object") return; if (v[0] === "expr") { liveE[v[1]] = 1; return; } for (const k in v) trees(v[k]); }
function keeps(k) { if (k === 0 || k >= liveK.length || liveK[k] === 1) return; liveK[k] = 1; const v = KEPT[k]; if (typeof v !== "string") trees(v); const tf = treesFor[k]; if (tf !== undefined) for (let i = 0; i < tf.length; i++) liveE[tf[i]] = 1; }
function names(s, o, which) {
  for (const at of LEN_AT[which]) if (s.f[o + at] !== s.f[o + at] && s.u[o + at + 1] >= EXPR) liveE[s.u[o + at + 1] - EXPR] = 1;
  for (const at of KEPT_AT[which]) keeps(s.u[o + at]);
  if (which === 1) for (const at of LAID_AT) { const w = s.u[o + at]; if (w !== 0) keeps(INKS.u[w + 1]); }
}
export function swept(roots, now) {
  if (!now && S.made < S.due) return;
  const liveL = new Uint8Array(LAY.n || 1), liveH = new Uint8Array(INHS.n || 1);
  liveS = new Uint8Array(S.n); liveI = new Uint8Array(INKS.n || 1); liveK = new Uint8Array(KEPT.length); liveE = new Uint8Array(EXPRS.length + 1);
  roots(markS, markI);
  for (let sid = 1; sid < S.n; sid++) { if (S.own[sid] === 1) liveS[sid] = 1; if (liveS[sid] === 1) { liveL[S.lay[sid]] = 1; liveI[S.ink[sid]] = 1; liveH[S.inh[sid]] = 1; } }
  for (let r = 1; r < INHS.n; r++) if (liveH[r] === 1) keeps(INHS.u[r * INH_WORDS + INH_VARS]);
  for (let r = 1; r < LAY.n; r++) if (liveL[r] === 1) names(LAY, r * LAY_WORDS, 0);
  for (let r = 1; r < INKS.n; r++) if (liveI[r] === 1) names(INKS, r * INK_WORDS, 1);
  for (const [key, sid] of stylesAt) if (liveS[sid] === 0) { stylesAt.delete(key); S.lay[sid] = S.ink[sid] = S.inh[sid] = 0; S.vars[sid] = null; freeS.push(sid); }
  for (let which = 0; which < 3; which++) { const live = which === 0 ? liveL : which === 1 ? liveI : liveH; for (const [h, list] of rowsAt[which]) { let n = 0; for (const id of list) if (live[id] === 1) list[n++] = id; else freeRow[which].push(id); if (n === 0) rowsAt[which].delete(h); else list.length = n; } }
  const dropKept = (k) => { KEPT[k] = null; treesFor[k] = undefined; const lent = lentFor[k]; if (lent) { for (let i = 0; i < lent.length; i += 2) spares(lent[i], lent[i + 1]); lentFor[k] = undefined; } laid[k] = 0; freeK.push(k); keptN--; };
  for (const [key, k] of keptStr) if (liveK[k] === 0) { keptStr.delete(key); dropKept(k); }
  for (const [h, list] of keptAt) { let n = 0; for (const k of list) if (liveK[k] === 1) list[n++] = k; else dropKept(k); if (n === 0) keptAt.delete(h); else list.length = n; }
  for (const [h, list] of exprAt) { let n = 0; for (const i of list) if (liveE[i] === 1) list[n++] = i; else { EXPRS[i] = null; freeE.push(i); exprN--; } if (n === 0) exprAt.delete(h); else list.length = n; }
  found.clear(); BARE.length = 0; S.made = 0; S.due = Math.max(4096, stylesAt.size + keptN + exprN);
  liveS = liveI = liveK = liveE = null;
}


let CUR = 0;



const COLORS = EVERY.filter((p) => p.how === "C"), MIXED = COLORS.map(() => null);
const owned = (c, own) => (c === CURRENT ? own : c !== null && typeof c === "object" ? (c[0] >= 0 ? (c[0] | (Math.round(Math.min(1, Math.max(0, px(c[1]))) * 255) << 24)) >>> 0 : late.reads === null ? own : late.reads.mixes(c, own)) : c);


function turnTo(t, F, U, w) {
  const which = t[0];
  if (which === TURN.translate) { flat(t[1]); const x = LX, xp = LP; flat(t[2]); U[w] = which; F[w + 1] = x; F[w + 2] = xp; F[w + 3] = LX; F[w + 4] = LP; return 1; }
  if (which === TURN.matrix) {
    const moves = t[5] !== 0 || t[6] !== 0; if (moves) { U[w] = TURN.translate; F[w + 1] = typeof t[5] === "number" ? t[5] : px(t[5]); F[w + 2] = 0; F[w + 3] = typeof t[6] === "number" ? t[6] : px(t[6]); F[w + 4] = 0; w += TURN_WORDS; }
    U[w] = which; for (let i = 1; i < 5; i++) F[w + i] = typeof t[i] === "number" ? t[i] : px(t[i]); return moves ? 2 : 1;
  }
  U[w] = which; F[w + 2] = F[w + 3] = F[w + 4] = 0;
  if (which === TURN.perspective) { const d = typeof t[1] === "number" ? t[1] : px(t[1]); F[w + 1] = d > 0 ? 1 / Math.max(d, 1) : 0; return 1; }
  F[w + 1] = 0; for (let i = 1; i < t.length; i++) F[w + i] = typeof t[i] === "number" ? t[i] : px(t[i]);
  return 1;
}

export const M4 = new Float64Array(16), F4 = new Float64Array(16), N4 = new Float64Array(16), ones = () => { M4.fill(0); M4[0] = M4[5] = M4[10] = M4[15] = 1; };
export function onto(F, U, w, wide, high) {
  const kind = U[w], v = F[w + 1]; if (kind === 0) return;
  F4.fill(0); F4[0] = F4[5] = F4[10] = F4[15] = 1;
  if (kind === TURN.rotatex) { F4[5] = Math.cos(v); F4[6] = Math.sin(v); F4[9] = -Math.sin(v); F4[10] = Math.cos(v); }
  else if (kind === TURN.rotatey) { F4[0] = Math.cos(v); F4[2] = -Math.sin(v); F4[8] = Math.sin(v); F4[10] = Math.cos(v); }
  else if (kind === TURN.translatez) F4[14] = v;
  else if (kind === TURN.perspective) { F4[11] = -v; F4[3] = F[w + 2]; F4[7] = F[w + 3]; }
  else if (kind === TURN.translate) { F4[12] = F[w + 1] + F[w + 2] * wide; F4[13] = F[w + 3] + F[w + 4] * high; }
  else if (kind === TURN.rotate) { F4[0] = Math.cos(v); F4[1] = Math.sin(v); F4[4] = -Math.sin(v); F4[5] = Math.cos(v); }
  else if (kind === TURN.scale) { F4[0] = F[w + 1]; F4[5] = F[w + 2]; }
  else if (kind === TURN.skew) { F4[1] = Math.tan(F[w + 2]); F4[4] = Math.tan(F[w + 1]); }
  else if (kind === TURN.matrix) { F4[0] = F[w + 1]; F4[1] = F[w + 2]; F4[4] = F[w + 3]; F4[5] = F[w + 4]; }
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) N4[c * 4 + r] = M4[r] * F4[c * 4] + M4[4 + r] * F4[c * 4 + 1] + M4[8 + r] * F4[c * 4 + 2] + M4[12 + r] * F4[c * 4 + 3];
  M4.set(N4);
}

const TURN_F = new Float64Array(2 * TURN_WORDS), TURN_U = new Uint32Array(2 * TURN_WORDS);
function turnsTo(val, F, U, at) {
  let list = [];
  for (const t of val) for (let n = turnTo(t, TURN_F.fill(0), TURN_U, 0), k = 0; k < n; k++) { const w = k * TURN_WORDS; list.push([TURN_U[w], TURN_F[w + 1], TURN_F[w + 2], TURN_F[w + 3], TURN_F[w + 4]]); }
  list = list.filter((v) => !(v[0] === TURN.translate && v[1] === 0 && v[2] === 0 && v[3] === 0 && v[4] === 0) && !(v[0] === TURN.scale && v[1] === 1 && v[2] === 1) && !(v[0] === TURN.rotate && v[1] === 0) && !(v[0] === TURN.skew && v[1] === 0 && v[2] === 0));
  
  const deep = (v) => v[0] >= TURN.rotatex, part = (v) => v[0] === TURN.translate && (v[2] !== 0 || v[4] !== 0), apart = list.slice(list.findIndex(deep), list.findLastIndex(deep) + 1).some(part), plain = (v) => !part(v) && !(apart && deep(v));
  while (list.length > TURNS) {
    let from = -1, most = 2;
    for (let i = 0; i < list.length; ) { let j = i; while (j < list.length && plain(list[j])) j++; if (j - i > most) { most = j - i; from = i; } i = j > i ? j : i + 1; }
    if (from < 0) break;
    ones(); for (let i = from; i < from + most; i++) onto(list[i], list[i], 0, 0, 0);
    const h = M4[15] || 1, x = M4[12] / h, y = M4[13] / h, hx = M4[3] / h, hy = M4[7] / h, is = [[TURN.translate, x, 0, y, 0], [TURN.matrix, M4[0] / h - x * hx, M4[1] / h - y * hx, M4[4] / h - x * hy, M4[5] / h - y * hy]]; if (hx !== 0 || hy !== 0) is.push([TURN.perspective, 0, hx, hy, 0]);
    if (is.length === most) break; list.splice(from, most, ...is);
  }
  for (let k = 0; k < list.length && k < TURNS; k++) { const w = at + k * TURN_WORDS; U[w] = list[k][0]; for (let i = 1; i < 5; i++) F[w + i] = list[k][i]; }
}
function put(p, val, F, U, I, at, uF, uo, fs) {
  switch (p.how) {
    case "K": U[at] = val; break;
    case "I": case "Z": I[at] = typeof val === "number" ? val : px(val); break;
    
    case "C": if (val === CURRENT || (val !== null && typeof val === "object" && !(val[0] >= 0))) { CUR |= 1 << p.ci; U[at] = 0; MIXED[p.ci] = val === CURRENT ? null : val; } else { CUR &= ~(1 << p.ci); U[at] = owned(val, 0); } break;
    case "N": if (p.w === SCALE && p.where === 1) { F[at] = typeof val[0] === "number" ? val[0] : px(val[0]); F[at + 1] = typeof val[1] === "number" ? val[1] : px(val[1]); } else F[at] = p.name === "font-size" ? fs : p.name === "font-weight" ? (val === "bolder" ? (uF[uo] < 400 ? 400 : uF[uo] < 600 ? 700 : 900) : val === "lighter" ? (uF[uo] < 600 ? 100 : uF[uo] < 800 ? 400 : 700) : typeof val === "number" ? val : px(val)) : typeof val === "number" ? val : px(val); break;
    case "L":
      if (p.name === "line-height") { if (val === "normal") { F[at] = NaN; U[at + 1] = 3; } else if (Array.isArray(val) && val[0] === "em") { F[at] = 0; F[at + 1] = typeof val[1] === "number" ? val[1] : px(val[1]); } else { flat(val); F[at] = LX + LP * fs; F[at + 1] = 0; } }
      else if (p.y !== 0) { len(val[0], F, U, at); len(val[1], F, U, at - p.w + p.y); }
      else len(val, F, U, at);
      break;
    case "T": {
      for (let i = 0; i < TURNS * TURN_WORDS; i++) U[at + i] = 0;
      let n = 0; if (val !== null) for (let k = 0; k < val.length; k++) n += val[k][0] === TURN.matrix && (val[k][5] !== 0 || val[k][6] !== 0) ? 2 : 1;
      if (n > TURNS) turnsTo(val, F, U, at); else if (n !== 0) for (let k = 0, w = at; k < val.length; k++) w += turnTo(val[k], F, U, w) * TURN_WORDS;
      break;
    }
    case "S": break;
  }
}

const placesOf = (position, will) => (position === 3 ? BIT_FIXED : position === 2 ? BIT_PLACED : 0) | (position !== 0 ? BIT_HOLDS : 0) | (will !== 0 ? BIT_WILLS : 0), PLACES = BIT_FIXED | BIT_PLACED | BIT_HOLDS | BIT_WILLS;

export function headed(a) { const o = a * INK_WORDS; INKS.u[o + INK_BITS] = bitsOf(INKS.f, INKS.u, o) | (INKS.u[o + INK_BITS] & PLACES); INKS.u[o + INK_PARTS] = partsOf(INKS.f, INKS.u, o); }
const TURNED = P.transform.w, ROTATE = P.rotate.w, SCALE = P.scale.w, SCALE_Y = P["scale-y"].w, MOVE_X = P.translate.w, MOVE_Y = P["translate-y"].w, OVER_X = P["overflow-x"].w, OVER_Y = P["overflow-y"].w, VISIBLE = P.visibility.w, OPACITY = P.opacity.w, ROUND = P["border-top-left-radius"].w;
function bitsOf(F, U, o) {
  let bits = 0;
  if (U[o + TURNED] || F[o + ROTATE] || F[o + SCALE] !== 1 || F[o + SCALE_Y] !== 1 || F[o + MOVE_X] || F[o + MOVE_X + 1] || F[o + MOVE_Y] || F[o + MOVE_Y + 1]) bits |= BIT_TURNS;
  if (U[o + OVER_X]) bits |= BIT_CLIPS_X; if (U[o + OVER_Y]) bits |= BIT_CLIPS_Y;
  if (U[o + VISIBLE]) bits |= BIT_HIDDEN; if (F[o + OPACITY] < 1) bits |= BIT_FADES;
  
  for (let a = o + ROUND; a < o + ROUND + 16; a += 4) if (F[a] !== 0 || F[a + 1] !== 0) bits |= BIT_ROUND;
  if (U[o + CLIP]) bits |= BIT_SHAPED; if (U[o + FILTER] && (INKS.u[U[o + FILTER] + SHADOW_HEAD + 5] & 255) === 0) bits |= BIT_CASTS; if (U[o + HUED] && INKS.u[U[o + HUED] + 2] !== 0) bits |= BIT_CASTS;
  return bits;
}




const PLANS = [], FULL = -1, spare = [], KEYS = [], parts = (sid) => { const key = KEYS[sid]; if (key !== undefined) { found.delete(key); KEYS[sid] = undefined; } };

function holey(val, into) { if (!Array.isArray(val)) { if (val !== null && typeof val === "object") for (const k in val) holey(val[k], into); return; } if (val[0] === HOLE) { if (!into.includes(val[1])) into.push(val[1]); return; } for (let i = 0; i < val.length; i++) holey(val[i], into); }

const PLAIN = EVERY.map((p) => ("LNTC".includes(p.how) && !p.inherits && p.name !== "text-decoration-color" && !/^border-(top|right|bottom|left)-width$/.test(p.name) && p.starts !== null ? (p.name === "scale" ? 2 : p.y !== 0 ? p.y - p.w + 2 : p.wide) : 0));
export function owns() {
  const sid = spare.length ? spare.pop() : S.n++, lay = (LAY.n ||= 1), ink = (INKS.n ||= 1);
  if (S.own[sid] !== 1) { $z(LAY.n += $adds(1)); $z(INKS.n += $adds(1)); room(LAY, (lay + 1) * LAY_WORDS); room(INKS, (ink + 1) * INK_WORDS); S.lay[sid] = lay; S.ink[sid] = ink; }
  S.own[sid] = 1; S.inh[sid] = 0; S.vars[sid] = null; PLANS[sid] = null; return sid;
}

export function frees(sid) { if (S.own[sid] === 1) { parts(sid); PLANS[sid] = null; spare.push(sid); } }

export function finds(sid, shapes, up, holes, lacks = null) {
  const inh = S.inh[up], key = keyOf(shapes, inh, holes), had = lacks === null ? stands(key, shapes, inh, holes) : undefined;
  if (had !== undefined) { const of = had[0]; if (of === sid) return 0; parts(sid); return lies(sid, LAY.u, S.lay[of] * LAY_WORDS, INKS.u, S.ink[of] * INK_WORDS, S.inh[of], S.vars[of], PLANS[of]); }
  parts(sid); const r = cascade(shapes, up, holes, lacks, sid); if (stays(key, sid, shapes, inh, holes)) KEYS[sid] = key; return r;
}

function lies(into, L, l, I, i, inh, vs, plan) {
  const lo = S.lay[into] * LAY_WORDS, io = S.ink[into] * INK_WORDS; let r = differs(LAY.u, lo, L, l, INKS.u, io, I, i);
  for (let k = 0; k < LAY_WORDS; k++) LAY.u[lo + k] = L[l + k]; for (let k = 0; k < INK_WORDS; k++) INKS.u[io + k] = I[i + k];
  if (S.inh[into] !== inh) { if (S.inh[into] !== 0) r |= INHERITS; S.inh[into] = inh; }
  S.vars[into] = vs; PLANS[into] = plan;
  if (r !== 0 && late.wrote !== null) late.wrote(into);
  return r;
}


export function values(sid, holes, up, which = -1) {
  const plan = PLANS[sid]; if (plan === null || plan === undefined || plan === FULL || beside.at !== 0 || beside.off !== 0 || (plan[0] & which) !== 0) return FULL;
  parts(sid);
  const lo = S.lay[sid] * LAY_WORDS, io = S.ink[sid] * INK_WORDS, uL = S.lay[up] * LAY_WORDS, uI = S.ink[up] * INK_WORDS;
  CX.holes = holes; CX.vw = GLASS.wide; CX.vh = GLASS.high; CX.safe = safes(); CX.em = LAY.f[lo + FONT_SIZE];
  CX.face = LAY.u[lo + LAY_FACE]; CX.lh = -1; lineRow = lo;
  let r = 0, inked = false;
  for (let i = 1; i < plan.length; i += 3) {
    if ((plan[i + 2] & which) === 0) continue;
    const p = EVERY[plan[i]], ink = p.where === 1, t = ink ? INKS : LAY, o = (ink ? io : lo) + p.w, wide = PLAIN[plan[i]];
    for (let k = 0; k < wide; k++) WAS[k] = t.u[o + k];
    put(p, plan[i + 1], t.f, t.u, t.i, o, ink ? INKS.f : LAY.f, (ink ? uI : uL) + p.w, CX.em);
    for (let k = 0; k < wide; k++) if (WAS[k] !== t.u[o + k]) {
      r |= p.reach; inked ||= ink;
      if (!ink) { if (WAS[1] | t.u[o + 1]) late.wrote?.(sid); else if ((p.w - P.top.w) >>> 3) late.wrote?.(sid, p.w); }
      break;
    }
  }
  
  if (inked) {
    const was = INKS.u[io + INK_BITS], bits = bitsOf(INKS.f, INKS.u, io) | (was & PLACES), wasP = INKS.u[io + INK_PARTS], parts = partsOf(INKS.f, INKS.u, io);
    if (bits !== was || parts !== wasP) { late.wrote?.(sid); r |= heads(was, bits, wasP, parts); INKS.u[io + INK_BITS] = bits; INKS.u[io + INK_PARTS] = parts; }
  }
  return r;
}
const WAS = new Uint32Array(32);

const FONT_SIZE = P["font-size"].w, POSITION = P.position.w, WILL = P["will-change"].w, DISPLAY = P.display.w, FAMILY = P["font-family"].w, WEIGHT = P["font-weight"].w, SLANT = P["font-style"].w, STROKE = P["-webkit-text-stroke"].w, NEAR = P["image-rendering"].w;

const REACHES = [new Uint16Array(LAY_WORDS), new Uint16Array(INK_WORDS)]; for (const p of EVERY) REACHES[p.where].fill(p.reach, p.w, p.w + p.wide); REACHES[0][LAY_FACE] = P["font-family"].reach;

let UP = 0, UL = 0, UI = 0, FS = 16, UFS = 16, TOOK = false;

const BARE = [];
function bared() {
  TL.u.fill(0); TI.u.fill(0); CUR = 0;
  for (let i = 0; i < EVERY.length; i++) {
    const p = EVERY[i], t = p.where ? TI : TL; if (p.starts === null) continue;
    if (p.inherits && UP !== 0) takes(p); else put(p, startOf(p), t.f, t.u, t.i, p.w, t.f, p.w, 16);
  }
  TL.u[LAY_FACE] = UP !== 0 ? LAY.u[UL + LAY_FACE] : pick(null, TL.f[WEIGHT], TL.u[SLANT]);
  return { l: TL.u.slice(), i: TI.u.slice(), cur: CUR, heed: UP !== 0 && ((INKS.u[UI + FILTER] !== 0 && bare(INKS.u, INKS.f, UI)) || INKS.u[UI + HUED] !== 0 || LAY.u[UL + STROKE] !== 0) ? HEED[P.filter.nth] : 0 };
}

function takes(p) { const u = p.where ? INKS.u : LAY.u, o = (p.where ? UI : UL) + p.w, t = p.where ? TI.u : TL.u; for (let k = 0; k < p.wide; k++) t[p.w + k] = u[o + k]; }

const isWide = (val) => typeof val === "string" && (val === "initial" || val === "unset" || val === "inherit"), said = (name) => { const i = NTH.get(name); return ON[i] === turn && !isWide(VAL[i]) ? VAL[i] : undefined; };
const takesUp = (p) => { const val = ON[p.nth] === turn ? VAL[p.nth] : undefined, up = val === "inherit" || ((val === undefined || val === "unset") && p.inherits && UP !== 0); if (up && !p.inherits) TOOK = true; return up; };

function one(p) {
  let val = VAL[p.nth]; const t = p.where ? TI : TL; if (p.starts === null) return;
  if (isWide(val)) { if (p !== P.scale && p !== P.rotate && takesUp(p)) { if (p.how === "C") CUR &= ~(1 << p.ci); takes(p); return; } val = startOf(p); }
  padding = p === PADDING; put(p, val, t.f, t.u, t.i, p.w, p.where ? INKS.f : LAY.f, (p.where ? UI : UL) + p.w, FS); padding = false;
}

const S_ = (name, made) => { const p = P[name]; if (takesUp(p)) takes(p); else (p.where ? TI : TL).u[p.w] = kept(made(said(name))); };
const lists_ = (w, v, lay) => { const k = kept(v); if (k !== 0 && !laid[k]) { lending = lentFor[k] = []; laid[k] = lay(KEPT[k], k); lending = null; } TI.u[w] = k === 0 ? 0 : laid[k]; };
const G_ = (name, made, lay) => { const p = P[name]; if (takesUp(p)) takes(p); else lists_(p.w, made(said(name)), lay); };
const toneOf = (c) => owned(c, TI.u[TONE]), boxShadows = (list, k) => laysShadows(list, k, SHADOW_WORDS), wordShadows = (list, k) => laysShadows(list, k, WORD_SHADOW_WORDS);

const GIVES = 1 << 20, FACES = 1 << 21, MADE = [
  ["font-family", () => S_("font-family", (val) => val ?? null)], ["cursor", () => S_("cursor", (val) => (val === "auto" ? null : val))],
  ...["grid-template-columns", "grid-template-rows", "grid-auto-columns", "grid-auto-rows"].map((name) => [name, () => S_(name, (val) => (val ? tracked(val) : null))]),
  ["box-shadow", () => G_("box-shadow", (val) => val?.map((s) => [px(s[0]), px(s[1]), Math.max(0, px(s[2])), px(s[3]), toneOf(s[4]), s[5]]), boxShadows)],
  ["text-shadow", () => G_("text-shadow", (val) => val?.map((s) => [px(s[0]), px(s[1]), Math.max(0, px(s[2])), toneOf(s[4])]), wordShadows)],
  ["filter -webkit-text-stroke-width -webkit-text-stroke-color paint-order", filters],
  ["clip-path", () => G_("clip-path", (val) => (val && val !== "none" ? { kind: val.kind, v: val.v.map(pair) } : null), laysShape)],
  
  
  ["background-image background-clip", () => G_("background-image", (was) => {
    const org = said("background-origin"), clp = said("background-clip"), box = (a, i) => (Array.isArray(a) ? a[i % a.length] % 3 : 0), val = Array.isArray(was) ? was : ["none"], last = val.length - 1, under = box(clp, last);
    if (val.every((x) => x === "none") && under === 0) return null;
    const pos = said("background-position"), posx = said("background-position-x"), posy = said("background-position-y"), size = said("background-size"), rep = said("background-repeat"), nth = (a, i) => (a ? a[i % a.length] : undefined);
    return val.map((im, i) => (im === "none" ? (i === last && under !== 0 ? { image: { kind: "none" }, repeat: [0, 0], origin: 0, clip: under } : null) : { image: im.url !== undefined ? im : ramped(im), spot: [pair(nth(posx, i) ?? nth(pos, i)?.[0] ?? ["%", 0]), pair(nth(posy, i) ?? nth(pos, i)?.[1] ?? ["%", 0])], fit: sized(nth(size, i)), repeat: nth(rep, i) ?? [1, 1], origin: box(org, i), clip: box(clp, i), near: TL.u[NEAR] !== 0 })).filter(Boolean);
  }, laysLayers)],
  ["border-image-source", () => G_("border-image-source", (val) => (val && val !== "none" ? { url: val.url, slice: said("border-image-slice") ?? [["%", 100], ["%", 100], ["%", 100], ["%", 100], 0], again: said("border-image-repeat") ?? [0, 0], near: TL.u[NEAR] !== 0 } : null), (y, k) => {
    const o = lends(FRAME_WORDS), cell = pictured(y.url), U = INKS.u, F = INKS.f; U[o] = 1; U[o + 1] = k; U[o + F_CELL] = cell; U[o + F_MIDDLE] = y.slice[4] | (y.again[0] << 1) | (y.again[1] << 3) | (y.near ? 32 : 0);
    for (let i = 0; i < 4; i++) { const v = y.slice[i]; F[o + F_SLICE + i * 2] = typeof v === "number" ? v : 0; F[o + F_SLICE + i * 2 + 1] = typeof v === "number" ? 0 : v[1] / 100; }
    told(o, FRAME_WORDS); return o;
  })],
  ["transition-duration", () => { const prop = said("transition-property") ?? ["all"], dur = said("transition-duration") ?? [0], ease = said("transition-timing-function"), delay = said("transition-delay"), out = []; for (let i = 0; i < prop.length; i++) { const d = dur[i % dur.length]; if (d > 0 && prop[i] !== "none") out.push([prop[i], d, ease ? ease[i % ease.length] : [0.25, 0.1, 0.25, 1], delay ? delay[i % delay.length] : 0]); } TI.u[P.transition.w] = kept(out); }],
  ["animation-name", () => { const name = said("animation-name") ?? [], out = [], g = (k, d) => { const a = said("animation-" + k); return (i) => (a ? a[i % a.length] : d); }, dur = g("duration", 0), ease = g("timing-function", [0.25, 0.1, 0.25, 1]), delay = g("delay", 0), count = g("iteration-count", 1), dir = g("direction", 0), fill = g("fill-mode", 0); for (let i = 0; i < name.length; i++) if (name[i] !== "none") out.push([name[i], dur(i), ease(i), delay(i), count(i) === Infinity ? -1 : count(i), dir(i), fill(i)]); TI.u[P.animation.w] = kept(out); }],
  
  ["backdrop-filter", () => G_("backdrop-filter", (val) => { if (!val || typeof val !== "object") return null; const blur = Math.hypot(...val.blur.map(px)); return blur > 0 || val.hues.length !== 0 ? [blur, ...val.hues.map(([name, k]) => hueOf(name, k))] : null; }, (list, k) => { const o = laysHues([list.length - 1, ...list.slice(1)], k); INKS.f[o + 3] = list[0]; return o; })],
];
const heeds = (name) => MADE.reduce((is, [names], k) => (names.split(" ").includes(name) ? is | (1 << k) | (k === 8 ? GIVES : 0) : is), (P[name]?.inherits ? GIVES : 0) | (/^font-(family|weight|style)$/.test(name) ? FACES : 0));


const OFFS = [["right", "left", "width"], ["top", "bottom", "height"], ["left", "right", "width"]].map(([near, far, long]) => [P[near], P[far], P[long], P["padding-" + near]]);
const sideOf = (p) => (TL.f[p.w] === TL.f[p.w] ? 1 : TL.u[p.w + 1] >= EXPR ? NaN : 0), atEdge = (p) => TL.f[p.w] <= 0 && TL.f[p.w + 1] === 0, isAll = (p) => TL.f[p.w] === 0 && TL.f[p.w + 1] === 1;
function unread() {
  READ |= OF_GLASS; const s = GLASS.safe; if (s[0] + s[1] + s[3] === 0) return;
  for (let e = 0; e < 3; e++) {
    const [near, far, long, pad] = OFFS[e], n = sideOf(near), f = sideOf(far); if ((beside.asks & (4096 << (e === 0 ? 1 : e === 1 ? 0 : 3))) !== 0 || !(n + f > 0) || (e === 1 && n === 0)) continue;
    const at = n === 1 ? near : far, fills = atEdge(at) && (n + f === 2 ? atEdge(far) : isAll(long)), p = fills ? pad : at; if (TL.f[p.w] !== TL.f[p.w]) continue;
    if (((beside.off / CLEAR) | 0) === e + 1) TL.f[p.w] += (beside.off % CLEAR) * (p === far ? -1 : 1); beside.asks |= (fills ? 1 : n + f === 2 ? 2 : 6) << (3 + 3 * e);
  }
}
const NTH = new Map(EVERY.map((p) => [p.name, p.nth])), VAL = EVERY.map(() => null), ON = EVERY.map(() => 0), LISTED = EVERY.map(() => 0), HEED = EVERY.map((p) => heeds(p.name));


function ownFace() { for (const name of ["font-weight", "font-style"]) if (ON[P[name].nth] === turn) one(P[name]); if (ON[P["font-family"].nth] === turn) MADE[0][1](); return pick(KEPT[TL.u[FAMILY]], TL.f[WEIGHT], TL.u[SLANT]); }
function ownLine() {
  if (UP !== 0) { const lp = LAY.f[UL + LINE_AT]; if (lp !== lp) { READ |= OF_FACE; const m = metrics(LAY.u[UL + LAY_FACE]); CX.lh = Math.round(m[0] * UFS) + Math.round(m[1] * UFS) + Math.round(m[2] * UFS); } else CX.lh = lp + Math.fround(LAY.f[UL + LINE_AT + 1] * UFS); } else CX.lh = FS * 1.2;
  const p = P["line-height"]; if (ON[p.nth] === turn) one(p); CX.lh = -1; LH[0] = TL.f[LINE_AT]; LH[1] = TL.f[LINE_AT + 1];
}

function filters() {
  
  const castsOf = (row) => (row !== 0 ? KEPT[INKS.u[row + 1]] : []), above = UP !== 0 && bare(INKS.u, INKS.f, UI) ? castsOf(INKS.u[UI + FILTER]) : [];
  const cast = [], hues = []; for (const f of said("filter") ?? []) if (typeof f[0] === "string") hues.push([cast.length, hueOf(f[0], f[1])]); else cast.push(f);
  const upHues = UP !== 0 && INKS.u[UI + HUED] !== 0 ? KEPT[INKS.u[INKS.u[UI + HUED] + 1]].slice(1) : [];
  TI.u[HUED] = 0; if (hues.length !== 0 || upHues.length !== 0) lists_(HUED, [hues.length, ...hues.map((h) => h[1]), ...upHues], laysHues);
  
  lists_(FILTER, [...cast.map((s, i) => [px(s[0]), px(s[1]), 2 * Math.max(0, px(s[2])), 0, toneOf(s[4]), hues.filter(([at]) => at <= i).length << 8]), ...above.map((s) => [...s.slice(0, 5), 2 | ((hues.length + (s[5] >>> 8)) << 8)])].slice(0, SHADOWS_MOST), boxShadows);
  const f = TI.u[FILTER], mine = !takesUp(P["text-shadow"]); let words = null;
  if (above.length !== 0 && !mine) { const all = castsOf(TI.u[WORD_SHADOWS]); words = all.slice(0, Math.max(0, all.length - above.length)); }
  if (f !== 0 && bare(TI.u, TI.f, 0)) words = [...(words ?? castsOf(TI.u[WORD_SHADOWS])), ...castsOf(f).map((s) => [s[0], s[1], s[2], s[4], s[5] >>> 8])].slice(0, SHADOWS_MOST);
  
  const given = UP !== 0 && LAY.u[UL + STROKE] !== 0 ? KEPT[LAY.u[UL + STROKE]] : [0, CURRENT, 0], wide = said("-webkit-text-stroke-width"), own = said("-webkit-text-stroke-color"), hue = own?.[0] >= 0 ? toneOf(own) : own ?? given[1], under = said("paint-order") ?? given[2];
  const stroke = [wide === undefined ? given[0] : Math.max(0, px(wide)), hue, under]; TL.u[STROKE] = stroke[0] > 0 || stroke[1] !== CURRENT || stroke[2] !== 0 ? kept(stroke) : 0;
  if (stroke[0] > 0 || (!mine && given[0] > 0)) words = [...(stroke[0] > 0 ? [[0, under, -stroke[0], toneOf(hue)]] : []), ...(words ?? castsOf(TI.u[WORD_SHADOWS])).filter((s) => s[2] >= 0)].slice(0, SHADOWS_MOST);
  if (words !== null) lists_(WORD_SHADOWS, words, wordShadows);
}
function cascade(shapes, up, holes, lacks, into = 0) {
  turn++; many = 0; OWN = null; OVER = S.vars[up]; marked = TOOK = false; READ = 0;
  for (let i = 0; i < shapes.length; i++) lays(shapes[i], lacks, holes);
  UP = up; UL = S.lay[up] * LAY_WORDS; UI = S.ink[up] * INK_WORDS; const inhUp = up === 0 ? 0 : S.inh[up];
  let B = up !== 0 && inhUp === 0 ? undefined : BARE[inhUp];
  if (B === undefined) { B = bared(); if (up === 0 || inhUp !== 0) BARE[inhUp] = B; } else { TL.u.set(B.l); TI.u.set(B.i); }
  CUR = B.cur; for (let i = 0; i < MIXED.length; i++) MIXED[i] = null;
  CX.holes = holes; CX.vw = GLASS.wide; CX.vh = GLASS.high; CX.safe = safes(); beside.asks = 0;
  
  UFS = up ? LAY.f[UL + FONT_SIZE] : 16; CX.em = UFS; CX.lh = -1; CX.face = up ? LAY.u[UL + LAY_FACE] : -1; lineRow = up ? UL : -1; facing = rootFace; lining = rootLine;
  { const i = P["font-size"].nth, fs = ON[i] === turn ? VAL[i] : "unset"; FS = fs === "unset" || fs === "inherit" ? UFS : fs === "initial" ? 16 : flat(fs) ? LX + LP * UFS : UFS; if (!(FS >= 0)) FS = UFS; if (FS > 10000) FS = 10000; }
  CX.em = FS; CX.face = -1; CX.lh = -1; lineRow = -1; facing = ownFace; lining = ownLine;
  let heed = B.heed; for (let k = 0; k < many; k++) { const i = LISTED[k]; heed |= HEED[i]; if (i < EVERY.length) one(EVERY[i]); }
  for (let m = heed & (GIVES - 1); m !== 0; m &= m - 1) MADE[31 - Math.clz32(m & -m)][1]();
  for (let k = 0; k < 4; k++) if (TI.u[B_LINE[k]] < 2) TI.f[B_WIDTH[k]] = 0;
  
  if ((CUR >> P.color.ci) & 1) TI.u[TONE] = owned(MIXED[P.color.ci] ?? CURRENT, up ? INKS.u[UI + TONE] : 0xffffffff);
  for (let k = 0; k < COLORS.length; k++) { const q = COLORS[k]; if (((CUR >> k) & 1) === 1 && q.w !== TONE) TI.u[q.w] = owned(MIXED[k] ?? CURRENT, TI.u[TONE]); }
  { const ox = TI.u[OVER_X], oy = TI.u[OVER_Y]; if ((ox === 0) !== (oy === 0)) { if (ox === 0 && oy !== 2) TI.u[OVER_X] = 4; if (oy === 0 && ox !== 2) TI.u[OVER_Y] = 4; } }
  
  
  if (up !== 0 && INKS.u[UI + DLINE] !== 0) { const pos = TL.u[POSITION], d = TL.u[DISPLAY]; if (pos < 2 && d !== 3 && d !== 5 && d !== 7) { if (TI.u[DLINE] === 0) TI.u[DTONE] = INKS.u[UI + DTONE]; TI.u[DLINE] |= INKS.u[UI + DLINE]; } }
  
  if (beside.at !== 0 && (beside.asks & 3) !== 0 && (centers(TL.u) || !bare(TI.u, TI.f, 0))) for (const [l, r] of SIDES) {
    const u = TL.u, n = l.wide; let as = true; for (let i = 0; i < n; i++) { WAS[i] = u[l.w + i]; WAS[n + i] = u[r.w + i]; }
    CX.safe = GLASS.safe; if (ON[l.nth] === turn) one(l); if (ON[r.nth] === turn) one(r); CX.safe = safes();
    for (let i = 0; i < n; i++) if (u[l.w + i] !== u[r.w + i]) as = false;
    for (let i = 0; i < n; i++) { u[l.w + i] = WAS[as ? n + i : i]; u[r.w + i] = WAS[n + i]; }
  }
  if (TL.u[POSITION] > 1) unread(); beside.asks &= 4095;
  TI.u[INK_BITS] = bitsOf(TI.f, TI.u, 0) | placesOf(TL.u[POSITION], TL.i[WILL]); TI.u[INK_PARTS] = partsOf(TI.f, TI.u, 0);
  if ((heed & FACES) !== 0) TL.u[LAY_FACE] = pick(KEPT[TL.u[FAMILY]], TL.f[WEIGHT], TL.u[SLANT]);
  if (late.grids !== null && (TL.u[DISPLAY] | 1) === 7) { late.grids(); TL.u[DISPLAY] = 0; READ |= OF_GLASS; }
  beside.read = READ;
  
  const own = OWN === null ? null : Object.freeze(plain(OWN)), varsOf = own !== null ? kept(own) : inhUp !== 0 ? INHS.u[inhUp * INH_WORDS + INH_VARS] : 0; let inh = inhUp;
  if ((heed & GIVES) !== 0 || own !== null || inhUp === 0 || TI.u[DLINE] !== 0 || INHS.u[inhUp * INH_WORDS + INH_LINE] !== 0) {
    let k = 0; for (let i = 0; i < GIVEN[0].length; i++) TH.u[k++] = TL.u[GIVEN[0][i]]; for (let i = 0; i < GIVEN[1].length; i++) TH.u[k++] = TI.u[GIVEN[1][i]];
    TH.u[k] = TI.u[DLINE]; TH.u[k + 1] = TI.u[DLINE] !== 0 ? TI.u[DTONE] : 0; TH.u[INH_CASTS] = TI.u[FILTER] !== 0 && bare(TI.u, TI.f, 0) ? TI.u[FILTER] : 0; TH.u[INH_VARS] = varsOf;
    inh = keep(INHS, TH, INH_WORDS, 2);
  }
  const vs = own ?? OVER;
  if (into !== 0) {
    let plan = marked ? FULL : [0]; const marks = [];
    if (plan !== FULL) for (let k = 0; k < many; k++) { const i = LISTED[k], val = VAL[i]; marks.length = 0; holey(val, marks); if (marks.length === 0) continue; let mask = 0; for (const h of marks) mask |= h < 31 ? 1 << h : -1; if (i >= EVERY.length || PLAIN[i] === 0 || (EVERY[i].how === "C" && (!(val[0] >= 0) || (EVERY[i].w === GROUND && TI.u[FILTER] !== 0)))) plan[0] |= mask; else plan.push(i, val, mask); }
    return lies(into, TL.u, 0, TI.u, 0, inh, vs, plan);
  }
  const lay = keep(LAY, TL, LAY_WORDS, 0), ink = keep(INKS, TI, INK_WORDS, 1), key = varsOf === 0 ? lay * 0x4000000 + ink : lay + ":" + ink + ":" + varsOf; let sid = stylesAt.get(key);
  if (sid === undefined) { if (freeS.length) { sid = freeS.pop(); if (late.wrote !== null) late.wrote(sid); } else sid = S.n++; S.made++; S.lay[sid] = lay; S.ink[sid] = ink; S.vars[sid] = vs; S.inh[sid] = inh; stylesAt.set(key, sid); }
  return sid;
}


const heads = (b0, b1, p0, p1) => (p0 !== p1 ? INK | LETTERS | ORDER : 0) | (((b0 ^ b1) & ~(BIT_TURNS | BIT_FADES)) !== 0 ? INK | UNDER : 0) | (((b0 ^ b1) & (BIT_TURNS | BIT_FADES | BIT_SHAPED | BIT_CASTS)) !== 0 ? ORDER : 0) | (((b0 ^ b1) & BIT_TURNS) !== 0 ? PLACED : 0);
const plain = (v) => { const o = {}; for (const k in v) o[k] = v[k]; return o; };
const tracked = (list) => list.map((t) => (typeof t === "string" ? t : typeof t === "number" ? [t, 0] : t[0] === "fr" ? (typeof t[1] === "number" ? t : ["fr", px(t[1])]) : t[0] === "minmax" ? ["minmax", tracked([t[1]])[0], tracked([t[2]])[0]] : t[0] === "fit" ? ["fit", pair(t[1])] : t[0] === "repeat" ? ["repeat", t[1], tracked(t[2])] : pair(t)));
const sized = (s) => (s === undefined || s === "cover" || s === "contain" ? s ?? ["auto", "auto"] : [s[0] === "auto" ? "auto" : pair(s[0]), s[1] === "auto" ? "auto" : pair(s[1])]);


const ramped = (g) => {
  const own = TI.u[P.color.w], stops = g.stops.map(([c, w, m]) => [c === null ? null : owned(c, own), w === null ? null : pair(w), m]);
  for (let i = 0, last = null; i < stops.length; i++) { const s = stops[i]; if (s[0] === null) continue; if (last !== null && typeof last[2]?.[0] === "string") last[2] = late.reads === null ? undefined : late.reads.ramp(last[2][0], last[2][1], last[0], s[0]); last = s; }
  return { ...g, to: typeof g.to[0] === "string" ? px(g.to) : g.to, spot: g.spot.map(pair), reach: Array.isArray(g.reach) ? g.reach.map(pair) : g.reach, stops };
};


function differs(A, a, B, b, I, i, J, j) {
  let r = 0, inked = false;
  if (A !== B || a !== b) for (let k = 0; k < LAY_WORDS; k++) if (A[a + k] !== B[b + k]) r |= REACHES[0][k];
  if (I !== J || i !== j) for (let k = 0; k < INK_WORDS; k++) if (I[i + k] !== J[j + k]) { inked = true; r |= REACHES[1][k]; }
  return inked ? r | heads(I[i + INK_BITS], J[j + INK_BITS], I[i + INK_PARTS], J[j + INK_PARTS]) : r;
}
export const reach = (a, b) => differs(LAY.u, S.lay[a] * LAY_WORDS, LAY.u, S.lay[b] * LAY_WORDS, INKS.u, S.ink[a] * INK_WORDS, INKS.u, S.ink[b] * INK_WORDS) | (S.inh[a] !== S.inh[b] ? INHERITS : 0);

export const INHERITS = 64;

;$run.rule=2;$module("boxes/styles.mjs",$m,{});
