import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lines.mjs";$run.rule=3;const $z=(v)=>{$run.add=0;return v};



import { P, LAY_FACE, RULE, THROUGH, BOX_WORDS as BW, X, Y, W, H, UP, SX, SY, WORDS_AT, WORDS_N, longer } from "./form.mjs";
import { LAY, INKS, store, room, grown } from "./styles.mjs";
import { BOX, ROW, ROW_WORDS as RW, FIRST, NEXT, MARKS, ASKW, PW, MINW, MAXW, SCW, SCH, FB, LB, T0, T1, KNOWS, ROOM, WH, WN, WU, LAYS, INKED, LETTERED, LISTED, NEVER, SAID, S_ALL, moves, marks, writes } from "./rows.mjs";
import { faces, metrics, advance, insides, kern, kerns, crossing, SPANS, ANS, JOINED, joins, textOf, ties, FOLLOWS, BINDS, SPELLS, TAKEN, RUNS } from "./faces.mjs";
import { GLYPH, GLYPH_WORDS as GW, GX, GY, GL, GB, LETTER, LETTER_WORDS, L_CP, L_FACE, L_PX, L_CELL, RUN, runs, frees, cut, asciiOf, letter, cellOf, cells, SOFT } from "./letters.mjs";
import { softs } from "./paints.mjs";
import { KIND as HANDS, TYPES } from "./hangs.mjs";
import { A, O, I_, ST, drops, pause, SHRINK, APART, KP, INF, lay, intrinsic, layOf, inkOf, kindOf, inl, isOut, pad, bord, marg, clips, reads, hasWords, place, far, stays, hide, runEnd, lined, wide, wordOf, shifted, strung } from "./layout.mjs";

const max = Math.max, min = Math.min;
let BF = BOX.f, BU = BOX.u, RI = ROW.i, RU = ROW.u, LF = LAY.f, LU = LAY.u, IU = INKS.u, GF = GLYPH.f, GU = GLYPH.u;
let boxS = BOX, rowS = ROW, layS = LAY, inkS = INKS, glyphS = GLYPH, letterS = LETTER, dropsS = drops;
const drop = () => { ap = rn = 0; BOTH = null; };
function sync() {
  if (BOX) { BF = BOX.f; BU = BOX.u; }
  if (ROW) { RI = ROW.i; RU = ROW.u; }
  if (LAY) { LF = LAY.f; LU = LAY.u; }
  if (INKS) IU = INKS.u;
  if (GLYPH) { GF = GLYPH.f; GU = GLYPH.u; }
  if (boxS !== BOX || rowS !== ROW || layS !== LAY || inkS !== INKS || glyphS !== GLYPH) { tabBox = 0; boxS = BOX; rowS = ROW; layS = LAY; inkS = INKS; glyphS = GLYPH; }
  if (letterS !== LETTER) { inkRound = -1; letterS = LETTER; }
  if (dropsS !== drops) { drops.push(drop); dropsS = drops; }
  if (faces.pauses !== pause) faces.pauses = pause;
  if (grown) grown.lines = sync;
}
const fresh = () => { if (BF !== BOX.f || RI !== ROW.i || LF !== LAY.f || IU !== INKS.u || GF !== GLYPH.f || letterS !== LETTER || dropsS !== drops || grown.lines !== sync) sync(); };
grown.lines = sync;


const LINED = P["text-decoration-line"].w;
const lettersOf = (c) => BU[c * BW + WORDS_AT] + RU[c * RW + WH], cpOf = (g) => LETTER.u[GU[g + GL] * LETTER_WORDS + L_CP];
function softOf(b) { let m = SOFT[b] | 0, n = 0; for (; m !== 0; m &= m - 1) n++; return n; }
const DISPLAY = P.display.w, FONTSIZE = P["font-size"].w, LINEH = P["line-height"].w, LETTERSP = P["letter-spacing"].w, WORDSP = P["word-spacing"].w, WHITE = P["white-space"].w, WBREAK = P["word-break"].w, OWRAP = P["overflow-wrap"].w, TALIGN = P["text-align"].w, DIR = P.direction.w, CASE = P["text-transform"].w, TOVER = P["text-overflow"].w, HEIGHT = P.height.w;




export const TEXT = 0, OPEN = 1, CLOSE = 2, ATOM = 3, FEED = 5, KIND = 7, KINDS = 8, LEVEL = 12, AW = 4;
const OUT = 4, SP1 = 8, SP2 = 16, BRK = 32, ANY = 64, WIDEST = 128, XW = 6;
let AI = new Int32Array(AW * 4096), AX = new Float64Array(XW * 4096), ap = 0; drops.push(drop); faces.pauses = pause;




export const bidi = { is: null, asked: false, asks: (b) => {} };

export const rightly = (c) => (c >= 0x590 && c < 0x900) || c === 0x200f || (c >= 0xfb1d && c < 0xfe00) || (c >= 0xfe70 && c < 0xff00) || (c >= 0x10800 && c < 0x11000) || (c >= 0x1e800 && c < 0x1f000);
let BOTH = null, right = false, fitW = 0x7fffffff;


let sSp = true, sCan = false, sO = -1, pen0 = 0;



const NONE = 0x7fffffff;
let seekBox = 0, tabBox = 0, tabSaid = "", tabLaid = 0, laidN = 0, tabN = 0, T_ORD = new Int32Array(64), T_IN = new Int32Array(64), T_FEEDS = new Int32Array(64), T_AT = new Int32Array(64), T_MORE = new Int32Array(64);

const OP = new Int32Array(256);

let SA = 0, SD = 0, SM0 = 0, SM1 = 0;
const F1 = new Float32Array(1);
function strut(l) {
  const m = metrics(LU[l + LAY_FACE]), px = LF[l + FONTSIZE], m0 = (Math.round(m[0] * px) | 0) * 64, m1 = (Math.round(m[1] * px) | 0) * 64, lp = LF[l + LINEH];
  
  
  F1[0] = LF[l + LINEH + 1] * px;
  const tall = (lp + F1[0]) * 64, h = lp !== lp ? m0 + m1 + (Math.round(m[2] * px) | 0) * 64 : tall < INF ? tall | 0 : INF;
  SM0 = m0; SM1 = m1; SA = m0 + Math.floor((h - m0 - m1) / 128) * 64; SD = h - SA;
}
function push(what, box, a, b) {
  const i = ap++;
  if (i * AW >= AI.length) { AI = longer(AI, AI.length * 2); AX = longer(AX, AX.length * 2); }
  AI[i * AW] = what; AI[i * AW + 1] = box; AI[i * AW + 2] = a; AI[i * AW + 3] = b;
  return i;
}






const C_SPACE = 1, C_AFTER = 2, C_SHUT = 4, C_WIDE = 8, C_RUN = 16, CLS = new Uint8Array(0x2e80), RUN_AT = [0xe01, 0xe3b, 0xe40, 0xe4f, 0xe81, 0xebe, 0xec0, 0xecf, 0xedc, 0xee0, 0x1000, 0x1040, 0x1050, 0x1090, 0x109a, 0x10a0, 0x1780, 0x17d4, 0x17d7, 0x17d8, 0x17dc, 0x17de];
for (let i = 0; i < RUN_AT.length; i += 2) CLS.fill(C_RUN, RUN_AT[i], RUN_AT[i + 1]);
for (const c of [32, 9, 10, 13, 12]) CLS[c] = C_SPACE;
for (const c of [45, 63, 0x200b, 0x2013, 0x2026, 0xe5a, 0xe5b, 0x104a, 0x104b, 0x17d4, 0x17d5, 0x17d6, 0x17d8, 0x17da]) CLS[c] = C_AFTER | C_SHUT;
for (const c of [33, 34, 37, 39, 41, 44, 46, 47, 58, 59, 93, 125, 0x200d, 0x2019, 0x201a, 0x201b, 0x201c, 0x201d]) CLS[c] = C_SHUT;
CLS[0x2014] = C_WIDE;


const STARTS = []; let dictionary = null;
function startsOf(n, t) {
  const kept = STARTS[n]; if (kept !== undefined && kept.of === t) return kept.at;
  const at = new Uint8Array(t.length);
  if (dictionary === null) dictionary = new Intl.Segmenter("th", { granularity: "word" });
  for (let i = 0; i < t.length; i++) {
    let e = i; while (e < t.length && t.charCodeAt(e) < 0x2e80 && CLS[t.charCodeAt(e)] === C_RUN) e++;
    if (e - i > 1) { for (const word of dictionary.segment(t.slice(i, e))) at[i + word.index] = 1; at[i] = 0; i = e; }
  }
  STARTS[n] = { of: t, at };
  return at;
}

const cased = [null, new Map(), new Map()];
function recase(c, how) {
  if (c < 128) return how === 1 ? (c >= 97 && c <= 122 ? c - 32 : c) : c >= 65 && c <= 90 ? c + 32 : c;
  let to = cased[how].get(c);
  if (to === undefined) { const s = String.fromCodePoint(c), t = how === 1 ? s.toUpperCase() : s.toLowerCase(); to = t.codePointAt(0); if (t.length > (to > 0xffff ? 2 : 1)) to = joins(t, 0, t.length); cased[how].set(c, to); }
  return to;
}


function joint(t, i, step, c) {
  const N = t.length, runs = ties(c) & RUNS; let n = step;
  if (c >= 0x1f1e6 && c <= 0x1f1ff && i + n + 1 < N) { const d = t.codePointAt(i + n); if (d >= 0x1f1e6 && d <= 0x1f1ff) n += 2; }
  while (i + n < N) {
    const d = t.codePointAt(i + n), is = ties(d); if ((is & (FOLLOWS | runs)) === 0) break;
    n += d > 0xffff ? 2 : 1;
    if ((is & BINDS) !== 0 && i + n < N) { const e = t.codePointAt(i + n); if ((ties(e) & TAKEN) !== 0) n += e > 0xffff ? 2 : 1; }
  }
  return n;
}

const parted = (t, k) => (t.charCodeAt(k) & 0xfc00) !== 0xdc00 && (ties(t.codePointAt(k)) & FOLLOWS) === 0;

function fits(t, i, n, face, px) {
  const cp = joins(t, i, n); advance(face, cp);
  if (Math.round(ANS[0] * px * 64) <= fitW + 1) return n;
  const w = insides(face, cp); let k = n;
  for (let q = 1; q < n; q++) if (parted(t, i + q)) { if (k < n && Math.round(w[q] * px * 64) > fitW + 1) break; k = q; }
  
  for (let q = k - 1; q > 0; q--) { advance(face, joins(t, i, k)); if (Math.round(ANS[0] * px * 64) <= fitW + 1) break; if (parted(t, i + q)) k = q; }
  return k;
}

function widestOf(face, cp) { const w = insides(face, cp), t = textOf(cp); let from = 0, most = 0; for (let k = 1; k < w.length; k++) if (k === t.length || parted(t, k)) { most = max(most, w[k] - from); from = w[k]; } ANS[0] = most; }
const letterish = (c) => (c >= 48 && c <= 57) || (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || c === 95 || c === 39 || c === 0x2019 || c >= 128;


function tells(to, end, i, ord, fd) { for (; to < end; to++) { T_ORD[to] = ord; T_IN[to] = max(0, to - i); T_FEEDS[to] = fd; } return to; }


const holdsSpaces = (b, ws) => ws === 2 || ws === 3 || (HANDS[b] & TYPES) !== 0;
function words(n, l, write) {
  const t = SAID[n], N = t.length, ws = LU[l + WHITE], pre = ws >= 2, keep = holdsSpaces(n, ws), wrap = ws !== 1 && ws !== 2;
  const ow = LU[l + OWRAP], wb = LU[l + WBREAK], any = wrap && (ow !== 0 || wb === 1 || wb === 3) ? ANY | (ow === 2 ? WIDEST : 0) : 0, how = LU[l + CASE], cw = wb === 2 ? 0 : C_WIDE;
  const face = LU[l + LAY_FACE], px = LF[l + FONTSIZE], ls = LF[l + LETTERSP], wsp = LF[l + WORDSP], wide = faces.list[face].wide, K = kerns(face), ct = cut(face, px, write && cells.far?.(n)), ascii = asciiOf(ct);
  const bo = n * BW, ro = n * RW + ROOM, was = BU[bo + WORDS_N];
  let at = BU[bo + WORDS_AT], had = was, pen = pen0, pc = -1, ord = 0, first = -1, ax0 = 0, widest = 0, p = -1, pk = 0, kp = 0, cap = true, head = 0, more = 0;
  
  if (write !== 0) { const k = inkOf(n), dec = IU[k + LINED], each = (dec & 1) + ((dec >> 1) & 1), soft = softs(n); if (soft !== (SOFT[n] | 0)) { SOFT[n] = soft; marks(n, LISTED); } head = softOf(n) + (each === 0 ? 0 : max(each, RU[n * RW + WU])); more = (dec & 4) !== 0 ? 1 : 0; }
  
  let to = n === seekBox ? 0 : NONE, fd = 0, starts = null;
  
  if (write !== 0 && (RU[ro] < head + N + more || RU[ro] > 4 * max(head + N + more, 16))) { const room = RU[ro], to = runs(max(head + N + more, 4)); frees(at, room, was); at = to; had = BU[bo + WORDS_N] = 0; BU[bo + WORDS_AT] = at; RU[ro] = RUN; marks(n, LISTED); }
  for (let i = 0; i <= N; ) {
    let c = i < N ? t.charCodeAt(i) : -1, step = 1;
    if (c >= 0xd800 && c < 0xdc00 && i + 1 < N) { c = t.codePointAt(i); step = 2; }
    if (i >= to) to = tells(to, i + 1, i, ord, fd);
    const ck = c < 0 ? 0 : c < 0x2e80 ? CLS[c] : c < 0xd800 || c >= 0x1f000 ? C_WIDE : c === 0xfe0f ? C_SHUT : 0, space = (ck & C_SPACE) !== 0;
    if (wrap && (ck & C_RUN) !== 0 && starts === null) starts = startsOf(n, t);
    if (c >= 0x590 && !right) right = rightly(c);
    const kc = BOTH === null || c < 0 ? 0 : BOTH.kindOf(c); let may = false;
    if (first >= 0 && (c < 0 || space || (may = wrap && ((pk & (C_AFTER | cw)) !== 0 || (ck & cw) !== 0 || (starts !== null && starts[i] === 1)) && (ck & C_SHUT) === 0) || kc !== kp)) {
      let what = TEXT | any | (sCan ? BRK : 0) | (kp << KINDS);
      if ((what & BRK) !== 0 && sO >= 0) { AI[sO * AW] |= BRK; what &= ~BRK; }
      const a = push(what, n, first, ord - first); AX[a * XW] = ax0; AX[a * XW + 1] = pen; AX[a * XW + 2] = widest;
      sO = -1; first = -1;
      if (c < 0 || space) sSp = sCan = false; else sCan = may;
    }
    if (c < 0) break;
    kp = kc;
    const base = c; let loose = false;
    if (i + step < N && t.charCodeAt(i + step) >= 0x300) {
      const all = joint(t, i, step, c);
      if (all > step) { step = any !== 0 && (ties(c) & RUNS) !== 0 ? fits(t, i, all, face, px) : all; loose = step < all; c = joins(t, i, step); }
      if (to < i + step && (ties(base) & SPELLS) !== 0) to = tells(to, i + step, i, ord, fd);
    }
    i += step;
    let what = -1;
    if (space) {
      p = -1; pk = 0; cap = true;
      if (c === 10 && pre) { push(FEED, n, 0, 0); fd++; sSp = true; sCan = false; sO = -1; continue; }
      if (keep) what = TEXT | SP2 | (sCan ? BRK : 0) | (kc << KINDS); else if (sSp) continue; else what = TEXT | SP1 | (kc << KINDS);
      c = 32;
    } else {
      p = c; pk = ck;
      if (how !== 0 && c < JOINED) { if (how !== 3) c = recase(c, how); else { if (cap && letterish(c)) c = recase(c, 1); cap = !letterish(p); } }
    }
    
    
    let adv = 0, kv = 0;
    if (c < 128) { adv = wide[c]; if (adv !== adv) { advance(face, c); adv = ANS[0]; } } else { advance(face, c); adv = ANS[0]; }
    if (pc >= 0) { if (pc < 128 && c < 128) { kv = K[pc * 128 + c]; if (kv !== kv) { kern(face, pc, c); kv = ANS[1]; } } else { kern(face, pc, c); kv = ANS[1]; } pen += kv * px; }
    if (write !== 0) { const g = (at + head + ord) * GW; GF[g + GX] = pen; const id = (c < 128 ? ascii[c] : 0) || letter(ct, c); GU[g + GL] = id; GU[g + GB] = LETTER.u[id * LETTER_WORDS + L_CELL] || cellOf(id); }
    const w = adv * px;
    if (what < 0) {
      if (first < 0) { first = ord; ax0 = pen; widest = 0; }
      let most = w; if (c >= JOINED && (any & WIDEST) !== 0 && (ties(base) & RUNS) !== 0) { widestOf(face, c); most = ANS[0] * px; }
      if (most > widest) widest = most;
    }
    if (to !== NONE) { T_AT[ord] = i - step; T_MORE[ord] = fd; }
    const before = pen; pen += w + ls + (c === 32 ? wsp : 0); pc = loose ? -1 : c; ord++; fd = 0;
    if (what >= 0) {
      const a = push(what, n, ord - 1, 1); AX[a * XW] = before; AX[a * XW + 1] = pen;
      if ((what & SP1) !== 0) { sSp = true; sO = -1; }
      sCan = wrap;
    }
  }
  if (to !== NONE) tabN = ord;
  if (write !== 0) {
    for (let i = 0; i < head; i++) GU[(at + i) * GW + GB] = 0;
    for (let i = head + ord; i < had; i++) GU[(at + i) * GW + GB] = 0;
    BU[bo + WORDS_N] = head + ord; RU[n * RW + WH] = head; RU[n * RW + WN] = ord; RU[n * RW + WU] = 0; writes(n, 0);

    
    marks(n, (was === 0) !== (head + ord === 0) ? INKED : LETTERED);
  }
}
const wraps = (l) => LU[l + WHITE] !== 1 && LU[l + WHITE] !== 2;
function collect(c, l, wrap, write) {
  const d = LU[l + DISPLAY];
  if (isOut(l)) { push(OUT, c, 0, 0); return; }
  if (d !== 2) {
    let what = ATOM | (sCan || wrap ? BRK : 0);
    if ((what & BRK) !== 0 && sO >= 0) { AI[sO * AW] |= BRK; what &= ~BRK; }
    push(what, c, 0, 0); sSp = false; sCan = wrap; sO = -1;
    return;
  }
  const open = push(OPEN, c, 0, 0);
  if (sO < 0) sO = open;
  if (write !== 0) { RU[c * RW + MARKS] &= ~LAYS; pen0 = 0; }
  if (hasWords(c)) words(c, l, write); else if (write !== 0 && BU[c * BW + WORDS_N] !== 0) { const o = c * BW, at = BU[o + WORDS_AT], cnt = BU[o + WORDS_N]; RU[c * RW + WH] = RU[c * RW + WN] = RU[c * RW + WU] = 0; for (let i = 0; i < cnt; i++) GU[(at + i) * GW + GB] = 0; BU[o + WORDS_N] = 0; writes(c); marks(c, INKED); }
  const inner = wraps(l);
  for (let k = RI[c * RW + FIRST]; k !== 0; k = RI[k * RW + NEXT]) { const kl = layOf(k); if (LU[kl + DISPLAY] === 0) { if (write !== 0) hide(k); } else collect(k, kl, inner, write); }
  push(CLOSE, c, open, 0);
}
function read(n, l, from, stop, own, write) {
  sSp = true; sCan = false; sO = -1;
  if (own !== 0) words(n, l, write);
  const wrap = wraps(l);
  for (let c = from; c !== stop; c = RI[c * RW + NEXT]) { const cl = layOf(c); if (LU[cl + DISPLAY] === 0) { if (write !== 0) hide(c); } else collect(c, cl, wrap, write); }
}




const RL = new Float64Array(16), RB = new Int32Array(8);
function shut(r) {
  const f = r * 8, b = r * 4;
  if (RB[b + 1] === 0) return;
  const v = RL[f + 3] - RL[f + 2];
  RL[f] += v; if (RL[f + 4] > RL[f + 3]) RL[f + 1] = RL[f + 4] - RL[f + 2] - v;
  RB[b + 1] = 0;
}
function rText(r, a) {
  const f = r * 8, b = r * 4, what = AI[a * AW], sp = what & (SP1 | SP2);
  if (sp === SP1 && RB[b] === 0) return;
  if (RB[b + 1] !== AI[a * AW + 1] || RB[b + 2] !== AI[a * AW + 2]) { shut(r); RB[b + 1] = AI[a * AW + 1]; RL[f + 2] = RL[f + 3] = RL[f + 4] = AX[a * XW]; }
  RB[b + 2] = AI[a * AW + 2] + AI[a * AW + 3]; RL[f + 4] = AX[a * XW + 1];
  if (sp !== SP1) { RL[f + 3] = AX[a * XW + 1]; RB[b] = 1; RL[f] += RL[f + 1]; RL[f + 1] = 0; }
}

function rBox(r, solid) { const f = r * 8; shut(r); if (solid !== 0) { RB[r * 4] = 1; RL[f] += RL[f + 1]; RL[f + 1] = 0; } RL[f] += RL[f + 5]; }
function rEnd(r) { const f = r * 8; shut(r); const w = Math.ceil(RL[f] * 64) | 0; RL[f] = RL[f + 1] = 0; RB[r * 4] = 0; return w; }

export function runWants(n, l, from, stop, own) {
  fresh();
  const a0 = ap; let lo = 0, hi = 0;
  fitW = INF;
  read(n, l, from, stop, own, 0);
  const N = ap;
  
  for (let a = a0; a < N; a++) if ((AI[a * AW] & KIND) === ATOM) { const c = AI[a * AW + 1], cl = layOf(c), m = marg(cl, 1, -1) + marg(cl, 3, -1); intrinsic(c, 0); AX[a * XW] = (I_[1] + m) / 64; AX[a * XW + 1] = (I_[0] + m) / 64; }
  RL.fill(0); RB.fill(0);
  for (let a = a0; a < N; a++) {
    const what = AI[a * AW], kind = what & KIND, c = AI[a * AW + 1];
    if ((what & BRK) !== 0) lo = max(lo, rEnd(1));
    if (kind === FEED) { hi = max(hi, rEnd(0)); lo = max(lo, rEnd(1)); }
    else if (kind === TEXT) { rText(0, a); if ((what & WIDEST) !== 0 && (what & (SP1 | SP2)) === 0) { RL[13] = AX[a * XW + 2]; rBox(1, 1); } else rText(1, a); }
    else if (kind === ATOM) { RL[5] = AX[a * XW]; RL[13] = AX[a * XW + 1]; rBox(0, 1); rBox(1, 1); }
    else if (kind === OPEN || kind === CLOSE) { RL[5] = RL[13] = outer(c, kind === OPEN ? 3 : 1, -1); rBox(0, 0); rBox(1, 0); }
  }
  lo = max(lo, rEnd(1)); hi = max(hi, rEnd(0));
  ap = a0; I_[0] = lo; I_[1] = hi;
}




function piece(fp, a, x1, x2, base) {
  const c = AI[a * AW + 1], l = layOf(c), k = inkOf(c), f = a * XW;
  strut(l);
  const top = base - SM0 - pad(l, 0, CWK) - bord(k, 0), bottom = base + SM1 + pad(l, 2, CWK) + bord(k, 2);
  far(fp, x2, bottom);
  if (x1 < AX[f + 2]) AX[f + 2] = x1; if (top < AX[f + 3]) AX[f + 3] = top; if (x2 > AX[f + 4]) AX[f + 4] = x2; if (bottom > AX[f + 5]) AX[f + 5] = bottom;
}

let CWK = 0;
const GA = new Float64Array(2);
function adds(n, cp, l) {
  const bo = n * BW, ro = n * RW + ROOM, cnt = BU[bo + WORDS_N]; let at = BU[bo + WORDS_AT];
  if (cnt === RU[ro]) { const to = runs(cnt === 0 ? 4 : cnt * 2); if (cnt !== 0) { GU.copyWithin(to * GW, at * GW, (at + cnt) * GW); frees(at, cnt, cnt); } at = to; BU[bo + WORDS_AT] = at; RU[ro] = RUN; marks(n, LISTED); }
  const g = (at + cnt) * GW; GF[g + GX] = GA[0]; GF[g + GY] = GA[1]; GU[g + GL] = letter(cut(LU[l + LAY_FACE], LF[l + FONTSIZE], cells.far?.(n)), cp); GU[g + GB] = cellOf(GU[g + GL]);
  BU[bo + WORDS_N] = cnt + 1; writes(n);
}






let RB_ = new Int32Array(32), RX = new Float64Array(160), rn = 0;
function rules(c, x0, x1, base, g0, g1) {
  const cl = layOf(c), dec = IU[inkOf(c) + LINED], px = LF[cl + FONTSIZE], rise = metrics(LU[cl + LAY_FACE])[0] * px, thick = max(1, px / 10);
  const high = max(1, Math.floor(thick));
  if ((dec & 1) !== 0) stretches(c, x0, x1, base, max(1, Math.ceil(thick / 2)), high, 0, g0, g1);
  if ((dec & 2) !== 0) stretches(c, x0, x1, base, -Math.round(rise) - high, high, 1, g0, g1);
  if ((dec & 4) !== 0) ruled(c, x0, Math.floor(base - Math.round(rise) + (2 * rise) / 3 - thick / 2 + 0.5), (RULE | THROUGH | (min(0x3ffff, Math.round((x1 - x0) * 16)) << 12) | min(0xfff, high * 16)) >>> 0, 1);
}




const INKX = store(2 * 256), CROSS = store(4 * 256); let inkRound = -1;
function crossed(id, over, top, high) {
  if (faces.round !== inkRound) { INKX.u.fill(0); CROSS.n = 1; inkRound = faces.round; }
  room(INKX, (id + 1) * 2);
  let at = INKX.u[id * 2 + over];
  if (at === 0) {
    const lo = id * LETTER_WORDS, n = crossing(LETTER.u[lo + L_FACE], LETTER.f[lo + L_PX], LETTER.u[lo + L_CP], top + 0.5, top + high - 0.5);
    if (n < 0) return 0;
    at = INKX.u[id * 2 + over] = CROSS.n; $z(CROSS.n += $adds(1 + 2 * n)); room(CROSS, CROSS.n);
    CROSS.u[at] = n; for (let k = 0; k < 2 * n; k++) CROSS.f[at + 1 + k] = SPANS[k];
  }
  return at;
}


function stretches(c, x0, x1, base, down, high, over, g0, g1) {
  const y = base + down; let from = x0;
  for (let i = g0; i !== g1; i += g1 > g0 ? 1 : -1) {
    const r = (lettersOf(c) + i) * GW, id = GU[r + GL]; if (GU[r + GB] === 0 || id === 0) continue;
    const at = crossed(id, over, down, high), pen = GF[r + GX];
    for (let k = 0; k < CROSS.u[at]; k++) {
      
      const a = Math.floor(pen + CROSS.f[at + 1 + 2 * k] - high), b = Math.ceil(pen + CROSS.f[at + 2 + 2 * k] + high);
      if (b <= from) continue;
      if (a >= x1) break;
      
      if (a - from >= 0.5) ruled(c, from, y, (RULE | (min(0x3ffff, Math.round((a - from) * 16)) << 12) | min(0xfff, high * 16)) >>> 0, 0);
      from = b;
    }
  }
  if (x1 - from >= 0.5) ruled(c, from, y, (RULE | (min(0x3ffff, Math.round((x1 - from) * 16)) << 12) | min(0xfff, high * 16)) >>> 0, 0);
}

function ruled(c, x, y, cell, through) {
  const bo = c * BW, o = c * RW; let at = BU[bo + WORDS_AT], cnt = BU[bo + WORDS_N], to = cnt;
  if (through === 0) {
    const used = RU[o + WU], head = RU[o + WH];
    to = softOf(c) + used;
    if (to >= head) {
      
      const add = max(1, head);
      if (cnt + add > RU[o + ROOM]) { const held = RU[o + ROOM], run = runs(cnt + add); GU.copyWithin(run * GW, at * GW, (at + cnt) * GW); frees(at, held, cnt); at = run; BU[bo + WORDS_AT] = at; RU[o + ROOM] = RUN; marks(c, LISTED); }
      GU.copyWithin((at + head + add) * GW, (at + head) * GW, (at + cnt) * GW);
      for (let i = head; i < head + add; i++) GU[(at + i) * GW + GB] = 0;
      RU[o + WH] = head + add; cnt += add; BU[bo + WORDS_N] = cnt;

    }
    RU[o + WU] = used + 1;
  } else {
    if (cnt === RU[o + ROOM]) { const run = runs(cnt + 1); GU.copyWithin(run * GW, at * GW, (at + cnt) * GW); frees(at, cnt, cnt); at = run; BU[bo + WORDS_AT] = at; RU[o + ROOM] = RUN; marks(c, LISTED); }
    BU[bo + WORDS_N] = cnt + 1;
  }
  const g = (at + to) * GW; GF[g + GX] = x; GF[g + GY] = y; GU[g + GL] = 0; GU[g + GB] = cell;
  writes(c);
}

const sided = (l) => { const ta = LU[l + TALIGN]; return ta < 2 ? ta ^ LU[l + DIR] : ta; };

const nth = (odd, a, z, m) => (odd !== 0 ? z - 1 - m : a + m);

export function lines(n, l, k, from, stop, own, cw, ch, x0, y0, fp) {
  fresh();
  const a0 = ap, no = n * RW, rtl = LU[l + DIR], ta = sided(l), cwpx = cw / 64;
  laidN++;
  strut(l);
  const rA = SA, rD = SD, rM1 = SM1;
  pen0 = x0 / 64; fitW = cw; right = rtl !== 0;
  read(n, l, from, stop, own, 1);
  const turns = right && bidi.is !== null, unturned = right && !turns;
  if (turns) { BOTH = bidi.is; ap = a0; pen0 = x0 / 64; read(n, l, from, stop, own, 1); BOTH = null; bidi.is.levels(AI, a0, ap, rtl); } else if (right) bidi.asks(n);
  const N = ap;
  for (let a = a0; a < N; a++) {
    const kind = AI[a * AW] & KIND, c = AI[a * AW + 1], f = a * XW;
    if (kind === ATOM) {
      const cl = layOf(c);
      if (reads(c)) RU[no + KNOWS] |= KP;
      A[0] = cw; A[1] = ch; A[2] = -1; A[3] = -1; lay(c, SHRINK | APART);
      
      const m0 = marg(cl, 0, cw), m2 = marg(cl, 2, cw), stand = kindOf(LU[cl + DISPLAY]) !== 0 ? O[2] : clips(inkOf(c)) ? -1 : O[3], tall = m0 + O[1] + m2;
      AX[f] = (O[0] + marg(cl, 1, cw) + marg(cl, 3, cw)) / 64; AX[f + 1] = stand < 0 ? tall : m0 + stand; AX[f + 2] = tall;
    } else if (kind === OPEN) {
      AX[f] = outer(c, 3, cw); AX[f + 2] = AX[f + 3] = Infinity; AX[f + 4] = AX[f + 5] = -Infinity;
    } else if (kind === CLOSE) AX[f] = outer(c, 1, cw);
  }
  CWK = cw;
  
  let dots = 0;
  if (LU[l + TOVER] === 1 && clips(k)) { advance(LU[l + LAY_FACE], 0x2026); dots = ANS[0] * LF[l + FONTSIZE]; }
  let y = y0, i = a0, off = 0, some = false, on = 0;
  rn = 0;
  while (i < N) {
    
    
    
    let x = 0, pend = 0, real = false, has = false, j = i, bj = -1, bx = 0, bl = -1, cut = 0, last = -1, lw = 0, g = -1, gb = 0, gn = 0, gs = 0, gw = 0, ge = 0, gt = 0;
    for (; j < N; j++) {
      const what = AI[j * AW], kind = what & KIND, f = j * XW;
      if ((what & BRK) !== 0 && real) { if (Math.round((x + gw) * 64) > cw + 1) break; bj = j; bx = x + gw; bl = last; }
      if (kind === FEED) break;
      if (kind === OUT) continue;
      let w;
      if (kind === TEXT) {
        const sp = what & (SP1 | SP2), c = AI[j * AW + 1], o0 = AI[j * AW + 2] + (j === i ? off : 0);
        if (sp === SP1 && !real) continue;
        if (g < 0 || gb !== c || gn !== o0) {
          if (g >= 0) { x += gw; if (gt > ge) pend = gt - gs - gw; }
          g = j; gb = c; gw = 0; gs = ge = gt = j === i && off !== 0 ? GF[(lettersOf(c) + o0) * GW + GX] : AX[f];
          if (sp === 0) { x += pend; pend = 0; }
        }
        gn = AI[j * AW + 2] + AI[j * AW + 3];
        if (sp !== 0) { gt = AX[f + 1]; if (sp === SP2) real = has = true; continue; }
        w = AX[f + 1] - gs;
      } else {
        if (g >= 0) { x += gw; if (gt > ge) pend = gt - gs - gw; g = -1; gw = 0; }
        if (kind === ATOM) { x += pend; pend = 0; }
        w = AX[f];
      }
      if (Math.round((x + w) * 64) > cw + 1) {
        if (bj >= 0) { j = bj; lw = bx; last = bl; break; }
        if (kind === TEXT && (what & ANY) !== 0) {
          const from0 = j === i ? off : 0, many = AI[j * AW + 3] - from0, c = AI[j * AW + 1], o0 = AI[j * AW + 2] + from0, r0 = (lettersOf(c) + o0) * GW + GX;
          if (many > 1) {
            
            let lo = real ? 0 : 1, hi = many - 1;
            while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (Math.round((x + GF[r0 + mid * GW] - gs) * 64) <= cw + 1) lo = mid; else hi = mid - 1; }
            if (lo !== 0) { cut = from0 + lo; lw = x + GF[r0 + lo * GW] - gs; last = j; real = has = true; }
            if (real) break;
          }
        }
      }
      if (kind === TEXT) { ge = gt = AX[f + 1]; gw = w; real = has = true; last = j; lw = x + w; }
      else { x += w; if (kind === ATOM) { real = true; last = j; } if (kind === ATOM || w !== 0) { has = true; lw = x; } }
    }
    
    const feed = cut === 0 && j < N && (AI[j * AW] & KIND) === FEED;
    let next = feed ? j + 1 : j;
    if (feed) while (next < N && (AI[next * AW] & KIND) === CLOSE) next++;
    const end = cut !== 0 ? j + 1 : feed ? next : j;
    if (!has && !feed) {
      
      for (let q = i; q < end; q++) {
        const kind = AI[q * AW] & KIND, c = AI[q * AW + 1];
        if (kind === OUT) stays(n, c, x0 + rtl * cw, y); else if (kind === OPEN) OP[on++] = q; else if (kind === CLOSE) on--;
        else if (kind === TEXT) { const r = (lettersOf(c) + AI[q * AW + 2]) * GW; GF[r + GX] = x0 / 64; GF[r + GY] = (y + rA) / 64; GU[r + GB] = 0; }
      }
      i = next; off = 0;
      continue;
    }
    
    let up = rA, dn = rD, sb = 0, h0 = end;
    for (let q = 0; q < on; q++) { strut(layOf(AI[OP[q] * AW + 1])); if (SA > up) up = SA; if (SD > dn) dn = SD; }
    for (let q = i; q < end; q++) {
      const what = AI[q * AW], kind = what & KIND, c = AI[q * AW + 1];
      if (h0 === end && (kind === ATOM || (kind === TEXT && (what & SP1) === 0))) h0 = q;
      if (kind === ATOM) { const over = AX[q * XW + 1], under = AX[q * XW + 2] - over; if (over > up) up = over; if (under > dn) dn = under; }
      else if (kind === OPEN || (kind === TEXT && (what & (SP1 | SP2)) === 0)) { if (c !== n && c !== sb) { strut(layOf(c)); sb = c; if (SA > up) up = SA; if (SD > dn) dn = SD; } }
    }
    const base = y + up, free = cwpx - lw, start = x0 / 64 + (free < 0 ? rtl * free : ta === 4 ? free / 2 : ta === 3 || ta === 1 ? free : 0);
    
    
    
    let cx = start, tr = 0, gx = 0, g0 = 0, g1 = 0, gend = 0, gl = 0, over = dots !== 0 && Math.round(lw * 64) > cw + 1, edge = unturned ? -Infinity : over && rtl === 0 ? (x0 + cw) / 64 - dots : Infinity, low = over && rtl !== 0 ? x0 / 64 + dots : -Infinity;
    if (rtl !== 0) for (let q = last + 1; q < end; q++) if ((AI[q * AW] & (KIND | SP2)) === SP2) tr -= AX[q * XW + 1] - AX[q * XW];
    g = -1;
    for (let q = 0; q < on; q++) AX[OP[q] * XW + 1] = cx;
    
    if (turns) bidi.is.order(AI, i, end, last, rtl);
    for (let v = i; v <= end; v++) {
      const q = turns && v < end ? bidi.is.line.at[v - i] : v, what = q < end ? AI[q * AW] : -1, kind = what < 0 ? -1 : what & KIND, c = q < end ? AI[q * AW + 1] : 0, f = q * XW;
      if (kind === TEXT) {
        const sp = what & (SP1 | SP2), o0 = AI[q * AW + 2] + (q === i ? off : 0), odd = (what >> LEVEL) & 1;
        
        if ((sp === SP1 && q < h0) || (sp !== 0 && q > last)) {
          if (g >= 0) v--;
          else { const r = (lettersOf(c) + AI[q * AW + 2]) * GW, w = sp === SP2 ? AX[f + 1] - AX[f] : 0; GF[r + GX] = cx + tr; GF[r + GY] = base / 64; GU[r + GB] = 0; tr += w; if (rtl !== 0 && w !== 0 && turns) turned(c, r / GW, r / GW + 1, 0); continue; }
        }
        else if (g >= 0 && (gb !== c || g1 !== o0 || (odd | gl) !== 0)) v--;
        else {
          if (g < 0) { g = q; gb = c; g0 = o0; gx = cx; gl = odd; }
          if (cut !== 0 && q === j) { g1 = AI[q * AW + 2] + cut; gend = GF[(lettersOf(c) + g1) * GW + GX]; } else { g1 = AI[q * AW + 2] + AI[q * AW + 3]; gend = AX[f + 1]; }
          
          if (turns && q < last && AI[(q + 1) * AW + 1] === c && AI[(q + 1) * AW + 2] === g1 && (AI[(q + 1) * AW] & KIND) === TEXT) gend = AX[f + XW];
          continue;
        }
      }
      if (g >= 0) {
        const at = lettersOf(gb), from0 = GF[(at + g0) * GW + GX], w = gend - from0, dx = gx - from0, by = base / 64, many = g1 - g0;
        if (gl !== 0) turned(gb, at + g0, at + g1, gend);
        
        let shown = many, hid = 0;
        if (low !== -Infinity) {
          while (hid < many && GF[(at + nth(gl, g0, g1, hid)) * GW + GX] + dx < low) hid++;
          if (hid < many) { GA[0] = GF[(at + nth(gl, g0, g1, hid)) * GW + GX] + dx - dots; GA[1] = base / 64; adds(n, 0x2026, l); low = -Infinity; }
        }
        if (edge === -Infinity) shown = 0;
        else if (Math.round((gx + w) * 64) > edge * 64 + 1) {
          const runs = (ties(textOf(cpOf((at + nth(gl, g0, g1, 0)) * GW)).codePointAt(0)) & RUNS) !== 0;
          let lo = gx > start || runs ? 0 : 1, hi = many;
          while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (Math.round((gx + (mid === many ? gend : GF[(at + nth(gl, g0, g1, mid)) * GW + GX]) - from0) * 64) <= edge * 64 + 1) lo = mid; else hi = mid - 1; }
          shown = lo;
          const first = (at + nth(gl, g0, g1, lo)) * GW; GA[0] = gx + (lo === many ? gend : GF[first + GX]) - from0; GA[1] = base / 64;
          if (lo < many && keeps(gb, first, edge - GA[0], lo === 0 && gx <= start, gl !== 0)) { shown++; GA[0] += ANS[0]; }
          adds(n, 0x2026, l);
          edge = -Infinity;
        }
        const now = lettersOf(gb);
        
        if (dx !== 0) for (let r = (now + g0) * GW; r < (now + g1) * GW; r += GW) { GF[r + GX] += dx; GF[r + GY] = by; }
        else for (let r = (now + g0) * GW + GY; r < (now + g1) * GW; r += GW) GF[r] = by;
        for (let m = hid === 0 ? shown : 0; m < many; m++) if (m < hid || m >= shown) GU[(now + nth(gl, g0, g1, m)) * GW + GB] = 0;
        if (gb !== n) strut(layOf(gb));
        
        if (shown > hid && IU[inkOf(gb) + LINED] !== 0) {
          if (rn * 5 + 5 > RX.length) { RB_ = longer(RB_, RB_.length * 2); RX = longer(RX, RX.length * 2); }
          RB_[rn] = gb; RX[rn * 5] = hid === 0 ? gx : GF[(now + nth(gl, g0, g1, hid)) * GW + GX]; RX[rn * 5 + 1] = shown === many ? gx + w : GF[(now + nth(gl, g0, g1, shown)) * GW + GX]; RX[rn * 5 + 2] = by; RX[rn * 5 + 3] = nth(gl, g0, g1, hid); RX[rn * 5 + 4] = nth(gl, g0, g1, shown); rn++;
        }
        cx = gx + w; far(fp, Math.round(cx * 64) | 0, base + (gb === n ? rM1 : SM1));
        g = -1;
      }
      if (kind === TEXT) continue;
      if (kind === OPEN) { OP[on++] = q; AX[f + 1] = cx + marg(layOf(c), 3, cw) / 64; cx += AX[f]; }
      else if (kind === CLOSE) { cx += AX[f]; const o = AI[q * AW + 2]; let s = --on; while (OP[s] !== o) s--; OP.copyWithin(s, s + 1, on + 1); piece(fp, o, Math.round(AX[o * XW + 1] * 64) | 0, (Math.round(cx * 64) | 0) - marg(layOf(c), 1, cw), base); }
      else if (kind === ATOM) { const cl = layOf(c); place(fp, c, (Math.round(cx * 64) | 0) + marg(cl, 3, cw), base - AX[f + 1] + marg(cl, 0, cw), cw, ch, 1); cx += AX[f]; }
      else if (kind === OUT) { const il = LU[layOf(c) + DISPLAY]; const inline = il === 2 || il === 3 || il === 5 || il === 7; stays(n, c, inline ? Math.round(cx * 64) | 0 : x0 + rtl * cw, inline || q < h0 ? y : y + up + dn); }
    }
    const cxi = Math.round(cx * 64) | 0;
    for (let q = 0; q < on; q++) piece(fp, OP[q], Math.round(AX[OP[q] * XW + 1] * 64) | 0, cxi, base);
    y += up + dn; some = true;
    if (RI[no + FB] < 0) RI[no + FB] = base;
    RI[no + LB] = base;
    far(fp, cxi, y);
    if (cxi > ST[fp + 2]) ST[fp + 2] = cxi; if (y > ST[fp + 3]) ST[fp + 3] = y;
    i = next; off = cut;
  }
  for (let p = 0; p < rn; p++) rules(RB_[p], RX[p * 5], RX[p * 5 + 1], RX[p * 5 + 2], RX[p * 5 + 3], RX[p * 5 + 4]);
  rn = 0;
  
  settle(n, a0, N, x0, y);
  ap = a0;
  return some ? y - y0 : -1;
}


function turned(b, r0, r1, end) {
  const l = layOf(b), ct = cut(LU[l + LAY_FACE], LF[l + FONTSIZE], cells.far?.(b)), sum = GF[r0 * GW + GX] + end;
  for (let r = r0; r < r1; r++) {
    const g = r * GW, cp = cpOf(g), to = bidi.is.turns(cp);
    GF[g + GX] = sum - (r + 1 < r1 ? GF[g + GW + GX] : end);
    if (to !== cp) { GU[g + GL] = letter(ct, to); if (GU[g + GB] !== 0) GU[g + GB] = cellOf(GU[g + GL]); }
  }
}


function keeps(b, g, left, one, odd) {
  const cp = cpOf(g); if ((ties(textOf(cp).codePointAt(0)) & RUNS) === 0) return false;
  const l = layOf(b), face = LU[l + LAY_FACE], px = LF[l + FONTSIZE], t = textOf(cp), N = t.length, w = insides(face, cp); let at = 0;
  for (let k = 1; k < N; k++) { const q = odd ? k : N - k; if (!parted(t, q)) continue; const is = (odd ? w[N] - w[q] : w[q]) * px <= left; if (is || one) at = q; if (is) break; }
  if (at === 0) { ANS[0] = w[N] * px; return one; }
  const s = odd ? "\u200d" + t.slice(at) : t.slice(0, at) + "\u200d", to = joins(s, 0, s.length);
  GU[g + GL] = letter(cut(face, px, cells.far?.(b)), to); GU[g + GB] = cellOf(GU[g + GL]); advance(face, to); ANS[0] *= px; return true;
}

const CS = new Int32Array(512);
function settle(n, a0, N, x0, y) {
  let deep = 0;
  for (let a = a0; a < N; a++) {
    const kind = AI[a * AW] & KIND, c = AI[a * AW + 1], f = a * XW;
    if (kind === TEXT || kind === FEED || deep === 0 && kind !== OPEN) continue;
    const px = deep === 0 ? 0 : CS[deep * 2 - 2], py = deep === 0 ? 0 : CS[deep * 2 - 1];
    if (kind === CLOSE) { deep--; continue; }
    if (kind === ATOM) { if (px !== 0 || py !== 0) { const o = c * BW; shifted(c, -px, -py); moves(c); BF[o + X] -= px / 64; BF[o + Y] -= py / 64; } continue; }
    if (kind === OUT) { RI[c * RW + T0] -= px; RI[c * RW + T1] -= py; continue; }
    
    let x1 = AX[f + 2], y1 = AX[f + 3], x2 = AX[f + 4], y2 = AX[f + 5];
    if (x1 === Infinity) { x1 = x2 = x0; y1 = y2 = y; }
    const o = c * BW, xf = (x1 - px) / 64, yf = (y1 - py) / 64, wf = (x2 - x1) / 64, hf = (y2 - y1) / 64;
    strung(c);
    if (BF[o + X] !== xf || BF[o + Y] !== yf || BF[o + W] !== wf || BF[o + H] !== hf) { shifted(c, Math.round(xf * 64) - Math.round(BF[o + X] * 64), Math.round(yf * 64) - Math.round(BF[o + Y] * 64)); moves(c); BF[o + X] = xf; BF[o + Y] = yf; BF[o + W] = wf; BF[o + H] = hf; }
    const at = BU[o + WORDS_AT], cnt = BU[o + WORDS_N], dx = x1 / 64, dy = y1 / 64;
    for (let r = at; r < at + cnt; r++) { GF[r * GW + GX] -= dx; GF[r * GW + GY] -= dy; }
    
    { const r = c * RW; RI[r + ASKW] = RI[r + PW] = NEVER; RI[r + MINW] = RI[r + MAXW] = -1; RI[r + SCW] = RI[r + SCH] = 0; RU[r + KNOWS] &= S_ALL; }
    CS[deep * 2] = x1; CS[deep * 2 + 1] = y1; deep++;
  }
}


const rim = (b, side, base = RI[b * RW + ASKW]) => bord(inkOf(b), side) + pad(layOf(b), side, base), outer = (b, side, base) => (marg(layOf(b), side, base) + rim(b, side, base)) / 64;



function tables(b) {
  const t = SAID[b], N = t.length; if (tabBox === b && tabSaid === t && tabLaid === laidN) return;
  if (T_ORD.length <= N) { const m = 2 * N + 2; T_ORD = new Int32Array(m); T_IN = new Int32Array(m); T_FEEDS = new Int32Array(m); T_AT = new Int32Array(m); T_MORE = new Int32Array(m); }
  const a0 = ap; let n = b, c = 0; seekBox = b;
  
  for (let u = BU[n * BW + UP]; u !== 0 && lined(n, u); u = BU[n * BW + UP]) { c = n; n = u; }
  
  fitW = max(0, wide(n) - rim(n, 3) - rim(n, 1));
  if (c === 0) read(b, layOf(b), 0, 0, 1, 0);
  else {
    let k = RI[n * RW + FIRST], own = hasWords(n) ? 1 : 0;
    while (own !== 0 || k !== 0) {
      const kl = k === 0 ? 0 : layOf(k), d = k === 0 ? 0 : LU[kl + DISPLAY];
      if (own === 0 && !(d !== 0 && inl(d) && !isOut(kl))) { k = RI[k * RW + NEXT]; continue; }
      const stop = runEnd(k, true); let holds = false;
      for (let q = k; q !== stop; q = RI[q * RW + NEXT]) if (q === c) holds = true;
      if (holds) { read(n, layOf(n), k, stop, own, 0); break; }
      own = 0; k = stop;
    }
  }
  ap = a0; seekBox = 0; tabBox = b; tabSaid = t; tabLaid = laidN;
}

const PEN = new Float64Array(2);
const back = (cp) => bidi.is !== null && bidi.is.turned(cp);

const unitsOf = (cp) => { if (cp < JOINED) return cp > 0xffff ? 2 : 1; const t = textOf(cp); return t.charCodeAt(0) === 0x200f && t.length > 1 ? t.length - 2 : t.length; };


const PAST = -1;
function pens(b, l, r, k) {
  const g = (lettersOf(b) + r) * GW, cp = cpOf(g);
  let w = 0;
  if (GU[g + GB] !== 0 || cp !== 32 || holdsSpaces(b, LU[l + WHITE])) { advance(LU[l + LAY_FACE], cp); w = ANS[0] * LF[l + FONTSIZE] + LF[l + LETTERSP] + (cp === 32 ? LF[l + WORDSP] : 0); }
  const far = k === 0 ? 0 : k === PAST ? w : insides(LU[l + LAY_FACE], cp)[k] * LF[l + FONTSIZE];
  PEN[0] = GF[g + GX] + (back(cp) ? w - far : far); PEN[1] = GF[g + GY];
}


export function linesOf(b, out) {
  fresh();
  const l = layOf(b), at = lettersOf(b), R = RU[b * RW + WN]; if (R === 0 || LU[l + DISPLAY] === 0) return 0;
  strut(l);
  const rise = SM0 / 64, high = (SM0 + SM1) / 64; let n = 0;
  for (let r = 0; r < R; ) {
    const y = GF[(at + r) * GW + GY]; let first = -1, last = -1, e = r;
    
    for (; e < R && GF[(at + e) * GW + GY] === y; e++) if (GU[(at + e) * GW + GB] !== 0) { const x = GF[(at + e) * GW + GX]; if (first < 0 || x < GF[(at + first) * GW + GX]) first = e; if (last < 0 || x >= GF[(at + last) * GW + GX]) last = e; }
    if (first >= 0 && n * 4 + 4 <= out.length) { pens(b, l, last, back(cpOf((at + last) * GW)) ? 0 : PAST); const x = GF[(at + first) * GW + GX]; out[n * 4] = x - BF[b * BW + SX]; out[n * 4 + 1] = y - rise - BF[b * BW + SY]; out[n * 4 + 2] = PEN[0] - x; out[n * 4 + 3] = high; n++; }
    r = e;
  }
  return n;
}

export function rowsOf(b) {
  fresh();
  const l = layOf(b); if (!wraps(l)) return 1;
  strut(l); const line = SA + SD;
  return line > 0 ? max(LU[l + WHITE] > 2 && wordOf(l, HEIGHT) !== 0 ? 2 : 1, Math.floor((BF[b * BW + H] * 64 - rim(b, 0) - rim(b, 2) + 32) / line)) : 1;
}




export function letterBox(b, i, out, wraps) { fresh(); const is = laidBox(b, i, out, wraps); out[0] -= BF[b * BW + SX]; out[1] -= BF[b * BW + SY]; return is; }

function laidBox(b, i, out, wraps) {
  const t = SAID[b], N = typeof t === "string" ? t.length : 0, l = layOf(b), at = lettersOf(b);
  if (LU[l + DISPLAY] === 0) return false;
  strut(l);
  const line = (SA + SD) / 64, up = SA, rise = SM0 / 64;
  out[2] = 0; out[3] = (SM0 + SM1) / 64;
  if (i < 0) i = 0; else if (i > N) i = N;
  
  if (i > 0 && i < N && (t.charCodeAt(i) & 0xfc00) === 0xdc00 && (t.charCodeAt(i - 1) & 0xfc00) === 0xd800) i--;
  if (N !== 0) tables(b);
  const r = N !== 0 ? T_ORD[i] : 0, into = N !== 0 ? T_IN[i] : 0, feeds = N !== 0 ? T_FEEDS[i] : 0, has = N !== 0 && r < tabN, g = (at + r) * GW;
  if (has && T_MORE[r] === feeds && !(wraps && r > 0 && feeds === 0 && GF[g - GW + GY] < GF[g + GY])) {
    pens(b, l, r, into); out[0] = PEN[0]; out[1] = PEN[1] - rise;
    if (T_AT[r] + into === i) {
      
      const cp = cpOf(g), whole = into === 0 && !(cp >= JOINED && (ties(textOf(cp).codePointAt(0)) & SPELLS) !== 0);
      if (whole && bidi.is === null && r + 1 < RU[b * RW + WN] && GF[g + GW + GY] === GF[g + GY]) out[2] = GF[g + GW + GX] - GF[g + GX];
      else { pens(b, l, r, whole || into + 1 >= unitsOf(cp) ? PAST : into + 1); out[2] = PEN[0] - out[0]; }
    }
    return true;
  }
  if (r > 0 && feeds === 0) { pens(b, l, r - 1, PAST); out[0] = PEN[0]; out[1] = PEN[1] - rise; return true; }
  const x0 = rim(b, 3), cw = max(0, wide(b) - x0 - rim(b, 1)), ta = sided(l);
  out[0] = (x0 + (ta === 4 ? cw / 2 : ta === 3 || ta === 1 ? cw : 0)) / 64;
  out[1] = (r > 0 ? GF[g - GW + GY] : (rim(b, 0) + up) / 64) + feeds * line - rise;
  return true;
}

export function follow(b, i, wide, out) {
  fresh();
  if (!laidBox(b, i, out, 0)) return false; const o = b * BW; strut(layOf(b)); const top = out[1] * 64 + SM0 - SA;
  out[0] = min(max(BF[o + SX], out[0] + wide - BF[o + W] + rim(b, 1) / 64), out[0] - rim(b, 3) / 64); out[1] = min(max(BF[o + SY], (top + SA + SD + rim(b, 2)) / 64 - BF[o + H]), (top - rim(b, 0)) / 64); return true;
}

export let wrapped = 0;

export function placeAt(b, x, y, said) {
  fresh();
  const n = said.length; if (x !== x) return n; const k = letterAt(b, x, y); if (said.includes("\n", k)) return Math.min(k, n);
  let last = 0; if (SAID[b]) { tables(b); last = Math.min(RU[b * RW + WN], tabN); } return last === 0 || k >= T_AT[last - 1] + unitsOf(cpOf((lettersOf(b) + last - 1) * GW)) ? n : Math.min(k, n);
}


export const letterAt = (b, x, y) => { fresh(); return laidAt(b, x + BF[b * BW + SX], y + BF[b * BW + SY]); };
function laidAt(b, x, y) {
  const t = SAID[b], N = typeof t === "string" ? t.length : 0, l = layOf(b);
  wrapped = 0;
  if (N === 0 || LU[l + DISPLAY] === 0) return 0;
  const at = lettersOf(b), ws = LU[l + WHITE], pre = ws >= 2, keep = holdsSpaces(b, ws);
  const face = LU[l + LAY_FACE], px = LF[l + FONTSIZE], ls = LF[l + LETTERSP], wsp = LF[l + WORDSP];
  strut(l);
  
  const flat = SA + SD <= 0, up = (flat ? SM0 : SA) / 64, dn = (flat ? SM1 : SD) / 64, line = up + dn, top0 = rim(b, 0) / 64;
  const R = RU[b * RW + WN];
  
  
  if (bidi.is !== null) {
    let near = -1, into = 0, by = Infinity, some = false;
    for (let r = 0; r < R; r++) {
      const g = (at + r) * GW, gy = GF[g + GY]; if (gy - up > y || gy + dn <= y) continue;
      const cp = cpOf(g), n = unitsOf(cp), word = cp >= JOINED && (ties(textOf(cp).codePointAt(0)) & SPELLS) !== 0, ends = r + 1 === R || GF[g + GW + GY] !== gy; if (back(cp)) some = true;
      for (let k = 0; k <= n; k++) {
        if (k === n ? !ends : k > 0 && !(word && parted(textOf(cp), k))) continue;
        pens(b, l, r, k === n ? PAST : k); const d = Math.abs(PEN[0] - x); if (d < by) { by = d; near = r; into = k; }
      }
    }
    if (some) { tables(b); if (into === unitsOf(cpOf((at + near) * GW)) && near + 1 < tabN && T_AT[near + 1] === T_AT[near] + into) wrapped = 1; return T_AT[near] + into; }
  }
  
  let p = -1, hi = R - 1;
  while (p < hi) {
    const mid = (p + hi + 1) >> 1, g = (at + mid) * GW, gy = GF[g + GY];
    let before = gy + dn <= y;
    if (!before && gy - up <= y) {
      
      const cp = cpOf(g); let w = 0;
      if (mid + 1 < R && GF[g + GW + GY] === gy) w = GF[g + GW + GX] - GF[g + GX];
      else if (GU[g + GB] !== 0 || cp !== 32 || keep) { advance(face, cp); w = ANS[0] * px + ls + (cp === 32 ? wsp : 0); }
      before = GF[g + GX] + w / 2 <= x;
    }
    if (before) p = mid; else hi = mid - 1;
  }
  const q = p + 1, yp = p < 0 ? 0 : GF[(at + p) * GW + GY], yq = q < R ? GF[(at + q) * GW + GY] : 0;
  tables(b);
  const from = p < 0 ? 0 : T_AT[p] + unitsOf(cpOf((at + p) * GW)), to = p + 1 < tabN ? T_AT[p + 1] : N;
  
  let feeds = 0;
  if (pre) for (let j = from; j < to; j++) if (t.charCodeAt(j) === 10) feeds++;
  if (p >= 0 && y < yp + dn) { if (q < R && feeds === 0 && yq > yp) wrapped = 1; return from; }
  if (q < R && yq - up <= y) return to;
  if (feeds === 0) return R === 0 ? 0 : line > 0 ? laidAt(b, x, (p < 0 ? yq : yp) - up) : p < 0 ? 0 : from;
  
  let want = p >= 0 ? Math.floor((y - (yp - up)) / line) : feeds - (q < R ? Math.ceil((yq - up - y) / line) : feeds - Math.floor((y - top0) / line));
  if (want > feeds) want = feeds;
  let place = from;
  for (let j = from; j < to && want > 0; j++) if (t.charCodeAt(j) === 10) { want--; place = j + 1; }
  return place;
}

;$run.rule=2;$module("boxes/lines.mjs",$m,{});
