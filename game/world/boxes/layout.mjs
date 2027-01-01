import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./layout.mjs";$run.rule=3;const $z=(v)=>{$run.add=0;return v};


import { P, LAY_WORDS as LW, INK_WORDS as IW, INK_BITS, BOX_WORDS as BW, X, Y, W, H, UP, BITS, WORDS_AT, WORDS_N, EXPR, MIN_CONTENT, MAX_CONTENT, BIT_TURNS, BIT_CLIPS_X, BIT_CLIPS_Y, TURNS, TURN_WORDS, longer } from "./form.mjs";
import { S, LAY, INKS, HELD, exprTo, lengthOf, late, store, grown } from "./styles.mjs";
import { enlists, BOX, ROW, ROW_WORDS as RW, FIRST, LAST, NEXT, PREV, SID, MARKS, ASKW, ASKH, ASKFW, ASKFH, ASKM, FB, LB, T0, T1, B0, B1, MINW, MAXW, SCW, SCH, PW, PH, PFW, PFH, PM, PRW, PRH, PRB, KNOWS, STANDS, SY, SP, SQ, SB, SR, SL, SH, HC, CR, WH, WN, WU, PB, PN, PA, PX, PR, PD, EF, EN, EM, E_FIX, E_WALK, E_CUT, S_HAS, S_OPEN, S_FB, S_KP, S_ALL, LAID, SHAPED, INKED, SIZED, SHOVED, MOVED, SLID, GONE, CAME, CUT, OUTS, LAYS, Q_FROM, Q_WANTS, Q_SLID, Q_WHOLE, Q_NEXT, Q_KNEW, NEVER, OWES, WAS, WAS_WORDS, SAID, OUTL, most, placed, moves, marks, writes, ties, waits, unties, under, parts, draw } from "./rows.mjs";
import { GLYPH, GLYPH_WORDS, GX, GY, GB } from "./letters.mjs";

export const kinds = { lines: null, runWants: null, flexWants: null, flexLays: null, flexAcross: null, gridWants: null, gridLays: null };

const max = Math.max, min = Math.min;
let BF = BOX.f, BU = BOX.u, RI = ROW.i, RU = ROW.u, LF = LAY.f, LU = LAY.u, IF = INKS.f, IU = INKS.u;
let styleS = S, layS = LAY, inkS = INKS, boxS = BOX, rowS = ROW;
function sync() {
  BF = BOX.f; BU = BOX.u; RI = ROW.i; RU = ROW.u; LF = LAY.f; LU = LAY.u; IF = INKS.f; IU = INKS.u;
  if (styleS !== S || layS !== LAY || inkS !== INKS || late.wrote !== wroteStyle) { NUM.fill(0); styleS = S; layS = LAY; inkS = INKS; late.wrote = wroteStyle; }
  if (boxS !== BOX || rowS !== ROW) { PF.fill(0); PL.n = 0; TODO.n = 0; boxS = BOX; rowS = ROW; }
  grown.layout = sync;
}
const fresh = () => { if (BF !== BOX.f || RI !== ROW.i || LF !== LAY.f || IF !== INKS.f || styleS !== S || late.wrote !== wroteStyle || grown.layout !== sync) sync(); };
grown.layout = sync;
const DISPLAY = P.display.w, POSITION = P.position.w, SIZING = P["box-sizing"].w, INSET = P.top.w, WIDTH = P.width.w, HEIGHT = P.height.w, MINWIDTH = P["min-width"].w, MINHEIGHT = P["min-height"].w, MAXWIDTH = P["max-width"].w, MAXHEIGHT = P["max-height"].w;
const TRANSLATE = P.translate.w, TRANSLATEY = P["translate-y"].w, TRANSFORM = P.transform.w, ORIGIN = P["transform-origin"].w, ORIGINY = P["transform-origin-y"].w, ROTATE = P.rotate.w, SCALE = P.scale.w, SCALEY = P["scale-y"].w;
const TOVER = P["text-overflow"].w, MARGIN = P["margin-top"].w, PADDING = P["padding-top"].w, BORDER = P["border-top-width"].w, RATIO = P["aspect-ratio"].w, ALIGNC = P["align-content"].w, DIR = P.direction.w, CLIPS = BIT_CLIPS_X | BIT_CLIPS_Y;



export const SHRINK = 1, LOOSE = 2, APART = 4, NOH = 8, PROBE = 16, DRY = 32;


export const THROUGH = 1, KP = 2, HASOUT = 8, ST_F = 16, PROBED = 64;



export const TWICE = 1 << 23;

export const G_PLAIN = 1 << 16;

export const AUTO_ = -0x40000000, INF = 0x3fffffff;


export const A = new Int32Array(4), O = new Int32Array(4), I_ = new Int32Array(2);


export const ST = new Int32Array(8 * 512);

export const stacks = (fp, at) => { ST[fp] = RI[at]; ST[fp + 1] = RI[at + 1]; ST[fp + 2] = RI[at + 2]; ST[fp + 3] = RI[at + 3]; }, unstacks = (at, fp) => { RI[at] = ST[fp]; RI[at + 1] = ST[fp + 1]; RI[at + 2] = ST[fp + 2]; RI[at + 3] = ST[fp + 3]; };
let sp = 0, forced = 0;

const HALT = {}; let may = 0, ON = 0, ONM = 0; export const drops = [];
const ends = () => may > 1 && draw.ends();
export const pause = () => { if (ends()) throw HALT; };



let goFrom = 0, going = false, parted_ = false, stopped = false;

let passed = false;
export const OLD = new Int32Array(8);

const OLDS = new Int32Array(8 * 512); let op = 0;

export let goSlid = 0;

export let goAll = 0;


let PF = new Int32Array(256); const PL = store(64);
const FDIR = P["flex-direction"].w, rowOf = (ul) => kindOf(LU[ul + DISPLAY]) === 1 && LU[ul + FDIR] < 2;
const Q_ALL = 1 << 18;

export const layOf = (b) => S.lay[ROW.i[b * RW + SID]] * LW, inkOf = (b) => S.ink[ROW.i[b * RW + SID]] * IW;

export const kindOf = (d) => (d === 4 || d === 5 ? 1 : d === 6 || d === 7 ? 2 : 0), inl = (d) => d === 2 || d === 3 || d === 5 || d === 7;
export const isOut = (l) => LU[l + POSITION] === 2 || LU[l + POSITION] === 3;

const FX = new Float64Array(1);
function fixed() { const v = FX[0]; return v >= INF ? INF : v <= -INF ? -INF : v | 0; }

export function len(l, w, base) {
  const px = LF[l + w];
  if (px === px) { const part = LF[l + w + 1]; FX[0] = part !== 0 && base > 0 ? px * 64 + part * base : px * 64; return fixed(); }
  const k = LU[l + w + 1];
  if (k < EXPR) return AUTO_;
  HELD[0] = base > 0 ? base / 64 : 0; exprTo(k - EXPR); FX[0] = HELD[1] * 64; return fixed();
}
export const wordOf = (l, w) => (LF[l + w] === LF[l + w] || LU[l + w + 1] >= EXPR ? 0 : LU[l + w + 1]);
export const parted = (l, w) => (LF[l + w] === LF[l + w] ? LF[l + w + 1] !== 0 : LU[l + w + 1] >= EXPR);

export function dim(l, w, base, e, bb) {
  const px = LF[l + w]; let v;
  if (px === px) { const part = LF[l + w + 1]; if (part !== 0) { if (base < 0) return -1; FX[0] = px * 64 + part * base; } else FX[0] = px * 64; }
  else { const k = LU[l + w + 1]; if (k < EXPR || base < 0) return -1; HELD[0] = base / 64; exprTo(k - EXPR); FX[0] = HELD[1] * 64; }
  v = fixed();
  return bb ? (v > e ? v : e) : (v > 0 ? v : 0) + e;
}
const bound = (l, w, base, e, bb, none) => { const v = dim(l, w, base, e, bb); return v < 0 ? none : v; };

export const pad = (l, i, base) => { if (LF !== LAY.f) sync(); const v = len(l, PADDING + i * 2, base); return v > 0 ? v : 0; };
export const bord = (k, i) => (IF[k + BORDER + i] * 64) | 0;
export const marg = (l, i, base) => { const v = len(l, MARGIN + i * 2, base); return v === AUTO_ ? 0 : v; };
export const autoM = (l, i) => wordOf(l, MARGIN + i * 2) !== 0;
export const inset = (l, i, base) => len(l, INSET + i * 2, base);
export const rimX = (l, k, base) => pad(l, 1, base) + pad(l, 3, base) + bord(k, 1) + bord(k, 3), rimY = (l, k, base) => pad(l, 0, base) + pad(l, 2, base) + bord(k, 0) + bord(k, 2);
export const clips = (k) => (IU[k + INK_BITS] & CLIPS) !== 0;


export const across2 = (a, l) => Math.abs(part2(a) - 2 * LU[l + DIR]);
export const part2 = (a) => (a === 2 ? 1 : a === 4 || a === 6 || a === 8 || a === 11 ? 2 : 0);






const NW = 20, N_BITS = 1, N_PAD = 2, N_BORD = 6, N_W = 10, N_H = 11, N_NW = 12, N_NH = 13, N_XW = 14, N_XH = 15, N_MARG = 16;
const B_BB = 1, B_CLIP = 2, B_TURNS = 4, B_RH = 8, B_ROOT = 16, B_INL = 32, B_OUT = 64, B_REL = 128, B_AUTO = 256, B_NONE = 4096;
let NUM = new Int32Array(NW * 256); const PLAIN = INF / 64;
function numbersTo(r, l, k, aw, ah) {
  const bb = LU[l + SIZING] === 0;
  
  for (let i = 0; i < 4; i++) {
    const p = l + PADDING + i * 2, m = l + MARGIN + i * 2, pv = LF[p], mv = LF[m];
    NUM[r + N_PAD + i] = pv === pv && LF[p + 1] === 0 && pv > -PLAIN && pv < PLAIN ? (pv > 0 ? (pv * 64) | 0 : 0) : pad(l, i, aw);
    NUM[r + N_BORD + i] = (IF[k + BORDER + i] * 64) | 0;
    NUM[r + N_MARG + i] = mv === mv && LF[m + 1] === 0 && mv > -PLAIN && mv < PLAIN ? (mv * 64) | 0 : marg(l, i, aw);
  }
  const ex = NUM[r + N_PAD + 1] + NUM[r + N_PAD + 3] + NUM[r + N_BORD + 1] + NUM[r + N_BORD + 3], ey = NUM[r + N_PAD] + NUM[r + N_PAD + 2] + NUM[r + N_BORD] + NUM[r + N_BORD + 2];
  NUM[r + N_W] = dim(l, WIDTH, aw, ex, bb); NUM[r + N_H] = dim(l, HEIGHT, ah, ey, bb);
  NUM[r + N_NW] = bound(l, MINWIDTH, aw, ex, bb, 0); NUM[r + N_XW] = bound(l, MAXWIDTH, aw, ex, bb, INF); NUM[r + N_NH] = bound(l, MINHEIGHT, ah, ey, bb, 0); NUM[r + N_XH] = bound(l, MAXHEIGHT, ah, ey, bb, INF);
}

export const kept = (sid) => { const r = (sid + 1) * NW; return r < NUM.length && NUM[r] !== 0 ? r : finds(sid); };
function finds(sid) {
  const r = (sid + 1) * NW;
  if (r + NW > NUM.length) NUM = longer(NUM, max(r + NW, NUM.length * 2));
  const l = S.lay[sid] * LW, k = S.ink[sid] * IW, d = LU[l + DISPLAY], pos = LU[l + POSITION], ink = IU[k + INK_BITS];
  let parts = false, bits = (LU[l + SIZING] === 0 ? B_BB : 0) | ((ink & CLIPS) !== 0 ? B_CLIP : 0) | ((ink & BIT_TURNS) !== 0 ? B_TURNS : 0) | (inl(d) ? B_INL : 0) | (pos === 2 || pos === 3 ? B_OUT : 0) | (pos === 1 ? B_REL : 0) | (d === 0 ? B_NONE : 0);
  if (parted(l, HEIGHT) || parted(l, MINHEIGHT) || parted(l, MAXHEIGHT) || (pos === 1 && (parted(l, INSET) || parted(l, INSET + 4)))) bits |= B_RH;
  if (d === 8 || d === 3 || (ink & CLIPS) !== 0 || part2(LU[l + ALIGNC]) !== 0) bits |= B_ROOT;
  for (let i = 0; i < 4; i++) { if (autoM(l, i)) bits |= B_AUTO << i; if (parted(l, PADDING + i * 2) || parted(l, MARGIN + i * 2)) parts = true; }
  if (parted(l, WIDTH) || parted(l, MINWIDTH) || parted(l, MAXWIDTH) || (bits & B_RH) !== 0) parts = true;
  numbersTo(r, l, k, -1, -1);
  NUM[r + N_BITS] = bits; NUM[r] = parts ? 2 : 1;
  return r;
}

const wroteStyle = (sid, w = -1) => {
  if (BF !== BOX.f || RI !== ROW.i || LF !== LAY.f || IF !== INKS.f || styleS !== S || grown.layout !== sync) sync();
  const r = (sid + 1) * NW; if (r >= NUM.length || !NUM[r]) return;
  const i = N_W + ((w - WIDTH) >> 1);
  if (i < N_W || i >= NW) { NUM[r] = 0; return; }
  const l = S.lay[sid] * LW;
  if (i >= N_MARG) NUM[r + i] = marg(l, i - N_MARG, -1);
  else {
    const k = S.ink[sid] * IW;
    NUM[r + i] = dim(l, w, -1, (i & 1) !== 0 ? rimY(l, k, -1) : rimX(l, k, -1), LU[l + SIZING] === 0);
  }
};
late.wrote = wroteStyle;
function numbers(r, sid, aw, ah) { if (NUM[r] === 1) return r; numbersTo(0, S.lay[sid] * LW, S.ink[sid] * IW, aw, ah); return 0; }
const margOf = (r, l, i, base) => (NUM[r] === 1 ? NUM[r + N_MARG + i] : marg(l, i, base));
export const reads = (b) => (NUM[kept(RI[b * RW + SID]) + N_BITS] & B_RH) !== 0;

export const firm = (b) => { const r = kept(RI[b * RW + SID]); return NUM[r] === 1 && (NUM[r + N_BITS] & B_REL) === 0; };
export const hasWords = (n) => { const t = SAID[n]; return typeof t === "string" && t.length > 0; };

function sizes(c, w, h) {
  const o = c * BW, wf = w / 64, hf = h / 64;
  if (BF[o + W] !== wf || BF[o + H] !== hf) { moves(c); BF[o + W] = wf; BF[o + H] = hf; }
}
export const wide = (c) => (BF[c * BW + W] * 64 + 0.5) | 0, high = (c) => (BF[c * BW + H] * 64 + 0.5) | 0;
export function far(fp, x, y) { if (x > ST[fp]) ST[fp] = x; if (y > ST[fp + 1]) ST[fp + 1] = y; }

export function place(fp, c, x, y, cbw, cbh, flow, w, h) {
  const o = c * RW, sid = RI[o + SID], r = kept(sid);
  RU[o + MARKS] &= ~(SLID | GONE | CAME);
  if (RI[o + PB] !== 0) flowed(c);
  if ((NUM[r + N_BITS] & B_REL) !== 0) {
    const l = S.lay[sid] * LW, il = inset(l, 3, cbw), it = inset(l, 0, cbh);
    if (il !== AUTO_) x += il; else { const ir = inset(l, 1, cbw); if (ir !== AUTO_) x -= ir; }
    if (it !== AUTO_) y += it; else { const ib = inset(l, 2, cbh); if (ib !== AUTO_) y -= ib; }
  }
  put(fp, c, r, x, y, x, y, cbw, flow, w === undefined ? -1 : w, h);
}



let putR = 0, putD = 0;
function put(fp, c, n, wx, wy, x, y, cbw, flow, hw, hh) {
  const bo = c * BW, o = c * RW, xf = wx / 64, yf = wy / 64, bits = NUM[n + N_BITS];
  if (BF[bo + X] !== xf || BF[bo + Y] !== yf) {
    if (RI[o + EF] !== 0) steadies(c, wx - Math.round(BF[bo + X] * 64), wy - Math.round(BF[bo + Y] * 64));
    moves(c); BF[bo + X] = xf; BF[bo + Y] = yf;
  }
  const w = hw < 0 ? (BF[bo + W] * 64 + 0.5) | 0 : hw | 0, h = hw < 0 ? (BF[bo + H] * 64 + 0.5) | 0 : hh | 0;
  
  let r = w > 0 && h > 0 ? x + w : x, b = w > 0 && h > 0 ? y + h : y;
  if ((bits & B_CLIP) === 0) { const sw = NUM[n + N_BORD + 3] + RI[o + SCW], sh = NUM[n + N_BORD] + RI[o + SCH]; if (sw > 0 && sh > 0) { if (x + sw > r) r = x + sw; if (y + sh > b) b = y + sh; } }
  
  if ((bits & B_TURNS) !== 0 && r > x && b > y) { turned(S.ink[RI[o + SID]] * IW, w, h, r - x, b - y); r = x + TB[0]; b = y + TB[1]; x += TB[2]; y += TB[3]; }
  if (r > x && b > y) { if (r > ST[fp]) ST[fp] = r; if (b > ST[fp + 1]) ST[fp + 1] = b; putR = r; putD = b; } else putR = putD = 0;
  if (flow !== 0) {
    let mr = NUM[n + N_MARG + 1], mb = NUM[n + N_MARG + 2];
    if (NUM[n] !== 1) { const l = S.lay[RI[o + SID]] * LW; mr = marg(l, 1, cbw); mb = marg(l, 2, cbw); }
    if (x + w + mr > ST[fp + 2]) ST[fp + 2] = x + w + mr; if (y + h + mb > ST[fp + 3]) ST[fp + 3] = y + h + mb;
  }
}

export function lies(c, cbw, cbh) {
  const bo = c * BW, sid = RI[c * RW + SID]; let x = Math.round(BF[bo + X] * 64), y = Math.round(BF[bo + Y] * 64);
  if ((NUM[kept(sid) + N_BITS] & B_REL) !== 0) {
    const l = S.lay[sid] * LW, il = inset(l, 3, cbw), it = inset(l, 0, cbh);
    if (il !== AUTO_) x -= il; else { const ir = inset(l, 1, cbw); if (ir !== AUTO_) x += ir; }
    if (it !== AUTO_) y -= it; else { const ib = inset(l, 2, cbh); if (ib !== AUTO_) y += ib; }
  }
  O[0] = x; O[1] = y;
}
export function slides(fp, c, dx, dy, cbw) {
  RU[c * RW + MARKS] &= ~(SLID | GONE | CAME);
  const bo = c * BW, x = Math.round(BF[bo + X] * 64) + dx, y = Math.round(BF[bo + Y] * 64) + dy;
  put(fp, c, kept(RI[c * RW + SID]), x, y, x, y, cbw, 1, -1, -1);
}



const TM = new Float64Array(6), TN = new Float64Array(6), TB = new Int32Array(4);
function times() {
  const a = TM[0] * TN[0] + TM[2] * TN[1], b = TM[1] * TN[0] + TM[3] * TN[1], c = TM[0] * TN[2] + TM[2] * TN[3], d = TM[1] * TN[2] + TM[3] * TN[3];
  TM[4] += TM[0] * TN[4] + TM[2] * TN[5]; TM[5] += TM[1] * TN[4] + TM[3] * TN[5]; TM[0] = a; TM[1] = b; TM[2] = c; TM[3] = d;
}
function moved(a, base, r, i) {
  let t = IF[a + 1] * base; if (IU[a] !== 0) { t += IF[a] * 64; if (t !== t) t = lengthOf(a, base / 64) * 64; }
  const f = Math.floor(t); TB[i] = r + (r + f < 0 ? Math.ceil(t) : f); TB[i + 2] = t;
}
function turned(k, w, h, rw, rh) {
  if ((IU[k + ROTATE] | IU[k + TRANSFORM]) === 0 && IU[k + SCALE] === 0x3f800000 && IU[k + SCALEY] === 0x3f800000) { moved(k + TRANSLATE, w, rw, 0); moved(k + TRANSLATEY, h, rh, 1); }
  else {
    const wide = w / 64, high = h / 64, ox = lengthOf(k + ORIGIN, wide) * 64, oy = lengthOf(k + ORIGINY, high) * 64, turn = IF[k + ROTATE], cos = Math.cos(turn), sin = Math.sin(turn);
    TM[0] = cos * IF[k + SCALE]; TM[1] = sin * IF[k + SCALE]; TM[2] = -sin * IF[k + SCALEY]; TM[3] = cos * IF[k + SCALEY]; TM[4] = ox + lengthOf(k + TRANSLATE, wide) * 64; TM[5] = oy + lengthOf(k + TRANSLATEY, high) * 64;
    for (let t = k + TRANSFORM; t < k + TRANSFORM + TURNS * TURN_WORDS; t += TURN_WORDS) {
      const which = IU[t]; if (which === 0 || which > 7) continue;
      TN[0] = TN[3] = 1; TN[1] = TN[2] = TN[4] = TN[5] = 0;
      if (which === 1) { TN[4] = IF[t + 1] * 64 + IF[t + 2] * w; TN[5] = IF[t + 3] * 64 + IF[t + 4] * h; }
      else if (which === 2) { TN[0] = TN[3] = Math.cos(IF[t + 1]); TN[2] = -(TN[1] = Math.sin(IF[t + 1])); }
      else if (which === 3) { TN[0] = IF[t + 1]; TN[3] = IF[t + 2]; }
      else if (which === 4) { TN[1] = Math.tan(IF[t + 2]); TN[2] = Math.tan(IF[t + 1]); }
      else if (which === 5) { TN[0] = IF[t + 1]; TN[1] = IF[t + 2]; TN[2] = IF[t + 3]; TN[3] = IF[t + 4]; }
      
      else TN[which === 7 ? 0 : 3] = Math.cos(IF[t + 1]);
      times();
    }
    TM[4] -= TM[0] * ox + TM[2] * oy; TM[5] -= TM[1] * ox + TM[3] * oy;
    const x1 = TM[4], y1 = TM[5], x2 = TM[0] * rw + TM[4], y2 = TM[1] * rw + TM[5], x3 = TM[2] * rh + TM[4], y3 = TM[3] * rh + TM[5], x4 = x2 + x3 - x1, y4 = y2 + y3 - y1;
    TB[0] = max(x1, x2, x3, x4); TB[1] = max(y1, y2, y3, y4); TB[2] = min(x1, x2, x3, x4); TB[3] = min(y1, y2, y3, y4);
  }
}

export function stays(n, c, x, y) {
  const o = c * RW;
  meets(c);
  
  if (RI[o + T0] !== x || RI[o + T1] !== y || RI[o + ASKW] === NEVER || (RU[o + MARKS] & LAYS) !== 0 || (RU[o + KNOWS] & (ST_F | 0xf00)) !== 0 || BU[c * BW + UP] !== n) owes(c);
  RI[o + T0] = x; RI[o + T1] = y; RU[o + KNOWS] &= ~(ST_F | 0xf00); RU[o + MARKS] &= ~(SLID | GONE | CAME); RU[n * RW + KNOWS] |= HASOUT;
}
export function unsaid(n) {
  const o = n * BW, cnt = BU[o + WORDS_N]; if (cnt === 0) return;
  const at = BU[o + WORDS_AT];
  for (let i = 0; i < cnt; i++) GLYPH.u[(at + i) * GLYPH_WORDS + GB] = 0;
  BU[o + WORDS_N] = 0; RU[n * RW + WH] = RU[n * RW + WN] = RU[n * RW + WU] = 0; writes(n); marks(n, INKED);
}
export function hide(c) {
  const o = c * BW, r = c * RW;
  
  if (RI[r + PB] !== 0) { leaves(c); unties(c); }
  if (RI[r + EF] !== 0 && (RU[r + EM] & E_CUT) === 0) parts(c);
  if (BU[o + W] !== 0 || BU[o + H] !== 0 || BU[o + X] !== 0 || BU[o + Y] !== 0) { moves(c); BU[o + X] = BU[o + Y] = BU[o + W] = BU[o + H] = 0; }
  unsaid(c);
  
  RU[r + MARKS] &= ~LAYS; RI[r + ASKW] = RI[r + PW] = NEVER; RI[r + MINW] = RI[r + MAXW] = -1; RI[r + SCW] = RI[r + SCH] = 0; RU[r + KNOWS] &= S_ALL;
}

export function content(b) {
  
  const o = b * RW, marked = (RU[o + MARKS] & (LAID | SHAPED | CUT)) !== 0;
  if (RI[o + MINW] >= 0 && (!marked || (RU[o + MARKS] & Q_KNEW) !== 0)) return;
  pause(); if (marked) { RU[o + MARKS] |= Q_KNEW; RI[o + MINW] = -1; }
  const sid = RI[o + SID], l = S.lay[sid] * LW, k = S.ink[sid] * IW, kd = kindOf(LU[l + DISPLAY]);
  if (kd === 1) kinds.flexWants(b, l); else if (kd === 2) kinds.gridWants(b, l); else flowWants(b, l);
  const e = rimX(l, k, -1); RI[o + MINW] = I_[0] + e; RI[o + MAXW] = I_[1] + e;
}

export function intrinsic(b, bare) {
  const o = b * RW, sid = RI[o + SID], l = S.lay[sid] * LW, k = S.ink[sid] * IW, bb = LU[l + SIZING] === 0, e = bb ? 0 : 1;
  const ex = rimX(l, k, -1), ey = rimY(l, k, -1), w = dim(l, WIDTH, -1, ex, bb), ar = LU[l + RATIO] === 0 ? 0 : LF[l + RATIO];
  let lo, hi, h = -1;
  if (w < 0 && ar > 0) h = dim(l, HEIGHT, -1, ey, bb);
  if (w >= 0) lo = hi = w;
  else if (h >= 0) { FX[0] = (h - ey * e) * ar + ex * e; lo = hi = fixed(); }
  else { content(b); lo = RI[o + MINW]; hi = RI[o + MAXW]; }
  if (bare === 0) {
    const nw = dim(l, MINWIDTH, -1, ex, bb), xw = dim(l, MAXWIDTH, -1, ex, bb), kw = w < 0 ? wordOf(l, WIDTH) : 0;
    if (kw === MIN_CONTENT) hi = lo; else if (kw === MAX_CONTENT) lo = hi;
    if (xw >= 0) { if (lo > xw) lo = xw; if (hi > xw) hi = xw; }
    if (lo < nw) lo = nw; if (hi < nw) hi = nw;
  }
  I_[0] = lo; I_[1] = hi;
}

export function runEnd(c, open) {
  for (; c !== 0; c = RI[c * RW + NEXT]) {
    const l = layOf(c), d = LU[l + DISPLAY];
    if (d === 0) continue;
    if (isOut(l) ? !open : !inl(d)) return c;
    open = true;
  }
  return 0;
}
function flowWants(n, l) {
  let lo = 0, hi = 0, c = RI[n * RW + FIRST], own = hasWords(n);
  while (own || c !== 0) {
    const stop = runEnd(c, own);
    if (own || stop !== c) { kinds.runWants(n, l, c, stop, own ? 1 : 0); if (I_[0] > lo) lo = I_[0]; if (I_[1] > hi) hi = I_[1]; own = false; c = stop; continue; }
    const kl = layOf(c);
    if (!isOut(kl)) { intrinsic(c, 0); const m = marg(kl, 1, -1) + marg(kl, 3, -1); if (I_[0] + m > lo) lo = I_[0] + m; if (I_[1] + m > hi) hi = I_[1] + m; }
    c = RI[c * RW + NEXT];
  }
  I_[0] = lo; I_[1] = hi;
}




function keeps(fp, o, c, y, p, q, open) {
  const r = c * RW, kn = RU[r + KNOWS], bits = S_HAS | (open ? S_OPEN : 0) | (RI[o + FB] >= 0 ? S_FB : 0);
  if (going && !passed) parted_ = true;
  else if (going) {
    const had = (kn & S_HAS) !== 0, e = had ? r : RI[r + PREV] * RW;
    
    let ok = had;
    if (!had && !parted_ && e !== 0) { const nx = RI[r + NEXT]; if (nx === 0) ok = true; else { const nl = layOf(nx), nd = LU[nl + DISPLAY]; ok = nd !== 0 && !inl(nd) && !isOut(nl) && (RU[nx * RW + MARKS] & LAYS) === 0; } }
    if (ok && (RU[e + KNOWS] & (S_HAS | S_OPEN | S_FB)) === bits && RI[e + SY] === y && RI[e + SP] === p && RI[e + SQ] === q && RI[e + SB] === RI[o + LB] && RI[e + SR] === ST[fp] && RI[e + SR + 1] === ST[fp + 1] && RI[e + SR + 2] === ST[fp + 2] && RI[e + SR + 3] === ST[fp + 3]) {
      if (!had) { RU[r + KNOWS] = (kn & ~(S_HAS | S_OPEN | S_FB | S_KP)) | (RU[e + KNOWS] & (S_HAS | S_OPEN | S_FB | S_KP)); RI[r + SY] = y; RI[r + SP] = p; RI[r + SQ] = q; RI[r + SB] = RI[o + LB]; unstacks(r + SR, fp); }
      return true;
    }
    parted_ = true;
  }
  RU[r + KNOWS] = (kn & ~(S_HAS | S_OPEN | S_FB | S_KP)) | bits | ((RU[o + KNOWS] & KP) !== 0 ? S_KP : 0);
  RI[r + SY] = y; RI[r + SP] = p; RI[r + SQ] = q; RI[r + SB] = RI[o + LB]; unstacks(r + SR, fp);
  return false;
}
export function stands(fp, o, open) {
  stopped = true;
  if (RI[o + FB] < 0) RI[o + FB] = OLD[0];
  RI[o + LB] = OLD[1];
  if (open) { RI[o + T0] = OLD[2]; RI[o + T1] = OLD[3]; }
  RI[o + B0] = OLD[4]; RI[o + B1] = OLD[5];
  RU[o + KNOWS] |= OLD[6] & (THROUGH | KP | HASOUT);
  stacks(fp, o + CR);
  return RI[o + HC];
}
function flow(n, l, k, fp, cw, ch, bh, lo, mode, x0, y0, rimB, from) {
  const o = n * RW, apart = (mode & APART) !== 0 || (NUM[kept(RI[o + SID]) + N_BITS] & B_ROOT) !== 0 || BU[n * BW + UP] === 0;
  let y = 0, p = 0, q = 0, open = !apart && y0 === 0, c = RI[o + FIRST], own = hasWords(n);
  RU[o + KNOWS] &= ~KP;
  going = false;
  if (from !== 0) {
    
    
    let s = from < 0 ? 0 : from, pv = from < 0 ? RI[o + LAST] : RI[s * RW + PREV];
    for (;;) {
      if (pv !== 0 && (RU[pv * RW + KNOWS] & S_HAS) === 0) { s = pv; pv = RI[pv * RW + PREV]; continue; }
      let r = 0;
      for (let t = s; t !== 0; t = RI[t * RW + PREV]) { const tl = layOf(t), d = LU[tl + DISPLAY]; if (d === 0 || isOut(tl)) continue; if (!inl(d)) break; r = t; }
      if (r === 0 || r === s) break;
      s = r; pv = RI[s * RW + PREV];
    }
    if (pv !== 0) {
      const e = pv * RW, kn = RU[e + KNOWS];
      y = RI[e + SY]; p = RI[e + SP]; q = RI[e + SQ]; open = (kn & S_OPEN) !== 0;
      RI[o + FB] = (kn & S_FB) !== 0 ? OLD[0] : -1; RI[o + LB] = RI[e + SB];
      if (!open) { RI[o + T0] = OLD[2]; RI[o + T1] = OLD[3]; }
      if ((kn & S_KP) !== 0) RU[o + KNOWS] |= KP;
      stacks(fp, e + SR);
    }
    RU[o + KNOWS] |= OLD[6] & HASOUT;
    
    c = s; going = from > 0; parted_ = false; passed = false;
  } else if (!own) unsaid(n);
  while (own || c !== 0) {
    const ko = c * RW, after = c === 0 ? 0 : RI[ko + NEXT], csid = c === 0 ? 0 : RI[ko + SID], cn = c === 0 ? 0 : kept(csid), bits = c === 0 ? 0 : NUM[cn + N_BITS];
    if (c === from) passed = true;
    if (!own && (bits & B_NONE) !== 0) { hide(c); if (keeps(fp, o, c, y, p, q, open)) return stands(fp, o, open); c = after; continue; }
    if (own || (bits & (B_INL | B_OUT)) === B_INL) {
      const stop = runEnd(c, true), top = open ? y : y + p + q, hh = kinds.lines(n, l, k, c, stop, own ? 1 : 0, cw, ch, x0, y0 + top, fp);
      if (hh >= 0) { if (open) { RI[o + T0] = p; RI[o + T1] = q; open = false; } y = top + hh; p = q = 0; }
      
      if (c !== stop) {
        const end = stop !== 0 ? RI[stop * RW + PREV] : RI[o + LAST];
        for (let b = c; b !== end; b = RI[b * RW + NEXT]) { RU[b * RW + KNOWS] &= ~S_HAS; if (b === from) passed = true; }
        if (end === from) passed = true;
        if (keeps(fp, o, end, y, p, q, open)) return stands(fp, o, open);
      }
      own = false; c = stop; continue;
    }
    if ((bits & B_OUT) !== 0) { stays(n, c, x0 + LU[l + DIR] * cw, y0 + (open ? y : y + p + q)); if (keeps(fp, o, c, y, p, q, open)) return stands(fp, o, open); c = after; continue; }
    if ((bits & B_RH) !== 0) RU[o + KNOWS] |= KP;
    
    let kw, kh, kfb, klb;
    if ((RU[ko + MARKS] & (LAID | SHAPED | CUT)) === 0 && c !== forced && RI[ko + ASKW] === cw && RI[ko + ASKH] === ((bits & B_RH) !== 0 ? ch : -1) && RI[ko + ASKFW] === -1 && RI[ko + ASKFH] === -1 && RI[ko + ASKM] === 0) { RU[ko + KNOWS] &= ~PROBED; kw = (BF[c * BW + W] * 64 + 0.5) | 0; kh = (BF[c * BW + H] * 64 + 0.5) | 0; kfb = RI[ko + FB]; klb = RI[ko + LB]; }
    else { A[0] = cw; A[1] = ch; A[2] = -1; A[3] = -1; lay(c, 0); kw = O[0]; kh = O[1]; kfb = O[2]; klb = O[3]; }
    const kl = S.lay[csid] * LW, m3 = margOf(cn, kl, 3, cw), free = cw - kw - margOf(cn, kl, 1, cw) - m3;
    const x = x0 + m3 + ((bits & (B_AUTO << 3)) !== 0 && free > 0 ? ((bits & (B_AUTO << 1)) !== 0 ? free >> 1 : free) : LU[l + DIR] !== 0 && ((bits & (B_AUTO << 1)) === 0 || free < 0) ? free : 0);
    
    const mt = margOf(cn, kl, 0, cw), mb = margOf(cn, kl, 2, cw);
    p = max(p, mt, RI[ko + T0]); q = min(q, mt, RI[ko + T1]);
    if ((RU[ko + KNOWS] & THROUGH) !== 0) { place(fp, c, x, y0 + (open ? y : y + p + q), cw, ch, 1, kw, kh); p = max(p, mb, RI[ko + B0]); q = min(q, mb, RI[ko + B1]); if (keeps(fp, o, c, y, p, q, open)) return stands(fp, o, open); c = after; continue; }
    if (open) { RI[o + T0] = p; RI[o + T1] = q; open = false; } else y += p + q;
    if (kfb >= 0) { if (RI[o + FB] < 0) RI[o + FB] = y0 + y + kfb; RI[o + LB] = y0 + y + klb; }
    place(fp, c, x, y0 + y, cw, ch, 1, kw, kh);
    y += kh; p = max(0, mb, RI[ko + B0]); q = min(0, mb, RI[ko + B1]);
    if (keeps(fp, o, c, y, p, q, open)) return stands(fp, o, open);
    c = after;
  }
  going = false;
  if (open) {
    if (rimB === 0 && bh <= 0 && lo === 0) { RU[o + KNOWS] |= THROUGH; RI[o + T0] = RI[o + B0] = p; RI[o + T1] = RI[o + B1] = q; return 0; }
    RI[o + T0] = p; RI[o + T1] = q; p = q = 0;
  }
  if (!apart && rimB === 0 && bh < 0) { RI[o + B0] = p; RI[o + B1] = q; } else y += p + q;
  return y;
}
function down(n, dy) {
  for (let c = RI[n * RW + FIRST]; c !== 0; c = RI[c * RW + NEXT]) {
    const l = layOf(c); if (LU[l + DISPLAY] === 0) continue;
    if (isOut(l)) { RI[c * RW + T1] += dy; owes(c); continue; }
    shifted(c, 0, dy); moves(c); BF[c * BW + Y] += dy / 64;
  }
  const at = BU[n * BW + WORDS_AT], cnt = BU[n * BW + WORDS_N];
  for (let i = 0; i < cnt; i++) GLYPH.f[(at + i) * GLYPH_WORDS + GY] += dy / 64;
}


export function own(n, l, k, cw, ch) {
  const o = n * RW, fp = sp; sp += 8; ST[fp] = ST[fp + 1] = ST[fp + 2] = ST[fp + 3] = 0; ST[fp + 4] = n;
  RI[o + FB] = RI[o + LB] = -1;
  const h = kinds.lines(n, l, k, 0, 0, 1, cw, ch, 0, 0, fp);
  O[0] = ST[fp]; O[1] = h < 0 ? 0 : h; O[2] = RI[o + FB]; O[3] = RI[o + LB]; RI[o + FB] = RI[o + LB] = -1; sp = fp;
}
export function shifts(n, dx, dy) {
  if (dx === 0 && dy === 0) return;
  const at = BU[n * BW + WORDS_AT], cnt = BU[n * BW + WORDS_N], fx = dx / 64, fy = dy / 64;
  for (let r = at; r < at + cnt; r++) { GLYPH.f[r * GLYPH_WORDS + GX] += fx; GLYPH.f[r * GLYPH_WORDS + GY] += fy; }
}


const sameAsk = (o, aw, fw, kf) => RI[o + ASKW] === aw && RI[o + ASKFW] === fw && (kf & RI[o + ASKM] & APART) !== 0 && (fw >= 0 || ((kf ^ RI[o + ASKM]) & SHRINK) === 0);


const fits = (o, l, aw, fw, kf) => sameAsk(o, aw, fw, kf) && (RU[o + KNOWS] & (KP | HASOUT)) === 0 && kindOf(LU[l + DISPLAY]) === 0 && part2(LU[l + ALIGNC]) === 0;


const gridFits = (o, l, aw, fw, kf) => kindOf(LU[l + DISPLAY]) === 2 && (RU[o + KNOWS] & (G_PLAIN | KP | HASOUT)) === G_PLAIN && sameAsk(o, aw, fw, kf);
const rowFits = (o, l, aw, fw, kf) => kindOf(LU[l + DISPLAY]) === 1 && sameAsk(o, aw, fw, kf) && (RU[o + KNOWS] & (KP | HASOUT)) === 0;


let dried = false, keepWants = false, placeBox = 0, placeFrom = 0, placeSlid = 0;

let wentWhole = false, wholed = 0;


export function lay(b, mode) {
  const o = b * RW, bo = b * BW, sid = RI[o + SID], kn = kept(sid), bits = NUM[kn + N_BITS];
  const aw = A[0], ah = (bits & B_RH) !== 0 || BU[bo + UP] === 0 ? A[1] : -1, fw = A[2], fh = A[3];
  let kf = mode & 15; if ((kf & LOOSE) !== 0 && (fh < 0 || (RU[o + KNOWS] & KP) === 0)) kf &= ~LOOSE;
  const late = b < PF.length ? PF[b] : 0, asked = forced === b, mine = asked || late !== 0, dry = (mode & DRY) !== 0;
  const dirty = (RU[o + MARKS] & (LAID | SHAPED | CUT)) !== 0 || mine, same = RI[o + ASKW] === aw && RI[o + ASKH] === ah && RI[o + ASKFW] === fw && RI[o + ASKFH] === fh && RI[o + ASKM] === kf;
  const from = asked ? (late !== 0 ? 0 : goFrom) : late >> 2, l = S.lay[sid] * LW;
  if (asked) { forced = 0; goFrom = 0; }
  
  let stand = false, dryRow = false, dryGrid = false;
  
  const own = (RU[o + MARKS] & LAID) !== 0;
  if (!dry && (RI[o + ASKW] === NEVER || own || (!same && (bits & B_INL) !== 0))) { roles(b); adopts(b); }
  if (same && !dirty && !dry) {
    const p = (mode & PROBE) !== 0 ? PROBED : 0; if ((RU[o + KNOWS] & PROBED) !== p) RU[o + KNOWS] ^= PROBED;
    O[0] = wide(b); O[1] = high(b); O[2] = RI[o + FB]; O[3] = RI[o + LB]; return;
  }
  const turned_ = mine && from === -2 && same;
  
  const but = !dirty && RI[o + ASKW] === aw && RI[o + ASKH] === ah && RI[o + ASKFW] === fw && RI[o + ASKM] === kf && RI[o + ASKFH] !== fh && (RU[o + KNOWS] & (KP | HASOUT)) === 0;
  if (turned_) stand = true;
  else if (dry) { dried = false; if (dirty) return; if (fits(o, l, aw, fw, kf)) stand = true; else if (rowFits(o, l, aw, fw, kf)) stand = dryRow = true; else if (fh < 0 && gridFits(o, l, aw, fw, kf)) stand = dryGrid = true; else return; }
  else if (!dirty) {
    if ((mode & PROBE) !== 0 && RI[o + PW] === aw && RI[o + PH] === ah && RI[o + PFW] === fw && RI[o + PFH] === fh && RI[o + PM] === kf) { O[0] = RI[o + PRW]; O[1] = RI[o + PRH]; O[2] = O[3] = RI[o + PRB]; return; }
    pause();
    
    
    if (RI[o + ASKW] !== NEVER && (RU[o + KNOWS] & PROBED) !== 0 && (RI[o + PW] === NEVER || RI[o + ASKFW] < 0 || RI[o + ASKFH] < 0)) { RI[o + PW] = RI[o + ASKW]; RI[o + PH] = RI[o + ASKH]; RI[o + PFW] = RI[o + ASKFW]; RI[o + PFH] = RI[o + ASKFH]; RI[o + PM] = RI[o + ASKM]; RI[o + PRW] = wide(b); RI[o + PRH] = high(b); RI[o + PRB] = RI[o + FB]; }
    stand = fits(o, l, aw, fw, kf);
  } else {
    pause();
    if (!(mine && keepWants)) { if ((RU[o + MARKS] & Q_KNEW) === 0) RI[o + MINW] = RI[o + MAXW] = -1; }
    RI[o + PW] = NEVER; RU[o + MARKS] &= ~(LAID | SHAPED | CUT | Q_KNEW);
  }
  const fp = sp; if (!dry) { sp += 8; ST[fp + 4] = b; }
  const k = S.ink[sid] * IW, r = numbers(kn, sid, aw, ah), d = LU[l + DISPLAY], pos = LU[l + POSITION], e = (bits & B_BB) !== 0 ? 0 : 1, clip = (bits & B_CLIP) !== 0;
  const pt = NUM[r + N_PAD], pr = NUM[r + N_PAD + 1], pb = NUM[r + N_PAD + 2], pl = NUM[r + N_PAD + 3], bt = NUM[r + N_BORD], br = NUM[r + N_BORD + 1], bm = NUM[r + N_BORD + 2], bl = NUM[r + N_BORD + 3];
  const mr = NUM[r + N_MARG + 1], ml = NUM[r + N_MARG + 3], ex = pl + pr + bl + br, ey = pt + pb + bt + bm;
  const nw = NUM[r + N_NW], xw = NUM[r + N_XW], nh = NUM[r + N_NH], xh = NUM[r + N_XH], ar = LU[l + RATIO] === 0 ? 0 : LF[l + RATIO];
  let h = fh >= 0 ? fh : RI[o + STANDS] > 0 ? RI[o + STANDS] : (mode & NOH) !== 0 ? -1 : NUM[r + N_H], w = fw >= 0 ? fw : NUM[r + N_W], byRatio = false;
  if (h >= 0) h = max(nh, min(h, xh), ey);
  if (w < 0) {
    const kw = wordOf(l, WIDTH);
    if (ar > 0 && h >= 0) { FX[0] = (h - ey * e) * ar + ex * e; w = fixed(); }
    else if ((mode & SHRINK) !== 0 || kw >= MIN_CONTENT) { intrinsic(b, 0); const lo = I_[0], hi = I_[1]; w = kw === MIN_CONTENT ? lo : kw === MAX_CONTENT ? hi : max(lo, min(hi, aw - ml - mr)); }
    else w = aw - ml - mr;
  }
  w = max(nw, min(w, xw), ex);
  if (h < 0 && ar > 0) { FX[0] = (w - ex * e) / ar + ey * e; h = max(nh, min(fixed(), xh), ey); byRatio = true; }
  if (stand && !turned_ && w !== wide(b)) { if (dry) return; stand = false; }
  if (dry) {
    let hc = RI[o + HC];
    
    if (dryRow) { hc = kinds.flexAcross(b, l, nh > ey ? nh - ey : 0, xh >= INF ? INF : xh - ey); if (hc < 0) return; if (h >= 0) hc = h - ey; } else if (dryGrid) hc = h >= 0 ? h - ey : max(0, RI[o + CR + 3] - bt - pt);
    if (h < 0 || (byRatio && !clip)) h = max(h, nh, min(hc + ey, xh));
    O[0] = w; O[1] = h; O[2] = RI[o + FB]; O[3] = RI[o + LB]; dried = true; return;
  }
  const slidWas = goSlid; if (late !== 0) { PF[b] = 0; goSlid = late & 3; }
  const bh = h < 0 ? -1 : h - ey, kd = kindOf(d), x0 = bl + pl, y0 = bt + pt, ch = (mode & LOOSE) !== 0 && fh >= 0 ? -1 : bh, lo = nh > ey ? nh - ey : 0, hi = xh >= INF ? INF : xh - ey;
  let hc, stop = false, rests = false;
  if (stand) { hc = RI[o + HC]; stacks(fp, o + CR); }
  else {
    
    
    
    const wider = kd === 1 && mine && !same && !byRatio && fw >= 0 && RI[o + ASKFW] >= 0 && RI[o + ASKW] === aw && RI[o + ASKH] === ah && RI[o + ASKFH] === fh && RI[o + ASKM] === kf;
    const go = from !== 0 && from !== -2 && ((same && w === wide(b)) || wider) && !hasWords(b) && (kd !== 0 || (part2(LU[l + ALIGNC]) === 0 && !(clip && LU[l + TOVER] === 1))) ? from : but && kd === 1 && w === wide(b) && !hasWords(b) ? -3 : 0;
    if (go !== 0) { for (let i = 0; i < 8; i++) OLDS[op + i] = OLD[i]; op += 8; OLD[0] = RI[o + FB]; OLD[1] = RI[o + LB]; OLD[2] = RI[o + T0]; OLD[3] = RI[o + T1]; OLD[4] = RI[o + B0]; OLD[5] = RI[o + B1]; OLD[6] = RU[o + KNOWS]; OLD[7] = wide(b) - ex; }
    RI[o + FB] = RI[o + LB] = -1; RU[o + KNOWS] &= ~(THROUGH | HASOUT);
    
    if (pos !== 2 && pos !== 3) RI[o + T0] = RI[o + T1] = RI[o + B0] = RI[o + B1] = 0;
    ST[fp] = w - br; ST[fp + 1] = ST[fp + 2] = ST[fp + 3] = 0;
    const wasGoing = going, wasParted = parted_, wasPassed = passed; stopped = false;
    if (kd === 1) hc = kinds.flexLays(b, l, k, fp, w - ex, ch, bh, lo, hi, mode, x0, y0, go);
    else if (kd === 2) hc = kinds.gridLays(b, l, k, fp, w - ex, ch, bh, lo, hi, mode, x0, y0, go);
    else hc = flow(b, l, k, fp, w - ex, ch, bh, lo, mode, x0, y0, bm + pb, go);
    if (asked) wentWhole = go === 0 || OLD[7] < 0;
    if (go !== 0) { op -= 8; for (let i = 0; i < 8; i++) OLD[i] = OLDS[op + i]; }
    stop = stopped; stopped = false; going = wasGoing; parted_ = wasParted; passed = wasPassed;
    
    if (!stop) { rests = same && !own && RI[o + HC] === hc && RI[o + CR] === ST[fp] && RI[o + CR + 1] === ST[fp + 1] && RI[o + CR + 2] === ST[fp + 2] && RI[o + CR + 3] === ST[fp + 3]; RI[o + HC] = hc; unstacks(o + CR, fp); }
  }
  goSlid = slidWas;
  if (h < 0 || (byRatio && !clip)) h = max(h, nh, min(hc + ey, xh));
  if (!stand && kd === 0 && h - ey - hc > 0) {
    const ac = part2(LU[l + ALIGNC]);
    if (ac !== 0) { const dy = ((h - ey - hc) * ac) >> 1; down(b, dy); if (RI[o + FB] >= 0) { RI[o + FB] += dy; RI[o + LB] += dy; } ST[fp + 1] += dy; ST[fp + 3] += dy; }
  }
  
  if (clip) far(fp, ST[fp + 2] + pr, max(ST[fp + 3], y0 + hc) + pb);
  if (rests && w === wide(b) && h === high(b)) stop = true;
  sizes(b, w, h);
  kf = mode & 15; if ((kf & LOOSE) !== 0 && (fh < 0 || (RU[o + KNOWS] & KP) === 0)) kf &= ~LOOSE;
  RI[o + ASKW] = aw; RI[o + ASKH] = ah; RI[o + ASKFW] = fw; RI[o + ASKFH] = fh; RI[o + ASKM] = kf;
  if ((mode & PROBE) !== 0) RU[o + KNOWS] |= PROBED; else RU[o + KNOWS] &= ~PROBED;
  
  
  if (!stop || (RU[o + MARKS] & OUTS) !== 0) {
    places(b, l, k, fp);
    RI[o + SCW] = max(w - bl - br, ST[fp] - bl); RI[o + SCH] = max(h - bt - bm, ST[fp + 1] - bt);
    RU[o + MARKS] &= ~OUTS;
  }
  sp = fp;
  O[0] = w; O[1] = h; O[2] = RI[o + FB]; O[3] = RI[o + LB];
}


const WILL = P["will-change"].w;
export const holds = (b) => ((IU[inkOf(b) + INK_BITS] | BU[b * BW + BITS]) & BIT_TURNS) !== 0 || LAY.i[layOf(b) + WILL] !== 0;



const P_SX = 8, P_SY = 16, P_OWED = 32, P_CANA = 64, P_CANF = 128;

const TODO = store(64);

let PLS = new Int32Array(1024), pp = 0;
const lists = (c) => { if (pp >= PLS.length) PLS = longer(PLS, PLS.length * 2); PLS[pp++] = c; };

const roleOf = (a) => { const h = holds(a) || BU[a * BW + UP] === 0; return (h || LU[layOf(a) + POSITION] !== 0 ? P_CANA : 0) | (h ? P_CANF : 0); };

const boxed = (a) => { const u = BU[a * BW + UP]; if (u === 0) return true; const l = layOf(a); return LU[l + DISPLAY] !== 2 || isOut(l) || kindOf(LU[layOf(u) + DISPLAY]) !== 0; };


function placerOf(c, fixed) {
  const need = fixed ? P_CANF : P_CANA;
  for (let a = BU[c * BW + UP]; a !== 0; a = BU[a * BW + UP]) {
    if (LU[layOf(a) + DISPLAY] === 0) return -a;
    if ((RU[a * RW + EM] & need) !== 0 || BU[a * BW + UP] === 0) return a;
  }
  return 0;
}
function ends_(p, r, b, k = inkOf(p)) {
  const po = p * RW, bl = bord(k, 3), bt = bord(k, 0);
  return (r - bl >= RI[po + SCW] && RI[po + SCW] > wide(p) - bl - bord(k, 1)) || (b - bt >= RI[po + SCH] && RI[po + SCH] > high(p) - bt - bord(k, 2));
}


let left = 0;
function leaves(c) {
  const o = c * RW, p = RI[o + PB];
  left++;
  if (p > 0 && RI[p * RW + ASKW] !== NEVER && ends_(p, RI[o + PR], RI[o + PD])) marks(p, OUTS);
}
placed.leaves = leaves;
function flowed(c) { leaves(c); unties(c); }

export function strung(c) {
  const o = c * RW;
  if (RI[o + PB] !== 0) flowed(c);
  if ((RU[o + EM] & (P_CANA | P_CANF)) !== 0 || RI[o + PA] !== 0 || RI[o + PX] !== 0) roles(c);
  adopts(c);
}
export function owes(c) {
  const o = c * RW + EM; if ((RU[o] & P_OWED) !== 0) return;
  RU[o] |= P_OWED; enlists(TODO, c);
}
function reties(c) {
  const o = c * RW, fixed = LU[layOf(c) + POSITION] === 3, p = placerOf(c, fixed), was = RI[o + PB];
  if (p === was && (p <= 0 || ((RU[o + EM] & E_FIX) !== 0) === fixed)) return;
  if (was > 0) leaves(c);
  unties(c);
  if (p > 0) { ties(c, p, fixed); owes(c); }
  
  else if (p < 0) { const h = -p; if ((RU[h * RW + EM] & E_CUT) === 0 && RI[h * RW + EF] !== 0) parts(h); waits(c, h); }
}
function meets(c) { const o = c * RW; if (RI[o + PB] <= 0 || ((RU[o + EM] & E_FIX) !== 0) !== (LU[layOf(c) + POSITION] === 3)) reties(c); }

export function stood(c) { meets(c); owes(c); }


function roles(a) {
  const o = a * RW, l = layOf(a);
  const was = RU[o + EM] & (P_CANA | P_CANF), now = LU[l + DISPLAY] !== 0 && boxed(a) ? roleOf(a) : 0;
  RU[o + EM] = (RU[o + EM] & ~(P_CANA | P_CANF)) | now;
  
  const lost = (was | (RI[o + PA] !== 0 ? P_CANA : 0) | (RI[o + PX] !== 0 ? P_CANF : 0)) & ~now, got = now & ~was;
  if (lost !== 0) {
    const s0 = pp;
    if ((lost & P_CANA) !== 0) for (let c = RI[o + PA]; c !== 0; c = RI[c * RW + PN]) lists(c);
    if ((lost & P_CANF) !== 0) for (let c = RI[o + PX]; c !== 0; c = RI[c * RW + PN]) lists(c);
    const e = pp;
    for (let i = s0; i < e; i++) { reties(PLS[i]); }
    pp = s0;
  }
  if (got !== 0 && RI[o + EF] !== 0) {
    const n = under(a, 0);
    for (let i = 0; i < n; i++) { const c = OUTL.u[i]; if (RI[c * RW + PB] > 0 && (got & ((RU[c * RW + EM] & E_FIX) !== 0 ? P_CANF : P_CANA)) !== 0) reties(c); }
  }
}

function adopts(b) {
  const o = b * RW; if ((RU[o + EM] & E_CUT) === 0) return;
  RU[o + EM] &= ~E_CUT;
  const n = under(b, 1);
  for (let i = 0; i < n; i++) { reties(OUTL.u[i]); }
}

export function shifted(c, dx, dy) { if (RI[c * RW + EF] !== 0 && (dx !== 0 || dy !== 0)) steadies(c, dx, dy); }
function steadies(x, dx, dy) {
  const o = x * RW;
  RU[o + EM] |= E_WALK;
  for (let k = RI[o + EF]; k !== 0; k = RI[k * RW + EN]) {
    const ko = k * RW, pb = RI[ko + PB]; let kx = dx, ky = dy;
    
    if (pb > 0 && (RU[pb * RW + EM] & E_WALK) === 0) {
      const bits = RU[ko + EM], ax = (bits & P_SX) !== 0 ? 0 : dx, ay = (bits & P_SY) !== 0 ? 0 : dy;
      if (ax !== 0 || ay !== 0) { const bo = k * BW; moves(k); BF[bo + X] -= ax / 64; BF[bo + Y] -= ay / 64; }
      kx = dx - ax; ky = dy - ay;
      
      if (kx !== 0 || ky !== 0) owes(k);
    }
    if (RI[ko + EF] !== 0 && (kx !== 0 || ky !== 0)) steadies(k, kx, ky);
  }
  RU[o + EM] &= ~E_WALK;
}

function places(b, l, k, fp) {
  const o = b * RW; if (RI[o + PA] === 0 && RI[o + PX] === 0) return;
  const s0 = pp, x0 = ST[fp], y0 = ST[fp + 1];
  
  for (;;) {
    const l0 = left;
    for (let c = RI[o + PA]; c !== 0; c = RI[c * RW + PN]) lists(c);
    for (let c = RI[o + PX]; c !== 0; c = RI[c * RW + PN]) lists(c);
    const e = pp;
    for (let i = s0; i < e; i++) { const c = PLS[i], cl = layOf(c); if (RI[c * RW + PB] === b && isOut(cl) && LU[cl + DISPLAY] !== 0) { if (RI[c * RW + ASKW] === NEVER || (RU[c * RW + MARKS] & (LAID | SHAPED | CUT)) !== 0) owes(c); else absLay(c, b, l, k, fp); } }
    pp = s0;
    if (left === l0) break;
    ST[fp] = x0; ST[fp + 1] = y0;
  }
}

function sets(c) {
  const o = c * RW, l = layOf(c), out = isOut(l) && LU[l + DISPLAY] !== 0;
  
  if (out && RI[o + PB] <= 0) reties(c);
  RU[o + EM] &= ~P_OWED;
  const p = RI[o + PB];
  
  
  if (!out || p <= 0 || RI[p * RW + ASKW] === NEVER) return;
  const k = inkOf(p), r = RI[o + PR], b = RI[o + PD], was = ends_(p, r, b, k), fp = sp; sp += 8;
  ST[fp + 4] = 0;
  absLay(c, p, layOf(p), k, fp);
  if ((was && (putR !== r || putD !== b)) || putR - bord(k, 3) > RI[p * RW + SCW] || putD - bord(k, 0) > RI[p * RW + SCH]) marks(p, OUTS);
  sp = fp;
}

function absLay(c, n, nl, nk, fp) {
  const no = n * RW, co = c * RW, sid = RI[co + SID], l = S.lay[sid] * LW, nr = kept(sid), fixed = LU[l + POSITION] === 3;
  RU[co + EM] &= ~P_OWED;
  let X0, Y0, CW, CH;
  if (BU[n * BW + UP] !== 0 || (!fixed && LU[nl + POSITION] !== 0)) { X0 = bord(nk, 3); Y0 = bord(nk, 0); CW = wide(n) - X0 - bord(nk, 1); CH = high(n) - Y0 - bord(nk, 2); }
  else { X0 = 0 - marg(nl, 3, RI[no + ASKW]); Y0 = 0 - marg(nl, 0, RI[no + ASKW]); CW = RI[no + ASKW]; CH = RI[no + ASKH]; }
  const il = inset(l, 3, CW), ir = inset(l, 1, CW), it = inset(l, 0, CH), ib = inset(l, 2, CH);
  RU[co + EM] = (RU[co + EM] & ~(P_SX | P_SY)) | (il === AUTO_ && ir === AUTO_ ? P_SX : 0) | (it === AUTO_ && ib === AUTO_ ? P_SY : 0);
  const r = numbers(nr, sid, CW, CH), m0 = NUM[r + N_MARG], m1 = NUM[r + N_MARG + 1], m2 = NUM[r + N_MARG + 2], m3 = NUM[r + N_MARG + 3], mx = m1 + m3, my = m0 + m2;
  const ar = LU[l + RATIO] === 0 ? 0 : LF[l + RATIO], sizedH = NUM[r + N_H] >= 0;
  let fw = -1, fh = -1;
  if (!sizedH && it !== AUTO_ && ib !== AUTO_) fh = max(NUM[r + N_PAD] + NUM[r + N_PAD + 2] + NUM[r + N_BORD] + NUM[r + N_BORD + 2], CH - it - ib - my);
  if (NUM[r + N_W] < 0 && !(ar > 0 && (sizedH || (it !== AUTO_ && ib !== AUTO_)))) {
    
    const kw = wordOf(l, WIDTH), loose = il === AUTO_ || ir === AUTO_;
    if (kw === MIN_CONTENT || kw === MAX_CONTENT) { intrinsic(c, 0); fw = I_[kw === MAX_CONTENT ? 1 : 0]; }
    else if (!loose) fw = max(NUM[r + N_PAD + 1] + NUM[r + N_PAD + 3] + NUM[r + N_BORD + 1] + NUM[r + N_BORD + 3], CW - il - ir - mx);
    else { intrinsic(c, 0); fw = max(I_[0], min(I_[1], CW - (il === AUTO_ ? 0 : il) - (ir === AUTO_ ? 0 : ir) - mx)); }
  }
  A[0] = CW; A[1] = CH; A[2] = fw; A[3] = fh;
  if (c === placeBox) { placeBox = 0; forced = c; goFrom = placeFrom; goSlid = placeSlid; keepWants = true; lay(c, APART); keepWants = false; goSlid = 0; } else lay(c, APART);
  const w = O[0], h = O[1], kn = RU[co + KNOWS], f = (kn & ST_F) !== 0;
  
  let ox = 0, oy = 0, x, y;
  for (let u = BU[c * BW + UP]; u !== n; u = BU[u * BW + UP]) { ox += (BF[u * BW + X] * 64) | 0; oy += (BF[u * BW + Y] * 64) | 0; }
  if (il !== AUTO_ && (ir === AUTO_ || LU[nl + DIR] === 0 || autoM(l, 1) || autoM(l, 3))) { const fx = CW - il - (ir === AUTO_ ? 0 : ir) - w - mx; x = X0 + il + (ir !== AUTO_ && autoM(l, 3) && fx > 0 ? (autoM(l, 1) ? fx >> 1 : fx) : 0) + m3; }
  else if (ir !== AUTO_) x = X0 + CW - ir - m1 - w;
  else x = ox + RI[co + T0] + (f ? ((RI[co + B0] - w - mx) * ((kn >> 8) & 3)) >> 1 : LU[layOf(BU[c * BW + UP]) + DIR] * (0 - w - mx)) + m3;
  if (it !== AUTO_) { const fy = CH - it - (ib === AUTO_ ? 0 : ib) - h - my; y = Y0 + it + (ib !== AUTO_ && autoM(l, 0) && fy > 0 ? (autoM(l, 2) ? fy >> 1 : fy) : 0) + m0; }
  else if (ib !== AUTO_) y = Y0 + CH - ib - m2 - h;
  else y = oy + RI[co + T1] + (f ? ((RI[co + B1] - h - my) * ((kn >> 10) & 3)) >> 1 : 0) + m0;
  put(fp, c, nr, x - ox, y - oy, x, y, CW, 0, w, h);
  RI[co + PR] = putR; RI[co + PD] = putD;
}


export function asks(b, w, h, fw, fh) {
  fresh();
  const o = b * RW; if (RI[o + ASKW] === w && RI[o + ASKH] === h && RI[o + ASKFW] === fw && RI[o + ASKFH] === fh) return;
  RI[o + ASKW] = w; RI[o + ASKH] = h; RI[o + ASKFW] = fw; RI[o + ASKFH] = fh; RI[o + ASKM] = APART; marks(b, LAID);
}
export const lined = (t, u, l = layOf(t)) => { if (LU[l + DISPLAY] !== 2 || isOut(l)) return false; const ud = LU[layOf(u) + DISPLAY]; return ud !== 0 && kindOf(ud) === 0; };




let QD = new Int32Array(64), QE = new Int32Array(512), qn = 2, qtop = -1;
function queues(d, t, how) {
  if (d >= QD.length) QD = longer(QD, max(d + 1, QD.length * 2));
  if (qn + 2 > QE.length) QE = longer(QE, QE.length * 2);
  QE[qn] = (t << 2) | how; QE[qn + 1] = QD[d]; QD[d] = qn; qn += 2;
  if (d > qtop) qtop = d;
}

let QS = new Int32Array(64), QV = new Int32Array(64);
const later = (a, b) => { const ta = a >> 2, tb = b >> 2, ha = BU[ta * BW + UP], hb = BU[tb * BW + UP]; return ha !== hb ? ha > hb : RI[ta * RW + SY] > RI[tb * RW + SY]; };
function orders(from) {
  let n = 0;
  for (let e = qn - 2; e >= from; e -= 2) if ((QE[e] & 3) === 1) {
    if (n >= QS.length) { QS = longer(QS, QS.length * 2); QV = longer(QV, QV.length * 2); }
    QS[n] = e; QV[n++] = QE[e];
  }
  if (n < 2) return;
  for (let gap = n >> 1; gap > 0; gap >>= 1) for (let i = gap; i < n; i++) { const v = QV[i]; let j = i; while (j >= gap && later(QV[j - gap], v)) { QV[j] = QV[j - gap]; j -= gap; } QV[j] = v; }
  
  for (let i = 1, g = 0; i < n; i++) { const o = (QV[i] >> 2) * RW + MARKS; if (BU[(QV[i] >> 2) * BW + UP] !== BU[(QV[g] >> 2) * BW + UP]) g = i; else if ((RU[o] & Q_WANTS) !== 0) { RU[o] &= ~Q_WANTS; RU[(QV[g] >> 2) * RW + MARKS] |= Q_WANTS; } }
  for (let g = 0, i = 1; i <= n; i++) if (i === n || BU[(QV[i] >> 2) * BW + UP] !== BU[(QV[g] >> 2) * BW + UP]) {
    let c = RI[BU[(QV[g] >> 2) * BW + UP] * RW + FIRST], more = i - g;
    while (c !== 0 && more >= 0) { c = RI[c * RW + NEXT]; more--; }
    if (more >= 0) RU[(QV[g] >> 2) * RW + MARKS] |= Q_ALL;
    g = i;
  }
  for (let i = 0; i < n; i++) QE[QS[i]] = QV[i];
}

function ups(t, wants, slid, d) {
  const o = t * RW + MARKS, m = RU[o];
  RU[o] = m | Q_FROM | (wants ? Q_WANTS : 0) | (slid ? Q_SLID : 0);
  if ((m & Q_FROM) === 0) queues(d - 1, t, 1);
}




let lateWants = false;
function lates(t, o, u, l, from, slid) {
  const lo0 = RI[o + MINW], hi0 = RI[o + MAXW];
  if (lo0 < 0 || unread(t, u, false)) return false;
  RI[o + MINW] = RI[o + MAXW] = -1; content(t); RU[o + MARKS] |= Q_KNEW;
  if (RI[o + MINW] === lo0 && RI[o + MAXW] === hi0) return false;
  const rd = wanted(t, u, l, false); if (rd === 0) return false;
  if (t >= PF.length) PF = longer(PF, max(t + 1, PF.length * 2));
  if (PF[t] !== 0) { PF[t] = 0; marks(t, LAID); RU[o + MARKS] |= Q_KNEW; } else { PF[t] = (from << 2) | slid; enlists(PL, t); }
  lateWants = rd === 2; return true;
}
function climbs(t, from, whole, wantsIn, slidIn, d) {
  for (;;) {
    const o = t * RW, u = BU[t * BW + UP], m = RU[o + MARKS], l = layOf(t), none = LU[l + DISPLAY] === 0, never = RI[o + ASKW] === NEVER;
    
    if (u !== 0 && lined(t, u, l)) { RI[o + MINW] = RI[o + MAXW] = -1; if (d >= 0) { ups(t, true, true, d); return; } from = t; t = u; whole = false; wantsIn = true; slidIn = 2; continue; }
    let changed = false, wants = false; ON = t; ONM = m & LAYS;
    
    RU[o + MARKS] = m & ~(SLID | CUT | GONE | CAME);
    const out = u !== 0 && isOut(l) && !none && !never;
    if (none || never) {
      
      if (u === 0 || (none && never && (m & SLID) === 0)) break;
      
      if ((from !== 0 && wantsIn) || (m & CUT) !== 0) RI[o + MINW] = RI[o + MAXW] = -1;
      
      if ((m & CAME) !== 0 && never && !none && isOut(l) && RI[u * RW + ASKW] !== NEVER && pinned(l)) { stood(t); break; }
      changed = wants = true;
    } else if (out && (m & (LAID | SHAPED)) !== 0) {
      
      changed = true;
    } else if (out && from !== 0 && wantsIn && (m & LAYS) === 0 && RI[o + PB] > 0 && RI[RI[o + PB] * RW + ASKW] !== NEVER && said(t) < 0) {
      
      RI[o + MINW] = RI[o + MAXW] = -1; placeBox = t; placeFrom = from; placeSlid = slidIn; wentWhole = false; sets(t); placeBox = 0; if (wentWhole) wholed = t;
      break;
    } else if (from !== 0 && wantsIn && !whole && u !== 0 && !out && (m & (LAID | SHAPED | CUT | OUTS)) === 0 && rowOf(layOf(u)) && lates(t, o, u, l, from, slidIn)) {
      changed = true; wants = lateWants;
    } else if ((m & (LAID | SHAPED | CUT | OUTS)) !== 0 || from !== 0 || whole) {
      const w0 = wide(t), h0 = high(t), f0 = RI[o + FB], l0 = RI[o + LB], t0 = RI[o + T0], t1 = RI[o + T1], b0 = RI[o + B0], b1 = RI[o + B1], k0 = RU[o + KNOWS] & THROUGH, lo0 = RI[o + MINW], hi0 = RI[o + MAXW], sw0 = RI[o + SCW], sh0 = RI[o + SCH];
      const aw = RI[o + ASKW], ah = RI[o + ASKH], fw = RI[o + ASKFW], fh = RI[o + ASKFH], am = RI[o + ASKM];
      
      
      const go = (m & (LAID | SHAPED)) !== 0 || whole || ((m & CUT) !== 0 && from !== 0) ? 0 : from !== 0 ? from : (m & CUT) !== 0 ? -1 : -2;
      whole = false; wentWhole = false;
      
      
      if (RI[o + PW] !== NEVER && go !== -2) {
        const pw = RI[o + PW], ph = RI[o + PH], pfw = RI[o + PFW], pfh = RI[o + PFH], pm = RI[o + PM], rw = RI[o + PRW], rh = RI[o + PRH], rb = RI[o + PRB];
        let once = fits(o, l, pw, pfw, pm) || rowFits(o, l, pw, pfw, pm) || (pfh < 0 && gridFits(o, l, pw, pfw, pm));
        if (once) {
          A[0] = aw; A[1] = ah; A[2] = fw; A[3] = fh; forced = t; goFrom = go; goSlid = slidIn; keepWants = go > 0 && !wantsIn; lay(t, am);
          A[0] = pw; A[1] = ph; A[2] = pfw; A[3] = pfh; lay(t, pm | PROBE | DRY);
          if (dried) { RI[o + PW] = pw; RI[o + PH] = ph; RI[o + PFW] = pfw; RI[o + PFH] = pfh; RI[o + PM] = pm; RI[o + PRW] = O[0]; RI[o + PRH] = O[1]; RI[o + PRB] = O[2]; changed = O[0] !== rw || O[1] !== rh || O[2] !== rb; }
          else once = false;
        }
        if (!once) {
          A[0] = pw; A[1] = ph; A[2] = pfw; A[3] = pfh; forced = t; goFrom = 0; keepWants = false; lay(t, pm | PROBE);
          changed = O[0] !== rw || O[1] !== rh || O[2] !== rb;
          A[0] = aw; A[1] = ah; A[2] = fw; A[3] = fh; lay(t, am);
        } else { O[0] = wide(t); O[1] = high(t); O[2] = RI[o + FB]; O[3] = RI[o + LB]; }
      } else { A[0] = aw; A[1] = ah; A[2] = fw; A[3] = fh; forced = t; goFrom = go; goSlid = slidIn; keepWants = go > 0 && !wantsIn; lay(t, am); }
      keepWants = false; goSlid = 0;
      if (from !== 0 && wentWhole) wholed = t;
      if (lo0 >= 0 && !(u !== 0 && RI[o + MINW] < 0 && unread(t, u, out))) { content(t); if (RI[o + MINW] !== lo0 || RI[o + MAXW] !== hi0) { const rd = u === 0 ? 2 : wanted(t, u, l, out); if (rd !== 0) changed = true; if (rd === 2) wants = true; } }
      
      if ((m & LAID) !== 0 && (m & SHAPED) === 0) wants = true;
      
      if (O[0] !== w0 || O[1] !== h0 || O[2] !== f0 || (O[3] !== l0 && (u === 0 || kindOf(LU[layOf(u) + DISPLAY]) === 0)) || RI[o + T0] !== t0 || RI[o + T1] !== t1 || RI[o + B0] !== b0 || RI[o + B1] !== b1 || ((RU[o + KNOWS] ^ k0) & THROUGH) !== 0 || (!clips(inkOf(t)) && (RI[o + SCW] !== sw0 || RI[o + SCH] !== sh0))) changed = true;
    }
    if ((m & SLID) !== 0) changed = wants = true;
    if (u === 0) break;
    
    if (out) { if (changed) owes(t); if ((m & SLID) === 0) break; if ((m & GONE) === 0 && RI[o + PB] > 0 && pinned(l)) { meets(t); break; } }
    if (!changed && (RU[u * RW + KNOWS] & TWICE) !== 0 && (!none && !never)) changed = true;
    
    
    if (!changed) {
      let a = u, da = d - 1; while (a !== 0 && !measured(a)) { a = BU[a * BW + UP]; da--; }
      if (a === 0) break;
      if (d >= 0) { if ((RU[a * RW + MARKS] & Q_WHOLE) === 0) { RU[a * RW + MARKS] |= Q_WHOLE; queues(da, a, 2); } return; }
      t = a; from = 0; whole = true; wantsIn = false; slidIn = 0; continue;
    }
    slidIn = none || never || (m & (GONE | CAME)) !== 0 ? 2 : (m & SLID) !== 0 ? 1 : 0;
    if (d >= 0) { ups(t, wants, slidIn, d); return; }
    from = t; wantsIn = wants; whole = false; t = u;
  }
}


const pinned = (l) => (!wordOf(l, INSET + 6) || !wordOf(l, INSET + 2)) && (!wordOf(l, INSET) || !wordOf(l, INSET + 4));

function said(t) { const r = kept(RI[t * RW + SID]); return NUM[r] === 1 ? NUM[r + N_W] : -1; }

const unread = (t, u, out) => said(t) >= 0 && (out || kindOf(LU[layOf(u) + DISPLAY]) !== 1 || ((RU[t * RW + KNOWS] & S_HAS) !== 0 && RI[t * RW + SL] >= INF));
function wanted(t, u, l, out) {
  const o = t * RW, kd = out ? 0 : kindOf(LU[layOf(u) + DISPLAY]), w = said(t);
  if (w >= 0) return kd !== 1 || ((RU[o + KNOWS] & S_HAS) !== 0 && min(RI[o + MINW], w) < RI[o + SL]) ? 0 : 2;
  if (kd !== 2 || (RU[u * RW + KNOWS] & TWICE) !== 0) return 2;
  if (RI[u * RW + MINW] < 0) return 1;
  intrinsic(t, 0); return I_[0] < RI[o + SL] && I_[1] < RI[o + SH] ? 1 : 2;
}

export function turns(b) { fresh(); roles(b); }

export const unplaced = () => TODO.n;


function measured(a) {
  const o = a * RW, u = BU[a * BW + UP];
  
  if (u !== 0 && (RU[u * RW + KNOWS] & TWICE) !== 0) return true;
  if (RI[o + PW] === NEVER) return false;
  if (LF[layOf(a) + RATIO] > 0) return true;
  return RI[o + PW] !== RI[o + ASKW] || RI[o + PFW] !== RI[o + ASKFW] || ((RI[o + PM] ^ RI[o + ASKM]) & SHRINK) !== 0 || (RU[o + KNOWS] & KP) !== 0 || (kindOf(LU[layOf(a) + DISPLAY]) === 2 && (RU[o + KNOWS] & G_PLAIN) === 0);
}


function forgets(b) {
  let top = 0;
  if (LU[layOf(b) + DISPLAY] !== 0) for (let c = b, t = BU[b * BW + UP]; t !== 0; c = t, t = BU[t * BW + UP]) { if (LU[layOf(t) + DISPLAY] === 0) { top = t; break; } if (RI[t * RW + ASKW] === NEVER || (RU[c * RW + EM] & P_OWED) !== 0) top = t; }
  if (top !== 0) { for (let t = b; t !== top; t = BU[t * BW + UP]) { const r = t * RW; RI[r + ASKW] = RI[r + PW] = NEVER; RI[r + MINW] = RI[r + MAXW] = -1; } RI[top * RW + MINW] = RI[top * RW + MAXW] = -1; }
  RU[b * RW + MARKS] &= ~LAYS;
}

const held = (t, m) => { const u = BU[t * BW + UP]; return u !== 0 && (RU[u * RW + MARKS] & (LAID | SHAPED)) !== 0 && !isOut(layOf(t)) && ((m & OUTS) === 0 || (m & (LAID | SHAPED | CUT)) !== 0); };
function rounds() {
  
  for (;;) {
    
    
    ON = 0;
    if (ends()) return true;
    const n0 = OWES.n; let live = 0, one = 0, depth = -1;
    
    for (let pass = n0 > 1 ? 0 : 1; pass < 2; pass++) for (let i = 0; i < n0; i++) {
      const b = OWES.u[i], m = RU[b * RW + MARKS], bits = m & LAYS;
      if (!bits || (n0 > 1 && (bits === OUTS) !== (pass === 0))) continue;
      const skip = n0 > 1 && held(b, m), u = BU[b * BW + UP];
      let d = 0, seen = true;
      if (!skip || (RU[u * RW + MARKS] & Q_KNEW)) for (let a = u; a !== 0; a = BU[a * BW + UP]) { if (!(m & Q_KNEW)) RU[a * RW + MARKS] &= ~Q_KNEW; if (LU[layOf(a) + DISPLAY] === 0) seen = false; d++; }
      
      if (!skip && !seen) { forgets(b); continue; }
      if (++live === 1) one = b;
      else if (live === 2 && depth >= 0) queues(depth, one, 0);
      if (skip) continue;
      if (live === 1) depth = d; else queues(d, b, 0);
    }
    if (live === 1) climbs(one, 0, false, false, 0, -1);
    else if (live > 1) {
      wholed = 0;
      for (let d = qtop; d >= 0; d--) {
        const from = qn;
        for (let e = QD[d]; e !== 0; e = QD[d]) {
          const v = QE[e], t = v >> 2, how = v & 3, o = t * RW + MARKS, m = RU[o];
          QD[d] = QE[e + 1];
          if (how === 0) {
            if ((m & LAYS) !== 0 && !held(t, m)) climbs(t, 0, false, false, 0, d);
          } else if (how === 1) { const u = BU[t * BW + UP]; RU[o] = m & ~(Q_FROM | Q_WANTS | Q_SLID | Q_ALL); if (u !== wholed) { wholed = 0; goAll = (m & Q_ALL) !== 0 ? u : 0; climbs(u, t, false, (m & Q_WANTS) !== 0, (m & Q_SLID) !== 0 ? 2 : 0, d); goAll = 0; } }
          else { RU[o] = m & ~Q_WHOLE; climbs(t, 0, true, false, 0, d); }
        }
        if (qn > from + 2) orders(from);
      }
      qn = 2; qtop = -1;
    }
    
    while (TODO.n !== 0) { const c = TODO.u[$z(TODO.n -= $adds(1))]; if ((RU[c * RW + EM] & P_OWED) === 0) continue; ON = -c; sets(c); }
    
    waits_();
    
    const n = OWES.n;
    for (let i = n0; i < n; i++) RU[OWES.u[i] * RW + MARKS] |= Q_NEXT;
    for (let i = 0; i < n0; i++) { const b = OWES.u[i], m = RU[b * RW + MARKS]; if ((m & LAYS) !== 0 && (m & Q_NEXT) === 0) forgets(b); }
    for (let i = n0; i < n; i++) { const b = OWES.u[i]; RU[b * RW + MARKS] &= ~Q_NEXT; OWES.u[i - n0] = b; }
    OWES.n = n - n0;
    if (OWES.n === 0) break;
  }
}

function halts() {
  for (let f = 0; f < sp; f += 8) if (ST[f + 4] !== 0) marks(ST[f + 4], LAID);
  if (ON < 0) owes(-ON); else if (ON !== 0) marks(ON, ONM | LAID | SLID);
  for (let d = qtop; d >= 0; d--) for (let e = QD[d]; e !== 0; e = QE[e + 1]) { const t = QE[e] >> 2, how = QE[e] & 3, o = t * RW + MARKS, m = RU[o]; RU[o] = m & ~(Q_FROM | Q_WANTS | Q_SLID | Q_WHOLE | Q_ALL); if (how !== 0) marks(t, how === 2 ? LAID | SLID : (m & Q_SLID) !== 0 ? SLID | GONE : SLID); }
  if (qtop >= 0) QD.fill(0, 0, qtop + 1); qn = 2; qtop = -1; sp = op = pp = forced = goFrom = goSlid = goAll = placeBox = 0; keepWants = false; for (const f of drops) f();
  waits_();
  let n = 0; for (let i = 0; i < OWES.n; i++) { const b = OWES.u[i], o = b * RW + MARKS; if ((RU[o] & LAYS) !== 0 && (RU[o] & Q_NEXT) === 0) { RU[o] |= Q_NEXT; OWES.u[n++] = b; } }
  for (let i = 0; i < n; i++) RU[OWES.u[i] * RW + MARKS] &= ~Q_NEXT;
  OWES.n = n;
}

function waits_() { for (let i = 0; i < PL.n; i++) { const t = PL.u[i]; if (PF[t] !== 0) { PF[t] = 0; marks(t, LAID); } } PL.n = 0; }




export function lays(again = false, was = 0) {
  fresh();
  if (!again) { for (let i = 0; i < WAS.n; i++) RU[WAS.u[i * WAS_WORDS] * RW + MARKS] &= ~MOVED; WAS.n = 0; }
  if (OWES.n === 0 && TODO.n === 0) return 0;
  may = was;
  let pending;
  try { pending = rounds(); }
  catch (e) { if (e !== HALT) throw e; pending = true; may = 0; halts(); }
  finally { may = 0; }
  if (pending) return min(most, was - 1);
  let kept = 0;
  for (let i = 0; i < WAS.n; i++) {
    const r = i * WAS_WORDS, b = WAS.u[r], o = b * BW, elsewhere = BF[o + X] !== WAS.f[r + 1] || BF[o + Y] !== WAS.f[r + 2], as = BF[o + W] === WAS.f[r + 3] && BF[o + H] === WAS.f[r + 4];
    if (!elsewhere && as) { RU[b * RW + MARKS] &= ~MOVED; continue; }
    marks(b, as ? SHOVED : elsewhere || (BU[o + BITS] & (BIT_TURNS | BIT_CLIPS_X | BIT_CLIPS_Y)) !== 0 ? INKED : SIZED);
    if (kept !== i) { const to = kept * WAS_WORDS; WAS.u[to] = b; WAS.f[to + 1] = WAS.f[r + 1]; WAS.f[to + 2] = WAS.f[r + 2]; WAS.f[to + 3] = WAS.f[r + 3]; WAS.f[to + 4] = WAS.f[r + 4]; }
    kept++;
  }
  WAS.n = kept; OWES.n = 0; return 0;
}

;$run.rule=2;$module("boxes/layout.mjs",$m,{});
